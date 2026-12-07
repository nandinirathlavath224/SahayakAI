
-- ==========================================
-- SAHAYAK AI
-- LEADERSHIP SCHEMES - BATCH 1
-- REVANTH REDDY GOVERNMENT
-- Last reviewed: 07 December 2026
-- Total schemes: 10
-- ==========================================

INSERT INTO leadership_schemes (
    scheme_name,
    slug,
    government_key,
    government_name,
    government_level,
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
    last_verified
)
VALUES

-- ==========================================
-- 1. MAHA LAKSHMI SCHEME
-- ==========================================

(
    'Maha Lakshmi Scheme',
    'maha-lakshmi',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2023-12-09',
    'Women Welfare',
    'Telangana government initiative with multiple components supporting women.',
    'The scheme includes announced monthly financial assistance of Rs. 2,500 for eligible women heads of families, LPG cylinders at a subsidised price of Rs. 500 and free TSRTC bus travel. Free bus travel and subsidised LPG are documented implementation components. Current disbursement of the Rs. 2,500 monthly assistance has not been independently confirmed.',
    'Eligibility depends on the particular benefit component and applicable government guidelines.',
    'Confirm the latest requirements for the relevant benefit with the responsible department.',
    'Free bus travel is accessed through the applicable TSRTC process. LPG subsidy eligibility and enrolment should be checked through official government channels.',
    'implemented',
    'unknown',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/government-initiatives/',
    '2026-12-07'
),

-- ==========================================
-- 2. CHEYUTHA SCHEME
-- ==========================================

(
    'Cheyutha Scheme',
    'cheyutha',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2023-12-09',
    'Healthcare',
    'Healthcare coverage initiative launched by the Telangana Government under the Rajiv Aarogyasri programme, providing cashless medical treatment for eligible economically weaker families.',
    'Health coverage of up to Rs.10 lakh per eligible family for covered medical treatment at empanelled hospitals.',
    'Eligible Telangana BPL families holding a valid white ration card or health card, subject to the applicable scheme rules and covered medical conditions.',
    'Valid white ration card or health card and relevant medical reports. Additional photo identity documents may be required where beneficiary details need verification.',
    'Check eligibility and empanelled hospitals through the official government health scheme channels.',
    'active',
    'not_applicable',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/government-initiatives/',
    '2026-12-07'
),

-- ==========================================
-- 3. GRUHA JYOTHI SCHEME
-- ==========================================

(
    'Gruha Jyothi Scheme',
    'gruha-jyothi',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2024-02-27',
    'Electricity Welfare',
    'Telangana Government welfare scheme providing free electricity up to 200 units per month to eligible domestic households, limited to one service connection per household.',
    'Zero electricity bill for eligible domestic households consuming up to 200 units per month.',
    'Eligible household with a valid Food Security Card, Aadhaar linkage and domestic electricity service connection, subject to government guidelines.',
    'Food Security Card, Aadhaar details and domestic electricity service connection number.',
    'Eligible applications are processed through the approved Praja Palana or government channels.',
    'active',
    'unknown',
    'https://www.telangana.gov.in/',
    'https://tgerc.telangana.gov.in/file_upload/uploads/Tariff%20Orders/Current%20Year%20Orders/2024/Order%20regarding%20Gruha%20Jyothi%20Scheme.pdf',
    '2026-12-07'
),

-- ==========================================
-- 4. RYTHU BHAROSA
-- ==========================================

(
    'Rythu Bharosa',
    'rythu-bharosa',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2025-01-26',
    'Agriculture',
    'Agricultural investment support scheme introduced to provide financial assistance to eligible farmers.',
    'Rs.12,000 per acre annually, subject to the applicable land and cultivation eligibility rules.',
    'Eligible agricultural landholders, including eligible RoFR patta holders, according to the scheme guidelines. Non-arable land is excluded.',
    'Land registration and beneficiary details as required by the Agriculture Department.',
    'Check the official Rythu Bharosa portal and government notifications for beneficiary and payment information.',
    'active',
    'unknown',
    'https://www.rythubharosa.telangana.gov.in/',
    'https://www.telangana.gov.in/wp-content/uploads/2026/08/Socio-Economic-Outlook-2025.pdf',
    '2026-12-07'
),

-- ==========================================
-- 5. INDIRAMMA INDLU
-- ==========================================

(
    'Indiramma Indlu',
    'indiramma-indlu',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2024-03-11',
    'Housing',
    'Housing assistance programme for eligible houseless and economically weaker families in Telangana.',
    'Financial assistance of Rs.5 lakh per selected beneficiary household for house construction under the applicable programme guidelines.',
    'BPL household, Telangana residency and other conditions specified in the government order. Eligible applicants may need an own site or a government-provided site.',
    'Food Security Card and documents required for residence, land and beneficiary verification.',
    'Applications and beneficiary selection are handled through government-notified processes. Check the official portal for current application notices.',
    'active',
    'unknown',
    'https://indirammaindlu.telangana.gov.in/',
    'https://indirammaindlu.telangana.gov.in/showContent?filename=%2FUploads%2FGRUHALAKSHMI%2FPDFS%2F4_1751019778055.pdf&filepath=basepath',
    '2026-12-07'
),

-- ==========================================
-- 6. INDIRAMMA FAMILY LIFE INSURANCE
-- ==========================================

