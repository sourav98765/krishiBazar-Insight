# Development Roadmap: KrishiBazar Insight

This roadmap organizes the development of KrishiBazar Insight into 13 discrete phases corresponding to Prompts 01 through 13.

---

## Milestone Timeline & Phases

```mermaid
flowchart TD
    P1[Phase 01: Project Planning & Architecture] --> P2[Phase 02: Frontend UI/UX Foundation]
    P2 --> P3[Phase 03: Market Price Pages & Interactive Charts]
    P3 --> P4[Phase 04: Django Backend & DB Setup]
    P4 --> P5[Phase 05: Dataset Ingestion & Preprocessing]
    P5 --> P6[Phase 06: Machine Learning Models & Benchmarks]
    P6 --> P7[Phase 07: ML & Backend Integration]
    P7 --> P8[Phase 08: Market Comparison Engine]
    P8 --> P9[Phase 09: Smart Selling Decision Advisor]
    P9 --> P10[Phase 10: Farmer Dashboard & Bengali Localization]
    P10 --> P11[Phase 11: Admin Portal & Data Management]
    P11 --> P12[Phase 12: End-to-End Testing & Security QA]
    P12 --> P13[Phase 13: Final Deployment & Documentation]
```

---

## Detailed Phase Breakdown

### Phase 01: Project Planning and Architecture (Current)
- **Goal**: Create foundational architecture, database design, roadmap, and multi-agent roles.
- **Deliverables**:
  - `PROJECT_PLAN.md`
  - `SYSTEM_ARCHITECTURE.md`
  - `DATABASE_DESIGN.md`
  - `DEVELOPMENT_ROADMAP.md`
  - `AGENTS.md`
- **Verification**: Review against strict project rules (no fabricated data, data source lineage, modular design).

### Phase 02: Frontend UI/UX
- **Goal**: Build modern, responsive agricultural SaaS frontend using React, Vite, Tailwind CSS, and Lucide icons.
- **Deliverables**:
  - React + Vite project scaffold with standard Tailwind styling (forest green, warm yellow, off-white palette).
  - Navigation bar, Hero section, Popular commodities, Price preview, How it works, AI introduction, Footer.
  - Page routes: Home, Market Prices, Prediction, Comparison, Advisor, About, Farmer Dashboard, Login/Register.
  - Reusable components with explicit DEMO labels on sample cards.

### Phase 03: Market Price Pages
- **Goal**: Complete agricultural price management interface with deep filtering and visualizations.
- **Deliverables**:
  - Filters: Commodity, Division, District, Upazila, Market, Date Range, Price Type (grower/wholesale/retail).
  - Daily, weekly, monthly charts via Recharts.
  - Real-time client-side filtering, empty states, and loading skeletons.

### Phase 04: Backend and Database
- **Goal**: Django backend with Django REST Framework and PostgreSQL / SQLite compatibility.
- **Deliverables**:
  - Modular apps: `users`, `commodities`, `markets`, `prices`, `predictions`, `advisor`, `alerts`.
  - Serializers, viewsets, URL routers, JWT auth, admin console.
  - Environment variable configuration (`.env`).

### Phase 05: Agricultural Dataset Collection & Preprocessing
- **Goal**: Genuine agricultural data ingestion pipeline for Bangladesh (DAM, Mendeley AgriPriceBD).
- **Deliverables**:
  - `preprocessing.py`, `data_validation.py`, `import_dataset.py`, `data_dictionary.md`.
  - Automated cleaning: duplicate removal, outlier flagging, date normalization, unit verification.

### Phase 06: Machine Learning Models
- **Goal**: Train real forecasting models on historical time-series for benchmark crops (Garlic, Chickpea, Green chilli, Cucumber, Sweet pumpkin).
- **Deliverables**:
  - EDA notebook, feature engineering (lags, rolling stats, seasonality).
  - Models: Naive Baseline, SARIMAX, Random Forest, XGBoost.
  - Chronological splits evaluated on MAE, RMSE, MASE.
  - `model_comparison.csv` and `model_evaluation_report.md`.

### Phase 07: ML Integration with Django
- **Goal**: Real-time forecast endpoints serving 1-day, 7-day, and 14-day predictions with confidence intervals.
- **Deliverables**:
  - `/api/forecast/`, `/api/forecast/commodity/<id>/`.
  - Storage of generated forecasts, visual confidence intervals in UI.

### Phase 08: Market Comparison Module
- **Goal**: Multi-market selling price comparison factoring in distance, transport, and handling expenses.
- **Deliverables**:
  - Net return calculator: $\text{Expected Revenue} - \text{Transport} - \text{Handling}$.
  - Multi-market selector with comparative Recharts visualization.

### Phase 09: Smart Selling Advisor
- **Goal**: Quantitative farmer decision-support ("Sell Now vs Wait").
- **Deliverables**:
  - Cost models factoring in daily storage fees, freight, and commodity-specific spoilage rates.
  - Clear decision outputs (*Sell Now*, *Wait*, *Insufficient Information*).

### Phase 10: Farmer Dashboard & Bengali Language
- **Goal**: Frictionless farmer experience with full Bengali localization.
- **Deliverables**:
  - Language toggle (`en` / `bn`), localized terminology, high-contrast accessible typography.
  - Farmer dashboard with pinned commodities, local district prices, and price alert manager.

### Phase 11: Admin Dashboard & Price Management
- **Goal**: Secure administrative portal for data stewardship and model auditing.
- **Deliverables**:
  - CSV file uploader with schema validation, preview mode, and duplicate rejection.
  - Ingestion audit logs and model versioning dashboard.

### Phase 12: Testing, Security & Quality Assurance
- **Goal**: Full-stack verification across unit, integration, responsive viewport, and security vectors.
- **Deliverables**:
  - Frontend responsiveness tests at 390px, 768px, 1440px.
  - Backend API unit tests, authentication checks, ML chronological validation.

### Phase 13: Final Deployment and Documentation
- **Goal**: Complete release package, production setup guides, and comprehensive documentation suite.
- **Deliverables**:
  - Full documentation: `README.md`, `PROJECT_OVERVIEW.md`, `API_DOCUMENTATION.md`, `ML_METHODOLOGY.md`, `USER_MANUAL.md`, etc.
