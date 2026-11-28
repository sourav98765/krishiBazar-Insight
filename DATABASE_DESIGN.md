# Database Design: KrishiBazar Insight

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    User ||--o{ PriceAlert : sets
    Commodity ||--o{ PriceRecord : has
    Commodity ||--o{ Prediction : forecasted_in
    Commodity ||--o{ PriceAlert : monitored_by
    Market ||--o{ PriceRecord : records_at
    Market ||--o{ Prediction : localized_to
    PriceSource ||--o{ PriceRecord : verifies
    
    User {
        bigint id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role "farmer | visitor | researcher | admin"
        varchar preferred_district
        timestamp created_at
    }
    
    Commodity {
        bigint id PK
        varchar name
        varchar name_bn
        varchar category "grain | vegetable | spice | pulse | fruit"
        varchar unit "kg | quintal | maund"
        boolean is_active
        timestamp created_at
    }
    
    Market {
        bigint id PK
        varchar market_name
        varchar market_name_bn
        varchar division
        varchar district
        varchar upazila
        decimal latitude
        decimal longitude
        boolean is_verified
    }
    
    PriceSource {
        bigint id PK
        varchar source_name
        varchar source_url
        varchar organization "DAM | Mendeley | BBS"
        timestamp collection_date
    }
    
    PriceRecord {
        bigint id PK
        bigint commodity_id FK
        bigint market_id FK "nullable for national averages"
        date record_date
        varchar price_type "grower | wholesale | retail"
        decimal min_price
        decimal max_price
        decimal modal_price
        bigint source_id FK
        varchar verification_status "verified | pending | flagged"
        timestamp created_at
    }
    
    Prediction {
        bigint id PK
        bigint commodity_id FK
        bigint market_id FK "nullable"
        date forecast_date
        decimal predicted_price
        decimal lower_bound
        decimal upper_bound
        varchar model_version
        decimal model_mae
        timestamp generated_at
    }
    
    PriceAlert {
        bigint id PK
        bigint user_id FK
        bigint commodity_id FK
        decimal target_price
        varchar alert_type "above | below"
        boolean is_active
        timestamp created_at
    }
```

---

## 2. Table Specifications & Schema Definitions

### 2.1 `users_user`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique user ID |
| `name` | VARCHAR(150) | NOT NULL | Full name of user |
| `email` | VARCHAR(254) | UNIQUE, NOT NULL | Contact & login identifier |
| `password` | VARCHAR(128) | NOT NULL | Argon2 / PBKDF2 hashed password |
| `role` | VARCHAR(20) | NOT NULL, DEFAULT 'farmer' | `farmer`, `visitor`, `researcher`, `admin` |
| `preferred_district`| VARCHAR(100)| NULL | Default district for local pricing |
| `preferred_language`| VARCHAR(5)  | DEFAULT 'bn' | Default UI language (`bn`, `en`) |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW()| User registration timestamp |

### 2.2 `commodities_commodity`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique commodity ID |
| `name` | VARCHAR(100) | UNIQUE, NOT NULL | English name (e.g. Garlic, Green Chilli) |
| `name_bn` | VARCHAR(100) | NOT NULL | Bengali name (e.g. রসুন, কাঁচা মরিচ) |
| `category` | VARCHAR(50) | NOT NULL | Category (Spices, Vegetables, Pulses) |
| `unit` | VARCHAR(20) | NOT NULL, DEFAULT 'kg' | Default measurement unit (kg, mon/maund) |
| `is_active` | BOOLEAN | DEFAULT TRUE | Visibility flag |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW()| Record creation time |

### 2.3 `markets_market`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique market ID |
| `market_name` | VARCHAR(150) | NOT NULL | English name (e.g. Karwan Bazar) |
| `market_name_bn`| VARCHAR(150)| NOT NULL | Bengali name (e.g. কারওয়ান বাজার) |
| `division` | VARCHAR(50) | NOT NULL | Division (Dhaka, Rajshahi, Rangpur, etc.) |
| `district` | VARCHAR(50) | NOT NULL | District (Dhaka, Bogura, Natore, etc.) |
| `upazila` | VARCHAR(50) | NULL | Upazila if available |
| `is_verified` | BOOLEAN | DEFAULT TRUE | Official government/survey market flag |

### 2.4 `prices_pricesource`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique source ID |
| `source_name` | VARCHAR(150) | NOT NULL | e.g., "DAM Daily Market Report" |
| `source_url` | VARCHAR(500) | NULL | Reference URL or publication link |
| `organization`| VARCHAR(100) | NOT NULL | e.g., "Department of Agricultural Marketing"|
| `collection_date`| DATE | NOT NULL | Date data was recorded or downloaded |

### 2.5 `prices_pricerecord`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique price record ID |
| `commodity_id` | BIGINT | FK -> `commodities.id` | Target crop |
| `market_id` | BIGINT | FK -> `markets.id`, NULLABLE | Associated market |
| `record_date` | DATE | NOT NULL | Historical market date |
| `price_type` | VARCHAR(20) | NOT NULL | `grower`, `wholesale`, `retail` |
| `minimum_price`| DECIMAL(10,2)| NOT NULL | Minimum trading price (BDT/kg) |
| `maximum_price`| DECIMAL(10,2)| NOT NULL | Maximum trading price (BDT/kg) |
| `modal_price` | DECIMAL(10,2)| NOT NULL | Most frequent / average price (BDT/kg) |
| `source_id` | BIGINT | FK -> `pricesource.id` | Provenance link |
| `verification_status`| VARCHAR(20)| DEFAULT 'verified' | `verified`, `provisional`, `flagged` |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Ingestion timestamp |

### 2.6 `predictions_prediction`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Forecast record ID |
| `commodity_id` | BIGINT | FK -> `commodities.id` | Target commodity |
| `market_id` | BIGINT | FK -> `markets.id`, NULLABLE | Target market |
| `forecast_date`| DATE | NOT NULL | Projected future date |
| `predicted_price`| DECIMAL(10,2)| NOT NULL | Expected modal price (BDT/kg) |
| `lower_bound` | DECIMAL(10,2)| NOT NULL | 95% lower confidence interval |
| `upper_bound` | DECIMAL(10,2)| NOT NULL | 95% upper confidence interval |
| `model_version`| VARCHAR(50) | NOT NULL | e.g., `XGBoost-v1.2.0-chickpea` |
| `model_mae` | DECIMAL(8,4) | NULL | Model MAE on historical validation test set |
| `generated_at` | TIMESTAMPTZ | DEFAULT NOW() | Timestamp inference executed |

### 2.7 `alerts_pricealert`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGSERIAL | PRIMARY KEY | Unique alert ID |
| `user_id` | BIGINT | FK -> `users.id` | Target farmer/user |
| `commodity_id` | BIGINT | FK -> `commodities.id` | Monitored crop |
| `target_price` | DECIMAL(10,2)| NOT NULL | Price threshold in BDT |
| `alert_type` | VARCHAR(10) | NOT NULL | `above` or `below` |
| `is_active` | BOOLEAN | DEFAULT TRUE | Alert state |

---

## 3. Database Indexes & Constraints

```sql
-- Composite index for fast historical price filtering
CREATE INDEX idx_price_lookup 
ON prices_pricerecord (commodity_id, market_id, record_date, price_type);

-- Unique constraint ensuring no duplicate price records for a commodity/market/date/type
ALTER TABLE prices_pricerecord 
ADD CONSTRAINT uq_price_record 
UNIQUE (commodity_id, market_id, record_date, price_type);

-- Index for chronological forecast queries
CREATE INDEX idx_prediction_lookup 
ON predictions_prediction (commodity_id, market_id, forecast_date);
```
