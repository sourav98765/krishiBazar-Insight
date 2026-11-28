# System Architecture: KrishiBazar Insight

## 1. High-Level Architectural Diagram

```
                                  USER INTERFACE LAYER
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        React 18 + Vite Single Page Application                         │
│  - Tailwind CSS UI Components                                                          │
│  - Lucide React Iconography                                                            │
│  - Recharts Visualizations (Daily, Weekly, Monthly Trends, Fan Forecasts)              │
│  - Bilingual Context (English / বাংলা)                                                 │
│  - Routes: Home | Market Prices | Prediction | Comparison | Advisor | Dashboard | Auth │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ HTTP / JSON REST
                                            ▼
                                  API GATEWAY & SECURITY
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               Django REST Framework                                    │
│  - Token Authentication (SimpleJWT)                                                    │
│  - Role-Based Access Control (Farmer, Visitor, Researcher, Admin)                     │
│  - Rate Limiting, Input Validation & Sanitization                                      │
│  - CORS Headers & Security Middleware                                                  │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
        ┌───────────────────────────────────┼───────────────────────────────────┐
        ▼                                   ▼                                   ▼
┌──────────────────┐               ┌──────────────────┐                ┌──────────────────┐
│   Core Modules   │               │ Decision Engine  │                │    ML Service    │
│ - users          │               │ - advisor        │                │ - predictions    │
│ - commodities    │               │   (Net Return,   │                │   (Model Runner, │
│ - markets        │               │    Spoilage Calc,│                │    Inference     │
│ - prices         │               │    Holding Cost) │                │    Pipelines)    │
│ - alerts         │               │ - comparison     │                │                  │
└────────┬─────────┘               └────────┬─────────┘                └────────┬─────────┘
         │                                  │                                   │
         └──────────────────────────────────┼───────────────────────────────────┘
                                            │
                                            ▼
                                   PERSISTENCE LAYER
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          PostgreSQL Relational Database                                │
│  - Partitioned / Indexed Price Records (date, commodity_id, market_id, price_type)     │
│  - Audit Logs & CSV Ingestion Provenance (PriceSources)                                │
│  - Forecast Store & Prediction History                                                 │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Directory & Workspace Structure

```
krishibazar-insight/
├── PROJECT_PLAN.md
├── SYSTEM_ARCHITECTURE.md
├── DATABASE_DESIGN.md
├── DEVELOPMENT_ROADMAP.md
├── AGENTS.md
│
├── frontend/                     # React + Vite Application
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── index.html
│   └── src/
│       ├── assets/               # Logos, SVG icons, imagery
│       ├── components/           # Reusable UI components
│       │   ├── common/           # Navbar, Footer, Button, Card, Badge, Modal, EmptyState
│       │   ├── charts/           # PriceTrendChart, ForecastChart, ComparisonBarChart
│       │   └── forms/            # PriceFilterBar, CommoditySelect, MarketSelect
│       ├── context/              # AuthContext, LanguageContext (EN/BN)
│       ├── locales/              # en.json, bn.json translations
│       ├── pages/
│       │   ├── HomePage.jsx
│       │   ├── MarketPricesPage.jsx
│       │   ├── PricePredictionPage.jsx
│       │   ├── MarketComparisonPage.jsx
│       │   ├── SmartSellingAdvisorPage.jsx
│       │   ├── AboutPage.jsx
│       │   ├── FarmerDashboardPage.jsx
│       │   ├── AdminDashboardPage.jsx
│       │   ├── LoginPage.jsx
│       │   └── RegisterPage.jsx
│       ├── services/             # api.js, priceService.js, forecastService.js
│       └── utils/                # currencyFormatter.js, dateFormatter.js, calculations.js
│
├── backend/                      # Django REST Framework Application
│   ├── manage.py
│   ├── requirements.txt
│   ├── krishibazar/              # Project configuration
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── apps/
│       ├── users/                # Custom user model, JWT auth, permissions
│       ├── commodities/          # Commodity taxonomy, unit conversion
│       ├── markets/              # Division, District, Upazila, Wholesale Markets
│       ├── prices/               # Historical PriceRecords, Sources, Ingestion
│       ├── predictions/          # Model inference endpoints, forecast caching
│       ├── advisor/              # Selling advisor calculation engine
│       └── alerts/               # Price alerts and notifications
│
├── ml_engine/                    # Machine Learning Pipeline
│   ├── data/
│   │   ├── raw/                  # Original datasets (AgriPriceBD, DAM downloads)
│   │   └── processed/            # Cleaned, normalized time-series
│   ├── notebooks/
│   │   └── eda.ipynb             # Exploratory Data Analysis
│   ├── models/                   # Saved model artifacts (.pkl, .joblib, .json)
│   ├── src/
│   │   ├── preprocessing.py     # Cleaning, missing imputation, scaling
│   │   ├── feature_engineering.py # Lag features, rolling statistics, calendar
│   │   ├── train.py              # Chronological train loop across baseline, SARIMA, RF, XGB
│   │   ├── evaluate.py           # MAE, RMSE, MASE computation
│   │   └── predict.py            # Inference wrapper for backend integration
│   ├── model_comparison.csv      # Chronological benchmark table
│   └── model_evaluation_report.md
│
└── data_pipeline/                # Data Ingestion & ETL
    ├── import_dataset.py
    ├── data_validation.py
    └── data_dictionary.md
```

---

## 3. Data Flow & Communication Lifecycle

1. **Market Price Retrieval**:
   - Client sends filtered query (`GET /api/prices/?commodity=1&district=Bogura&price_type=wholesale&start_date=2024-01-01`).
   - DRF validates query parameters, leverages compound database indices on `(commodity, market, date, price_type)`, and returns serialized JSON.
   - Recharts renders interactive daily/weekly/monthly curves with standard error bars.

2. **Forecast Request & Inference**:
   - Client invokes `GET /api/forecast/commodity/1/?market_id=4&horizon=7`.
   - Backend checks if a valid forecast generated within 24 hours exists in `PredictionRecord`.
   - If missing/expired, ML inference engine loads the versioned model artifact, computes recursive lag features up to +7 or +14 days, computes 95% confidence intervals, saves outputs to DB, and returns data to the client with `model_version` and disclaimer.

3. **Smart Selling Advisor Logic**:
   - Client submits parameters: quantity ($Q$ kg), current local price ($P_0$), forecast future price ($P_t$), storage cost/day ($C_s$), transport cost ($C_t$), handling cost ($C_h$), spoilage rate ($\delta$).
   - Backend or frontend calculation engine computes:
     $$R_{\text{current}} = Q \times P_0 - C_{t0} - C_{h0}$$
     $$Q_{\text{future}} = Q \times (1 - \delta)$$
     $$R_{\text{future}} = Q_{\text{future}} \times P_t - (C_s \times t \times Q) - C_{tt} - C_{ht}$$
     $$\Delta R = R_{\text{future}} - R_{\text{current}}$$
   - Classifies outcome into *Sell Now*, *Wait*, or *Neutral/Uncertain* accompanied by risk factors.

---

## 4. Security, Error Handling & Governance

- **Authentication**: JWT tokens stored securely; refresh tokens rotated.
- **Data Integrity**: Price modifications restricted to `admin` role with audit logging.
- **Rate Limiting**: Protect prediction endpoints against computational exhaustion.
- **Fail-Safe Disclaimers**: Strict UI guardrails differentiating historical facts from predictive calculations.
