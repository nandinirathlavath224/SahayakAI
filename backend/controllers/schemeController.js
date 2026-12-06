const pool = require("../config/db");

// =====================================================
// GET /api/schemes
// Supports search, category, government level, state
// and pagination.
// =====================================================

async function getSchemes(req, res) {
  try {
    const {
      search = "",
      category = "",
      government_level = "",
      state = "",
      page = "1",
      limit = "12"
    } = req.query;

    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const offset = (currentPage - 1) * pageSize;

    const conditions = ["is_active = TRUE"];
    const values = [];

    if (search.trim()) {
      values.push(`%${search.trim()}%`);

      conditions.push(
        `(name ILIKE $${values.length}
        OR description ILIKE $${values.length}
        OR benefits ILIKE $${values.length})`
      );
    }

    if (category.trim()) {
      values.push(category.trim());
      conditions.push(`category ILIKE $${values.length}`);
    }

    if (government_level.trim()) {
      values.push(government_level.trim());
      conditions.push(`government_level = $${values.length}`);
    }

    if (state.trim()) {
      values.push(state.trim());

      conditions.push(
        `(state_scope = $${values.length} OR state_scope = 'ALL')`
      );
    }

    const whereClause = conditions.join(" AND ");

    const countResult = await pool.query(
      `SELECT COUNT(*) AS total
       FROM schemes
       WHERE ${whereClause}`,
      values
    );

    const total = Number(countResult.rows[0].total);

    const schemesResult = await pool.query(
      `SELECT
        id,
        name,
        category,
        description,
        state_scope,
        government_level,
        benefits,
        documents_required,
        application_process,
        source_name,
        source_url,
        verification_status,
        last_verified_at
       FROM schemes
       WHERE ${whereClause}
       ORDER BY
         CASE WHEN verification_status = 'verified' THEN 0 ELSE 1 END,
         name ASC
       LIMIT $${values.length + 1}
       OFFSET $${values.length + 2}`,
      [...values, pageSize, offset]
    );

    res.status(200).json({
      success: true,
      total,
      page: currentPage,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
      schemes: schemesResult.rows
    });

  } catch (error) {
    console.error("Get schemes error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve government schemes."
    });
  }
}


// =====================================================
// GET /api/schemes/:id
// Returns complete scheme details and eligibility.
// =====================================================

async function getSchemeById(req, res) {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid scheme ID."
      });
    }

    const schemeResult = await pool.query(
      `SELECT *
       FROM schemes
       WHERE id = $1 AND is_active = TRUE`,
      [id]
    );

    if (schemeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found."
      });
    }

    const eligibilityResult = await pool.query(
      `SELECT
        id,
        criterion_name,
        operator,
        criterion_value,
        description,
        source_reference
       FROM scheme_eligibility
       WHERE scheme_id = $1
       ORDER BY id ASC`,
      [id]
    );

    res.status(200).json({
      success: true,
      scheme: {
        ...schemeResult.rows[0],
        eligibility: eligibilityResult.rows
      }
    });

  } catch (error) {
    console.error("Get scheme details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve scheme details."
    });
  }
}


// =====================================================
// NORMALIZATION HELPERS
// =====================================================

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

const normalizeBeneficiary = (value) => {
  const normalized = normalize(value);

  const aliases = {
    "pregnant woman": "pregnant women",
    "pregnant women": "pregnant women",

    "lactating mother": "lactating women",
    "lactating mothers": "lactating women",
    "lactating woman": "lactating women",
    "lactating women": "lactating women",

    "senior citizen": "old age",
    "senior citizens": "old age",
    "old age": "old age",

    "widow": "widow",
    "widows": "widow",

    "person with disability": "persons with disabilities",
    "persons with disability": "persons with disabilities",
    "persons with disabilities": "persons with disabilities",

    "weaver": "weavers",
    "weavers": "weavers",

    "toddy tapper": "toddy tappers",
    "toddy tappers": "toddy tappers",

    "person with hiv/aids": "persons with hiv-aids",
    "persons with hiv/aids": "persons with hiv-aids",
    "persons with hiv-aids": "persons with hiv-aids",

    "beedi worker": "beedi workers",
    "beedi workers": "beedi workers",

    "single woman": "single women",
    "single women": "single women",

    "filaria patient": "filaria patients",
    "filaria patients": "filaria patients"
  };

  return aliases[normalized] || normalized;
};


// =====================================================
// APPLICANT FIELD MAPPING
// Database criterion names -> frontend profile fields
// =====================================================

