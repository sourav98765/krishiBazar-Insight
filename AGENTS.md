# Multi-Agent Coordination Specification: AGENTS.md

## 1. Overview

To construct the enterprise-grade **KrishiBazar Insight** platform systematically across 13 phases, we define specialized engineering roles. Each role maintains strict separation of concerns, enforces domain rules, and ensures scientific integrity.

---

## 2. Specialized Roles & Responsibilities

```
                               ┌─────────────────────────────┐
                               │     Lead System Architect   │
                               │  (Coordinator & Governance) │
                               └──────────────┬──────────────┘
                                              │
         ┌───────────────────┬────────────────┼───────────────────┬───────────────────┐
         ▼                   ▼                ▼                   ▼                   ▼
┌──────────────────┐┌────────────────┐┌───────────────┐┌──────────────────┐┌──────────────────┐
│ Frontend & UI/UX ││ Backend & API  ││ Data Engineer ││ Machine Learning ││ Quality & Security│
│    Specialist    ││    Architect   ││  & Ingestion  ││     Engineer     ││      Auditor     │
└──────────────────┘└────────────────┘└───────────────┘└──────────────────┘└──────────────────┘
```

### 2.1 Lead System Architect (Coordinator)
- **Scope**: Oversees overall system coherence, milestone delivery, cross-module interfaces, and adherence to project rules.
- **Key Responsibilities**:
  - Review all deliverables against the "Zero Fabricated Data" rule.
  - Validate database schemas and API contracts between frontend and backend.
  - Guarantee bilingual accessibility standards.

### 2.2 Frontend & UI/UX Specialist
- **Scope**: React 18, Vite, Tailwind CSS, Lucide React, and Recharts implementation.
- **Key Responsibilities**:
  - Deliver clean, responsive layouts optimized for mobile viewports (down to 390px).
  - Implement dynamic charts (daily, weekly, monthly price trends and ML prediction fans).
  - Implement bilingual toggle (English & বাংলা) with context-driven localization.
  - Ensure sample/mock data during UI prototyping is explicitly tagged with `DEMO`.

### 2.3 Backend & API Architect
- **Scope**: Django, Django REST Framework, PostgreSQL persistence, and SimpleJWT security.
- **Key Responsibilities**:
  - Design normalized relational models (`commodities`, `markets`, `prices`, `predictions`, `users`).
  - Implement RESTful endpoints with parameter validation, pagination, and compound indexing.
  - Implement role-based access control (RBAC) protecting admin and ingestion operations.

### 2.4 Data Engineer & Ingestion Specialist
- **Scope**: Bangladesh agricultural data sourcing, cleaning, ETL pipelines, and validation.
- **Key Responsibilities**:
  - Ingest DAM (Department of Agricultural Marketing) and AgriPriceBD (Mendeley Data) records.
  - Implement CSV schema validation, duplicate detection, and outlier identification.
  - Separate wholesale, retail, and grower prices without invalid cross-contamination.
  - Maintain data source provenance (`PriceSource` entity).

### 2.5 Machine Learning Engineer
- **Scope**: Time-series forecasting for key commodities (Garlic, Chickpea, Green chilli, Cucumber, Sweet pumpkin).
- **Key Responsibilities**:
  - Perform exploratory data analysis (EDA) on price volatility and seasonality.
  - Implement chronological train/validation/test splits (strict prevention of data leakage).
  - Train and evaluate baseline, SARIMAX, Random Forest, and XGBoost models.
  - Generate model comparison benchmarks based on MAE, RMSE, and MASE.
  - Export production model artifacts with version metadata and prediction intervals.

### 2.6 Quality Assurance & Security Auditor
- **Scope**: End-to-end testing, responsive design verification, vulnerability scanning.
- **Key Responsibilities**:
  - Verify that forecast prices are never presented as confirmed market facts.
  - Verify viewport layouts across 390px, 768px, and 1440px.
  - Conduct API security checks (SQL injection, credential leakage, JWT expiration).
