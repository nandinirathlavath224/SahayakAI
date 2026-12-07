
-- ==========================================
-- SAHAYAK AI
-- LEADERSHIP SCHEMES - BATCH 2
-- KCR GOVERNMENT
-- Last reviewed: 07 December 2026
-- Total records: 14
-- ==========================================

INSERT INTO leadership_schemes (
    scheme_name,
    slug,
    government_key,
    government_name,
    government_level,
    department,
    launch_date,
    scheme_type,
    description,
    benefits,
    eligibility,
    required_documents,
    application_process,
    current_status,
    application_status,
    official_website,
    source_url,
    last_verified,
    additional_notes
)
VALUES

-- ==========================================
-- 1. AASARA PENSIONS
-- ==========================================

(
    'Aasara Pensions',
    'aasara-pensions',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Department of Rural Development',
    '2014-11-08',
    'Social Welfare',
    'A social security pension programme introduced by the Telangana Government to support vulnerable and economically disadvantaged groups.',
    'Monthly pension assistance for eligible older persons, widows, persons with disabilities, weavers, toddy tappers and other eligible categories.',
    'Eligibility depends on the beneficiary category, age, income and applicable government rules.',
    'Aadhaar card, bank account details, residence proof and category-specific supporting documents.',
    'Eligible applicants should check the official Aasara portal or contact their local government office for application procedures.',
    'active',
    'unknown',
    'https://www.aasara.telangana.gov.in/',
    'https://www.cheyutha.telangana.gov.in/SSPTG/userinterface/portal/AasaraDashboradReport.aspx',
    '2026-12-07',
    'Introduced under the KCR Government. Existing beneficiary records and new application availability must be checked separately.'
),

-- ==========================================
-- 2. KALYANA LAKSHMI
-- ==========================================

(
    'Kalyana Lakshmi',
    'kalyana-lakshmi',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Telangana ePASS / Welfare Department',
    '2014-10-02',
    'Marriage Assistance',
    'A financial assistance programme introduced to reduce the financial burden on eligible families arranging the marriage of their daughters.',
    'One-time marriage assistance for eligible brides under the applicable government guidelines.',
    'Unmarried Telangana-resident brides aged 18 or above belonging to SC, ST, BC or EBC categories. SC/ST income limit is Rs. 2 lakh annually. BC/EBC limit is Rs. 2 lakh in urban areas and Rs. 1.5 lakh in rural areas.',
    'Aadhaar, bride and family details, income certificate, caste certificate where applicable, bank details and marriage-related documents.',
    'Applications are submitted through the Telangana ePASS portal, subject to the current guidelines.',
    'active',
    'unknown',
    'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp',
    'https://hyderabad.telangana.gov.in/scheme/kalyana-lakshmi-shaadi-mubarak/',
    '2026-12-07',
    'Introduced in October 2014. Current application categories and income limits should be checked on the official portal.'
),

-- ==========================================
-- 3. SHAADI MUBARAK
-- ==========================================

(
    'Shaadi Mubarak',
    'shaadi-mubarak',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Telangana ePASS / Minority Welfare Department',
    '2014-10-02',
    'Marriage Assistance',
    'A marriage assistance programme introduced for eligible minority families in Telangana.',
    'One-time financial assistance for eligible brides under current government rules.',
    'Eligible unmarried minority-community brides who satisfy the applicable age and Telangana residence requirements, with parental annual income not exceeding Rs. 2 lakh.',
    'Aadhaar, income certificate, residence proof, bank details and marriage-related documents.',
    'Eligible applicants can use the official Telangana ePASS application portal.',
    'active',
    'unknown',
    'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp',
    'https://hyderabad.telangana.gov.in/scheme/kalyana-lakshmi-shaadi-mubarak/',
    '2026-12-07',
    'Introduced in October 2014. This is a separate application category from Kalyana Lakshmi.'
),

-- ==========================================
-- 4. RYTHU BANDHU
-- ==========================================

