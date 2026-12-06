-- ==========================================
-- SAHAYAK AI - DATABASE SCHEMA
-- ==========================================

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    preferred_language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. GOVERNMENT SCHEMES TABLE
CREATE TABLE IF NOT EXISTS schemes (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    state_scope VARCHAR(100) DEFAULT 'ALL',
    benefits TEXT,
    documents_required TEXT,
    application_process TEXT,
    source_name VARCHAR(255),
    source_url TEXT,
    verification_status VARCHAR(20) DEFAULT 'unverified'
        CHECK (verification_status IN ('unverified', 'verified', 'expired')),
    last_verified_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. SCHEME ELIGIBILITY TABLE
CREATE TABLE IF NOT EXISTS scheme_eligibility (
    id BIGSERIAL PRIMARY KEY,
    scheme_id BIGINT NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    criterion_name VARCHAR(150) NOT NULL,
    operator VARCHAR(30),
    criterion_value TEXT,
    description TEXT,
    source_reference TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. USER APPLICATIONS TABLE
CREATE TABLE IF NOT EXISTS applications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    scheme_id BIGINT NOT NULL REFERENCES schemes(id),
    status VARCHAR(30) DEFAULT 'draft'
        CHECK (status IN (
            'draft',
            'submitted',
            'under_review',
            'approved',
            'rejected'
        )),
    application_reference VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. APPLICATION UPDATES TABLE
CREATE TABLE IF NOT EXISTS application_updates (
    id BIGSERIAL PRIMARY KEY,
    application_id BIGINT NOT NULL
        REFERENCES applications(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL,
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- DATABASE INDEXES
-- ==========================================

CREATE INDEX IF NOT EXISTS idx_users_email
ON users(email);

CREATE INDEX IF NOT EXISTS idx_schemes_category
ON schemes(category);

CREATE INDEX IF NOT EXISTS idx_schemes_state
ON schemes(state_scope);

CREATE INDEX IF NOT EXISTS idx_applications_user
ON applications(user_id);

CREATE INDEX IF NOT EXISTS idx_application_updates
ON application_updates(application_id);
-- ==========================================
-- 6. APPLICATION VERIFICATION HISTORY
-- ==========================================

CREATE TABLE IF NOT EXISTS application_verification_history (
    id BIGSERIAL PRIMARY KEY,

    application_id BIGINT NOT NULL
        REFERENCES applications(id) ON DELETE CASCADE,

    checked_status VARCHAR(50) NOT NULL,

    verification_method VARCHAR(30) NOT NULL
        DEFAULT 'manual'
        CHECK (verification_method IN ('manual', 'official_api')),

    verification_source TEXT,

    verification_result VARCHAR(30) NOT NULL
        DEFAULT 'manually_recorded'
        CHECK (verification_result IN (
            'manually_recorded',
            'officially_verified'
        )),

    checked_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_application_verification_history
ON application_verification_history(application_id);