const fieldMap = {
  // Education
  "education level": "educationLevel",
  "education": "educationLevel",

  // Applicant category
  "applicant category": "applicantCategory",
  "category": "applicantCategory",

  // Beneficiary
  "beneficiary type": "beneficiaryType",
  "beneficiary": "beneficiaryType",

  // Indiramma Indlu
  "bpl family": "bplFamily",
  "house site availability": "houseSiteAvailability",
  "telangana residency": "telanganaResidency",
  "current housing condition": "housingCondition",

  // Personal information
"age": "age",
"gender": "gender",
"occupation": "occupation",
"state": "state",

  // Financial information
  "annual income": "annualIncome",
  "annual family income": "annualIncome",
  "monthly income": "monthlyIncome",
  "income": "annualIncome",
  "income tax payer": "incomeTaxPayer",

  // Banking
  "bank account": "bankAccount",
  "existing bank account": "bankAccount",

  // Pension and employment
  "epfo membership": "epfoMembership",
  "esic membership": "esicMembership",
  "nps membership": "npsMembership",
  "existing pension coverage": "existingPensionCoverage",

  // LPG
  "existing lpg connection": "existingLpgConnection",
  "household economic category": "householdEconomicCategory",

  // Maternal benefits
  "pregnancy status": "pregnancyStatus",
  "maternity benefit status": "maternityBenefitStatus"
};


// =====================================================
// CRITERION EVALUATION
// =====================================================

function evaluateCriterion(criterion, profile) {
  const criterionName = normalize(criterion.criterion_name);
  const operator = normalize(criterion.operator);

  const fieldName = fieldMap[criterionName];

  if (!fieldName) {
    return {
      ...criterion,
      status: "needs_review",
      explanation: "This requirement needs additional assessment."
    };
  }

  const applicantValue = profile[fieldName];

  if (
    applicantValue === undefined ||
    applicantValue === null ||
    String(applicantValue).trim() === ""
  ) {
    return {
      ...criterion,
      status: "needs_review",
      explanation: `Please provide your ${fieldName} information.`
    };
  }

  const isBeneficiary = fieldName === "beneficiaryType";

  const actualValue = isBeneficiary
    ? normalizeBeneficiary(applicantValue)
    : normalize(applicantValue);

  const requiredValue = isBeneficiary
    ? normalizeBeneficiary(criterion.criterion_value)
    : normalize(criterion.criterion_value);

  const acceptedValues = String(criterion.criterion_value ?? "")
    .split(",")
    .map((value) =>
      isBeneficiary
        ? normalizeBeneficiary(value)
        : normalize(value)
    );

  let isMatched = null;

  // Exact match
  if (operator === "is") {
    isMatched = actualValue === requiredValue;
  }

  // Match any value in a comma-separated list
  else if (operator === "includes_any") {
    isMatched = acceptedValues.includes(actualValue);
  }

  // Applicant value must differ from recorded value
  else if (operator === "not") {
    isMatched = actualValue !== requiredValue;
  }

  // Numeric comparisons
  else if (
    [
      "greater_than",
      "greater_than_or_equal",
      "less_than",
      "less_than_or_equal"
    ].includes(operator)
  ) {
    const actualNumber = Number(applicantValue);
    const requiredNumber = Number(criterion.criterion_value);

    if (
      !Number.isFinite(actualNumber) ||
      !Number.isFinite(requiredNumber)
    ) {
      return {
        ...criterion,
        status: "needs_review",
        explanation: "Numeric information is invalid."
      };
    }

    switch (operator) {
      case "greater_than":
        isMatched = actualNumber > requiredNumber;
        break;

      case "greater_than_or_equal":
        isMatched = actualNumber >= requiredNumber;
        break;

      case "less_than":
        isMatched = actualNumber < requiredNumber;
        break;

      case "less_than_or_equal":
        isMatched = actualNumber <= requiredNumber;
        break;
    }
  }

  // Numeric range: criterion_value = minimum,maximum
  else if (operator === "between") {
    const actualNumber = Number(applicantValue);

    const range = String(criterion.criterion_value ?? "")
      .split(",")
      .map(Number);

    if (
      !Number.isFinite(actualNumber) ||
      range.length !== 2 ||
      !range.every(Number.isFinite) ||
      range[0] > range[1]
    ) {
      return {
        ...criterion,
        status: "needs_review",
        explanation: "The numeric range needs review."
      };
    }

    isMatched =
      actualNumber >= range[0] &&
      actualNumber <= range[1];
  }

  // Unsupported operators
  else {
    return {
      ...criterion,
      status: "needs_review",
      explanation: "Unsupported comparison operator."
    };
  }

  return {
    ...criterion,
    status: isMatched ? "matched" : "not_matched",
    explanation: isMatched
      ? "Your profile matches this recorded requirement."
      : "Your profile does not match this recorded requirement."
  };
}


// =====================================================
// POST /api/schemes/match
// Generic eligibility matching for all active schemes.
// =====================================================