(
    'Rythu Bandhu',
    'rythu-bandhu',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Department of Agriculture',
    '2018-05-10',
    'Agriculture Investment Support',
    'An agricultural investment support programme introduced to help eligible landowning farmers meet seasonal cultivation expenses.',
    'Provided investment support of Rs. 5,000 per acre per season, amounting to Rs. 10,000 per acre annually under its later structure.',
    'Historically covered eligible landowning farmers subject to the scheme rules.',
    'Land ownership and bank account records, along with other documents required under the applicable rules.',
    'This historical programme is not the current application route. Farmers should check the Rythu Bharosa programme and current Telangana Agriculture Department guidelines.',
    'restructured',
    'closed',
    'https://agri.telangana.gov.in/',
    'https://rajannasircilla.telangana.gov.in/scheme/rythu-bandhu/',
    '2026-12-07',
    'Introduced under the KCR Government. Its successor programme is Rythu Bharosa under the subsequent Telangana Government.'
),

-- ==========================================
-- 5. MISSION BHAGIRATHA
-- ==========================================

(
    'Mission Bhagiratha',
    'mission-bhagiratha',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Mission Bhagiratha / Public Health Engineering',
    NULL,
    'Drinking Water Infrastructure',
    'A statewide drinking water infrastructure mission introduced to provide treated and safe drinking water to rural and urban households through a piped supply network.',
    'Household access to treated drinking water through the public water supply infrastructure.',
    'Designed as a public infrastructure programme serving eligible rural and urban households in Telangana.',
    'No individual beneficiary application documents are generally required for the public infrastructure service.',
    'Residents should contact their local Gram Panchayat, municipality or water supply department for service-related issues.',
    'implemented',
    'not_applicable',
    'https://missionbhagiratha.telangana.gov.in/',
    'https://www.telangana.gov.in/state-web-directory/',
    '2026-12-07',
    'Infrastructure mission introduced during the KCR Government. It is not an individual cash-benefit application scheme.'
),

-- ==========================================
-- 6. KCR KIT
-- ==========================================

(
    'KCR Kit',
    'kcr-kit',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Health, Medical and Family Welfare Department',
    '2017-06-03',
    'Maternal and Child Welfare',
    'A maternal and newborn welfare programme providing essential mother and baby care items and financial assistance to eligible women delivering in government healthcare facilities.',
    'A kit containing essential newborn and maternal care items. Historical financial assistance was Rs.12,000 for a baby boy and Rs.13,000 for a baby girl, subject to the applicable programme conditions.',
    'Eligible pregnant women registered with government healthcare facilities and meeting the programme conditions, including institutional delivery requirements.',
    'Aadhaar, pregnancy registration and healthcare records, bank account details and newborn delivery records.',
    'Beneficiaries should contact their nearest government hospital, Primary Health Centre or ASHA/ANM worker for programme information.',
    'implemented',
    'unknown',
    'https://kcrkit.telangana.gov.in/',
    'https://yadadri.telangana.gov.in/scheme/kcr-kit/',
    '2026-12-07',
    'Launched in June 2017. Historical benefit amounts are recorded; current availability and implementation should be confirmed with the Health Department.'
),

-- ==========================================
-- 7. RYTHU BIMA
-- ==========================================

(
    'Rythu Bima',
    'rythu-bima',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Department of Agriculture',
    '2018-08-14',
    'Farmer Life Insurance',
    'Farmers Group Life Insurance programme introduced to provide financial security to the nominee or family of an enrolled farmer in case of death.',
    'Life insurance coverage of Rs.5 lakh for eligible enrolled farmers, with the premium paid by the Telangana Government under the programme rules.',
    'Historically eligible pattadar farmers in the prescribed age group, subject to enrolment and applicable insurance guidelines.',
    'Pattadar passbook, Aadhaar, nominee details and other records required for enrolment and claim processing.',
    'Insurance claims are processed through the Agriculture Department and designated insurance arrangements. Contact the local Agriculture Officer for claim-related information.',
    'implemented',
    'unknown',
    'https://agri.telangana.gov.in/',
    'https://gadwal.telangana.gov.in/scheme/rs-5-lakh-insurance-cover-to-farmers/',
    '2026-12-07',
    'Introduced in August 2018. Current policy renewal and enrolment conditions should be verified with the Agriculture Department.'
),

-- ==========================================
-- 8. DALIT BANDHU
-- ==========================================

