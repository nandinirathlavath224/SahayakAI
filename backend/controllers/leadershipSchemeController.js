const pool = require("../config/db");

// GET ALL LEADERSHIP SCHEMES
const getLeadershipSchemes = async (req, res) => {
  try {
    const { government, search } = req.query;

    let query = `
      SELECT *
      FROM leadership_schemes
      WHERE 1 = 1
    `;

    const values = [];
    let index = 1;

    if (government) {
      query += ` AND government_key = $${index}`;
      values.push(government);
      index++;
    }

    if (search) {
      query += `
        AND (
          scheme_name ILIKE $${index}
          OR description ILIKE $${index}
          OR department ILIKE $${index}
        )
      `;

      values.push(`%${search}%`);
      index++;
    }

    query += `
      ORDER BY
        launch_date DESC NULLS LAST,
        scheme_name ASC
    `;

    const result = await pool.query(query, values);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      schemes: result.rows
    });

  } catch (error) {
    console.error("Leadership schemes error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch leadership schemes."
    });
  }
};

// GET ONE LEADERSHIP SCHEME
const getLeadershipSchemeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid scheme ID."
      });
    }

    const result = await pool.query(
      `SELECT * FROM leadership_schemes WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Leadership scheme not found."
      });
    }

    res.status(200).json({
      success: true,
      scheme: result.rows[0]
    });

  } catch (error) {
    console.error("Leadership scheme details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch scheme details."
    });
  }
};

module.exports = {
  getLeadershipSchemes,
  getLeadershipSchemeById
};