(
    'Indiramma Family Life Insurance',
    'indiramma-family-life-insurance',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2026-11-19',
    'Life Insurance',
    'Family life insurance initiative launched by the Telangana government.',
    'Announced life insurance coverage of Rs.5 lakh per family, subject to detailed scheme guidelines.',
    'Detailed eligibility and beneficiary verification rules need confirmation from the responsible government department.',
    'Await detailed official beneficiary and documentation guidelines.',
    'The government announced collection of applications through villages from 20 November to 30 November 2026. Check for further official notifications.',
    'launched',
    'closed',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/news/press-releases/2026/11/honble-cm-sri-a-revanth-reddy-participates-in-the-launch-of-indiramma-family-life-insurance-scheme-various-development-works-and-addresses-a-public-meeting-at-siddipet/',
    '2026-12-07'
),

-- ==========================================
-- 7. TELANGANA GIG WORKERS SOCIAL SECURITY
-- ==========================================

(
    'Telangana Gig Workers Social Security and Welfare Scheme',
    'telangana-gig-workers-welfare',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2026-11-14',
    'Worker Welfare',
    'Social security and welfare initiative for registered gig and platform workers in Telangana.',
    'Announced benefits include Rs.5 lakh life insurance and Rs.10 lakh health coverage through Rajiv Aarogyasri, subject to applicable scheme rules. The initiative also provides for worker welfare support and identity cards.',
    'Gig and platform workers meeting the registration and eligibility requirements under the applicable Telangana government rules.',
    'Worker identity, Aadhaar and platform engagement details, along with other documents required by the official registration process.',
    'Workers should check the official Telangana Government announcements and registration portal for current enrolment instructions.',
    'launched',
    'unknown',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/news/2026/11/honble-cm-sri-a-revanth-reddy-along-with-honble-leader-of-opposition-in-the-lok-sabha-sri-rahul-gandhi-participates-in-the-launch-of-telangana-gig-workers-social-security-and-welfar/',
    '2026-12-07'
),

-- ==========================================
-- 8. INDIRAMMA ATMEeya BHAROSA
-- ==========================================

(
    'Indiramma Atmeeya Bharosa',
    'indiramma-atmeeya-bharosa',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2025-01-26',
    'Agriculture and Livelihood Support',
    'Financial assistance programme for eligible landless agricultural labour households in Telangana.',
    'Financial assistance of Rs.12,000 annually, provided in two instalments of Rs.6,000 each to eligible households.',
    'Eligible landless agricultural labour households registered under MGNREGS job cards and meeting the prescribed work requirements and other government guidelines.',
    'MGNREGS job card, Aadhaar card, ration card and bank account details, subject to official verification requirements.',
    'Beneficiary identification and verification are carried out through the Gram Sabha and government administrative process. Contact the local Gram Panchayat for current procedures.',
    'active',
    'unknown',
    'https://www.telangana.gov.in/',
    'https://cdnbbsr.s3waas.gov.in/s3ec05ba304f3809ed31d0ad97b5a2b5df/uploads/2025/07/2025071962.pdf',
    '2026-12-07'
),

-- ==========================================
-- 9. TELANGANA CROP LOAN WAIVER SCHEME 2024
-- ==========================================

(
    'Telangana Crop Loan Waiver Scheme 2024',
    'crop-loan-waiver-2024',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2024-07-18',
    'Agriculture',
    'Agricultural debt relief programme implemented by the Telangana Government to waive eligible outstanding short-term crop loans.',
    'Waiver of eligible crop loans up to Rs.2 lakh per farmer family, including principal and interest, subject to government guidelines.',
    'Eligible farmer families with qualifying short-term crop loans sanctioned or renewed between 12-12-2018 and 09-12-2023 and outstanding as of 09-12-2023, subject to official conditions.',
    'Land passbook, loan account details, family identification and other records required for official verification.',
    'Eligible loan accounts were verified through the Agriculture Department and banking institutions. Contact the bank or Agriculture Department for pending claims and grievances.',
    'implemented',
    'not_applicable',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/news/press-releases/2024/07/telangana-is-a-role-model-for-the-country-cm/',
    '2026-12-07'
),

-- ==========================================
-- 10. FINE RICE DISTRIBUTION SCHEME
-- ==========================================

(
    'Fine Rice Distribution Scheme',
    'fine-rice-distribution',
    'revanth_reddy',
    'Revanth Reddy Government',
    'telangana',
    '2025-03-31',
    'Food Security',
    'Public Distribution System initiative providing fine variety rice to eligible ration card households in Telangana.',
    'Six kilograms of fine rice per person per month, distributed free of cost through the Public Distribution System to eligible ration card beneficiaries.',
    'Eligible households holding valid ration cards, subject to the applicable Public Distribution System guidelines.',
    'Valid ration card and beneficiary details maintained in the Public Distribution System.',
    'Eligible beneficiaries receive rice through authorised fair price shops. Check ration card and distribution details with the local Civil Supplies Department.',
    'active',
    'not_applicable',
    'https://www.telangana.gov.in/',
    'https://www.telangana.gov.in/news/news-and-press-releases/2025/03/cm-sri-a-revanth-reddy-launched-the-fine-rice-distribution-scheme-in-huzurnagar/',
    '2026-12-07'
)

ON CONFLICT (government_key, slug)
DO UPDATE SET
    scheme_name = EXCLUDED.scheme_name,
    government_name = EXCLUDED.government_name,
    government_level = EXCLUDED.government_level,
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
    updated_at = CURRENT_TIMESTAMP;
