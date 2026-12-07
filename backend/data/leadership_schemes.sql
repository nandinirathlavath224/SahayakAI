-- ==========================================
-- SAHAYAK AI - LEADERSHIP SCHEMES
-- Separate table for historical and current
-- government schemes.
-- ==========================================

CREATE TABLE IF NOT EXISTS leadership_schemes (
    id BIGSERIAL PRIMARY KEY,

    scheme_name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,

    government_key VARCHAR(50) NOT NULL
        CHECK (government_key IN (
            'revanth_reddy',
            'kcr',
            'narendra_modi'
        )),

    government_name VARCHAR(150) NOT NULL,

    government_level VARCHAR(30) NOT NULL
        CHECK (government_level IN (
            'telangana',
            'central'
        )),

    department VARCHAR(255),

    launch_date DATE,

    scheme_type VARCHAR(100),

    description TEXT,
    benefits TEXT,
    eligibility TEXT,
    required_documents TEXT,
    application_process TEXT,

    current_status VARCHAR(30) NOT NULL DEFAULT 'unknown'
        CHECK (current_status IN (
            'proposed',
            'announced',
            'approved',
            'launched',
            'implemented',
            'active',
            'paused',
            'closed',
            'restructured',
            'discontinued',
            'unknown'
        )),

    application_status VARCHAR(30) NOT NULL DEFAULT 'unknown'
        CHECK (application_status IN (
            'open',
            'closed',
            'not_applicable',
            'unknown'
        )),

    official_website TEXT,
    source_url TEXT,

    last_verified DATE,

    additional_notes TEXT,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    UNIQUE (government_key, slug)
);

CREATE INDEX IF NOT EXISTS idx_leadership_schemes_government
ON leadership_schemes(government_key);

CREATE INDEX IF NOT EXISTS idx_leadership_schemes_status
ON leadership_schemes(current_status);

CREATE INDEX IF NOT EXISTS idx_leadership_schemes_level
ON leadership_schemes(government_level);