(
    'Dalit Bandhu',
    'dalit-bandhu',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Scheduled Castes Development Department',
    '2021-08-04',
    'SC Economic Empowerment',
    'An economic empowerment initiative introduced to support eligible Scheduled Caste households in establishing income-generating activities and becoming economically independent.',
    'A financial grant of up to Rs.10 lakh per selected beneficiary household without bank loan linkage, subject to scheme guidelines.',
    'Eligible Scheduled Caste households selected under the government identification and verification process.',
    'Caste certificate, Aadhaar, residence details, bank details and proposed economic activity information, as required by the authorities.',
    'Beneficiary selection and implementation are handled through government-notified procedures. Contact the District Scheduled Castes Development office for current information.',
    'implemented',
    'unknown',
    'https://scdevelopment.telangana.gov.in/',
    'https://des.telangana.gov.in/publications/SEO2022.pdf',
    '2026-12-07',
    'Launched in August 2021. The Rs.10 lakh amount refers to the announced grant for selected households, not an automatically available payment to every SC family.'
),

-- ==========================================
-- 9. MISSION KAKATIYA
-- ==========================================

(
    'Mission Kakatiya',
    'mission-kakatiya',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Irrigation and CAD Department',
    '2015-03-12',
    'Irrigation Infrastructure',
    'A flagship tank restoration and rejuvenation programme introduced to restore traditional irrigation tanks across Telangana.',
    'Restoration of irrigation tanks, desilting, repair of sluices and bunds, improved water storage and potential irrigation and groundwater benefits for farming communities.',
    'A public infrastructure programme benefiting communities and agricultural areas served by selected tanks.',
    'No individual beneficiary application documents are generally required.',
    'Works are implemented through government irrigation authorities. Farmers and residents should contact the relevant local irrigation office for information.',
    'implemented',
    'not_applicable',
    'https://irrigation.telangana.gov.in/',
    'https://yadadri.telangana.gov.in/scheme/mission-kakatiya/',
    '2026-12-07',
    'Launched on 12 March 2015. It is a public irrigation infrastructure programme rather than an individual cash-benefit scheme.'
),

-- ==========================================
-- 10. DOUBLE BEDROOM HOUSING
-- ==========================================

(
    'Double Bedroom Housing Scheme',
    'double-bedroom-housing',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Housing Department',
    '2015-10-15',
    'Housing Welfare',
    'A housing programme introduced to provide fully subsidised two-bedroom houses to eligible houseless and economically weaker families.',
    'A fully subsidised house consisting of two bedrooms, a hall, kitchen and two toilets, with a prescribed plinth area of approximately 560 square feet.',
    'Eligible BPL houseless families holding a valid Food Security Card and satisfying the beneficiary selection and government verification requirements.',
    'Food Security Card, Aadhaar, residence details and documents required for beneficiary verification.',
    'Beneficiary selection is handled through government-notified processes and local authorities. Check with the District Collector or Housing Department for current information.',
    'implemented',
    'unknown',
    'https://2bhk.telangana.gov.in/',
    'https://eprocurement.telangana.gov.in/downloads/goPost/GO-MS-No-10.pdf',
    '2026-12-07',
    'Introduced in October 2015. The programme provided fully subsidised housing; new application availability is not confirmed.'
),

-- ==========================================
-- 11. AAROGYA LAKSHMI
-- ==========================================

(
    'Aarogya Lakshmi',
    'aarogya-lakshmi',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Women Development and Child Welfare Department',
    '2015-01-01',
    'Nutrition and Women Welfare',
    'A nutrition programme introduced to improve the health of pregnant women, lactating mothers and young children through Anganwadi centres.',
    'A nutritious meal at Anganwadi centres for eligible pregnant and lactating women, with supplementary nutrition provisions for children under the applicable ICDS guidelines.',
    'Eligible pregnant women, lactating mothers and children covered by the Anganwadi supplementary nutrition programme.',
    'Pregnancy or child registration and beneficiary details maintained through the local Anganwadi centre.',
    'Eligible beneficiaries should contact their local Anganwadi centre or Women Development and Child Welfare Department.',
    'implemented',
    'not_applicable',
    'https://wdcw.telangana.gov.in/',
    'https://medak.telangana.gov.in/scheme/arogya-lakshmi/',
    '2026-12-07',
    'Launched on 1 January 2015. It is a nutrition programme delivered through Anganwadi centres.'
),

