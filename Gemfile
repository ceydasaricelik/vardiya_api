# frozen_string_literal: true
source "https://rubygems.org"

# Core Framework
gem "rails", "~> 8.1.2"
gem "pg", "~> 1.1"
gem "puma", ">= 5.0"

# Optional: JSON builder (we’re doing pure API so commented)
# gem "jbuilder"

# Timezone support for Windows (not needed in WSL, but harmless)
gem "tzinfo-data", platforms: %i[windows jruby]

# Rails 8 built-in background services
gem "solid_cache"
gem "solid_queue"
gem "solid_cable"

# Boot optimizations
gem "bootsnap", require: false

# Deployment and performance
gem "kamal", require: false
gem "thruster", require: false

# Optional: secure password helpers (not needed yet)
# gem "bcrypt", "~> 3.1.7"

# Optional: handle CORS if a frontend will access API from browser
gem "rack-cors"


# -----------------------------
# 💎 Development & Test Group
# -----------------------------
group :development, :test do
  # Debugger
  gem "debug", platforms: %i[mri windows], require: "debug/prelude"

  # Security scanner
  gem "brakeman", require: false

  # Code style linter
  gem "rubocop-rails-omakase", require: false
end

# -----------------------------
# 💎 Test Group Only
# -----------------------------
group :test do
  # Cucumber for BDD (require: false to prevent early load warning)
  gem "cucumber-rails", "~> 4.0", require: false

  # Database cleaner for resetting test data
  gem "database_cleaner-active_record", "~> 2.2"

  # RSpec for step assertions and extended testing
  gem "rspec", "~> 3.13"
end
