-- Execute all setup scripts in order
-- This script will run the table creation and setup

-- First, create profiles table and trigger
\i 001_create_profiles.sql

-- Then create business tables
\i 002_create_business_tables.sql

-- Note: Sample data script (003) is commented out and should be run manually after user registration