-- ==========================================
-- 12. SHEEP REARING DEVELOPMENT PROGRAMME
-- ==========================================

(
    'Sheep Rearing Development Programme',
    'sheep-rearing-development',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Animal Husbandry Department',
    NULL,
    'Livestock and Community Welfare',
    'A livestock development programme introduced to support eligible traditional sheep-rearing communities and improve their livelihoods.',
    'Distribution of sheep units with government subsidy support under the programme guidelines. Historical programme provisions included a 75 percent subsidy for eligible beneficiaries.',
    'Eligible members of traditional sheep-rearing communities, including Golla and Kuruma communities, subject to beneficiary selection and applicable rules.',
    'Community or caste verification, Aadhaar, bank details and documents required by the Animal Husbandry Department.',
    'Beneficiary identification and distribution are conducted through the Animal Husbandry Department and local authorities.',
    'implemented',
    'unknown',
    'https://ahdd.telangana.gov.in/',
    'https://des.telangana.gov.in/publications/SEO2022.pdf',
    '2026-12-07',
    'Documented as a flagship programme in Telangana Government publications. Launch date and current new beneficiary availability require confirmation.'
),

-- ==========================================
-- 13. TELANGANAKU HARITHA HARAM
-- ==========================================

(
    'Telanganaku Haritha Haram',
    'telanganaku-haritha-haram',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Environment, Forests, Science and Technology Department',
    '2015-07-03',
    'Environment and Afforestation',
    'A statewide afforestation programme introduced to increase green cover through plantation activities in rural and urban areas.',
    'Tree plantation, environmental restoration, increased green cover and community participation in environmental protection.',
    'A statewide public programme involving government departments, local bodies, institutions and citizens.',
    'No individual beneficiary application documents are required.',
    'Plantation activities are organised through Forest Department offices, local bodies, institutions and community initiatives.',
    'implemented',
    'not_applicable',
    'https://forests.telangana.gov.in/',
    'https://des.telangana.gov.in/publications/At%20a%20Glance%202022.pdf',
    '2026-12-07',
    'Introduced in July 2015. This is a statewide environmental programme, not an individual cash-benefit scheme.'
),

-- ==========================================
-- 14. KANTI VELUGU
-- ==========================================

(
    'Kanti Velugu',
    'kanti-velugu',
    'kcr',
    'K. Chandrashekar Rao Government',
    'telangana',
    'Health, Medical and Family Welfare Department',
    '2018-08-15',
    'Public Healthcare',
    'A statewide eye-screening and vision-care programme introduced to provide accessible eye examinations and treatment services.',
    'Eye screening, vision assessment, spectacles for eligible beneficiaries and referral for further treatment where required under programme guidelines.',
    'Residents attending designated screening camps and meeting the programme conditions.',
    'No standard individual application documents are generally required for screening. Aadhaar or identification details may be collected where required.',
    'Residents can check with local government health facilities and medical officers for available eye-screening services.',
    'implemented',
    'not_applicable',
    'https://health.telangana.gov.in/',
    'https://des.telangana.gov.in/publications/At%20a%20Glance%202022.pdf',
    '2026-12-07',
    'Introduced during the KCR Government. Screening rounds were conducted in phases; current camp availability must be checked separately.'
)

ON CONFLICT (government_key, slug)
DO UPDATE SET
    scheme_name = EXCLUDED.scheme_name,
    government_name = EXCLUDED.government_name,
    government_level = EXCLUDED.government_level,
    department = EXCLUDED.department,
    launch_date = EXCLUDED.launch_date,
    scheme_type = EXCLUDED.scheme_type,
    description = EXCLUDED.description,
    benefits = EXCLUDED.benefits,
    eligibility = EXCLUDED.eligibility,
    required_documents = EXCLUDED.required_documents,
    application_process = EXCLUDED.application_process,
    current_status = EXCLUDED.current_status,
    application_status = EXCLUDED.application_status,
    official_website = EXCLUDED.official_website,
    source_url = EXCLUDED.source_url,
    last_verified = EXCLUDED.last_verified,
    additional_notes = EXCLUDED.additional_notes,
    updated_at = CURRENT_TIMESTAMP;