async function matchSchemes(req, res) {
  try {
    const profile = req.body || {};

    // TEMPORARY DEBUG LOG
    console.log("Eligibility profile received:", {
      state: profile.state,
      age: profile.age,
      gender: profile.gender,
      educationLevel: profile.educationLevel,
      applicantCategory: profile.applicantCategory,
      beneficiaryType: profile.beneficiaryType,
      annualIncome: profile.annualIncome,
      monthlyIncome: profile.monthlyIncome,
      houseSiteAvailability: profile.houseSiteAvailability,
      bplFamily: profile.bplFamily,
      telanganaResidency: profile.telanganaResidency,
      housingCondition: profile.housingCondition,
      bankAccount: profile.bankAccount,
      incomeTaxPayer: profile.incomeTaxPayer,
      epfoMembership: profile.epfoMembership,
      esicMembership: profile.esicMembership,
      npsMembership: profile.npsMembership,
      existingLpgConnection: profile.existingLpgConnection
    });

    if (!profile.state || !String(profile.state).trim()) {
      return res.status(400).json({
        success: false,
        message: "State is required."
      });
    }

    // Retrieve all active schemes and recorded criteria.
    const result = await pool.query(`
      SELECT
        s.id AS scheme_id,
        s.name,
        s.category,
        s.description,
        s.state_scope,
        s.benefits,
        s.source_name,
        s.source_url,
        s.verification_status,
        se.id AS criterion_id,
        se.criterion_name,
        se.operator,
        se.criterion_value,
        se.description AS criterion_description,
        se.source_reference
      FROM schemes s
      LEFT JOIN scheme_eligibility se
        ON s.id = se.scheme_id
      WHERE s.is_active = TRUE
      ORDER BY s.name, se.id
    `);

    // Group criteria under their respective schemes.
    const schemeMap = new Map();

    for (const row of result.rows) {
      if (!schemeMap.has(row.scheme_id)) {
        schemeMap.set(row.scheme_id, {
          id: row.scheme_id,
          name: row.name,
          category: row.category,
          description: row.description,
          state_scope: row.state_scope,
          benefits: row.benefits,
          source_name: row.source_name,
          source_url: row.source_url,
          verification_status: row.verification_status,
          eligibility: []
        });
      }

      if (row.criterion_id) {
        schemeMap.get(row.scheme_id).eligibility.push({
          id: row.criterion_id,
          criterion_name: row.criterion_name,
          operator: row.operator,
          criterion_value: row.criterion_value,
          description: row.criterion_description,
          source_reference: row.source_reference
        });
      }
    }

    const matching = [];
    const potential = [];
    const notMatching = [];

    let schemesWithoutCriteria = 0;

    // Evaluate each scheme.
    for (const scheme of schemeMap.values()) {
      if (scheme.eligibility.length === 0) {
        schemesWithoutCriteria++;
        continue;
      }

      const stateMatches =
        normalize(scheme.state_scope) === "all" ||
        normalize(scheme.state_scope) === normalize(profile.state);

      const criterionResults = scheme.eligibility.map(
        (criterion) => evaluateCriterion(criterion, profile)
      );

      const hasMismatch =
        !stateMatches ||
        criterionResults.some(
          (item) => item.status === "not_matched"
        );

      const needsReview = criterionResults.some(
        (item) => item.status === "needs_review"
      );

      const schemeResult = {
        ...scheme,

        state_matches: stateMatches,

        matched_count: criterionResults.filter(
          (item) => item.status === "matched"
        ).length,

        total_criteria: criterionResults.length,

        criteria_results: criterionResults,

        requires_further_verification: true
      };

      if (hasMismatch) {
        schemeResult.match_status = "not_matching";
        notMatching.push(schemeResult);
      } else if (needsReview) {
        schemeResult.match_status = "potential";
        potential.push(schemeResult);
      } else {
        schemeResult.match_status = "matching";
        matching.push(schemeResult);
      }
    }

    // Return results.
    res.status(200).json({
      success: true,

      summary: {
        total_active_schemes: schemeMap.size,

        schemes_assessed:
          matching.length +
          potential.length +
          notMatching.length,

        matching_count: matching.length,

        potential_count: potential.length,

        not_matching_count: notMatching.length,

        schemes_without_criteria: schemesWithoutCriteria
      },

      results: {
        matching,
        potential,
        not_matching: notMatching
      },

      message:
        "Results are preliminary comparisons against recorded database criteria. They do not confirm official eligibility."
    });

  } catch (error) {
    console.error("Scheme matching error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to match schemes against your profile."
    });
  }
}


// =====================================================
// EXPORT CONTROLLERS
// =====================================================

module.exports = {
  getSchemes,
  getSchemeById,
  matchSchemes
};