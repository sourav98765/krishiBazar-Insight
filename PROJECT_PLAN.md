# Project Plan: KrishiBazar Insight

**Full Title**: Market-Aware Agricultural Price Forecasting and Selling Decision Support for Smallholder Farmers in Bangladesh Using Machine Learning  
**Project Identifier**: `krishibazar-insight`  
**Target Release**: Production 2026  

---

## 1. Executive Summary & Problem Statement

In Bangladesh, agriculture employs over 40% of the labor force and contributes significantly to GDP. However, smallholder farmers face severe market asymmetry:
1. **Opaque & Intermediated Pricing**: Middlemen (*farias*, *beparis*, *aratdars*) capture high margins while farmers lack visibility into actual wholesale and retail rates across regional wholesale markets (*mokams*).
2. **Post-Harvest Distress Selling**: Lack of reliable short-term price outlooks forces farmers to sell immediately after harvest, frequently during peak supply gluts when prices collapse.
3. **High Spoilage & Logistics Costs**: Perishable agricultural commodities (green chilli, cucumber, sweet pumpkin, garlic, chickpeas) incur high spoilage and transport costs, making decisions on whether to store, transport, or sell locally complex and risky.

**KrishiBazar Insight** bridges this gap by delivering:
- Dual-lingual (Bengali & English) market intelligence.
- Historical daily, weekly, and monthly price trends across divisions, districts, upazilas, and major wholesale markets.
- Real machine learning forecasts (1-day, 7-day, 14-day horizons) with prediction uncertainty intervals.
- Multi-market net return comparisons incorporating dynamic transport and handling costs.
- A **Smart Selling Advisor** that evaluates holding vs. immediate selling through net present value and spoilage loss calculations.

---

## 2. Core Objectives

1. **Price Transparency**: Provide verified grower, wholesale, and retail prices sourced from official datasets (DAM - Department of Agricultural Marketing, AgriPriceBD / Mendeley Data) with complete provenance tracking.
2. **Strict Scientific Rigor**: Forecasts must never be confused with real market prices. Models are trained chronologically without data leakage and output prediction confidence bounds.
3. **Actionable Farmer Decision Support**: Translate ML predictions and cost parameters (spoilage, storage, freight) into unambiguous selling advisories (e.g. *Sell Now*, *Wait & Store*, or *Insufficient Data*).
4. **Inclusive Accessibility**: Designed specifically for smallholder farmers with low digital literacy, featuring large typography, intuitive iconography, responsive mobile-first layouts, and native Bengali localization.
5. **Robust Administrative Auditing**: Provide administrative tools for CSV ingestion, schema validation, outlier checking, model performance tracking, and role-based access control.

---

## 3. User Personas & Target Roles

| Persona | Role | Key Needs & Tasks | Primary Interface |
|---|---|---|---|
| **Rahim Mia** | Smallholder Farmer | Checks local market price for green chilli; decides whether to harvest and sell today or wait 5 days; checks transport cost to nearby district market. | Farmer Dashboard, Smart Selling Advisor (Bengali, Mobile) |
| **Dr. Nusrat Jahan** | Agricultural Researcher / Extension Officer | Analyzes historical price volatility, seasonal trends, and model metrics across divisions over multi-year periods. | Market Prices, Price Prediction, Evaluation Reports |
| **Tanvir Ahmed** | Wholesale Trader / Visitor | Compares wholesale prices between regional markets (e.g., Karwan Bazar vs Bogura Mokam) factoring in freight costs. | Market Comparison Module |
| **System Admin** | Platform Administrator | Imports DAM CSV data, reviews ingestion errors/duplicates, validates data sources, manages models. | Admin Dashboard |

---

## 4. Key Functional Modules

```
                    ┌─────────────────────────────────────────┐
                    │          KrishiBazar Insight            │
                    └────────────────────┬────────────────────┘
                                         │
     ┌───────────────────┬───────────────┴───────────────┬───────────────────┐
     ▼                   ▼                               ▼                   ▼
┌──────────────┐  ┌──────────────┐               ┌──────────────┐    ┌──────────────┐
│ Market Price │  │   ML Price   │               │    Market    │    │Smart Selling │
│  Intelligence│  │  Forecasting │               │  Comparison  │    │   Advisor    │
└──────┬───────┘  └──────┬───────┘               └──────┬───────┘    └──────┬───────┘
       │                 │                              │                   │
       ▼                 ▼                              ▼                   ▼
- Grower/Wholesale/ Retail - 1, 7, 14-Day Horizons     - Multi-market query - Spoilage % decay
- Geographic Filtering    - Prediction intervals       - Net return formula - Storage cost/kg/day
- Historical trend charts - Volatility indicators      - Transport freight  - Sell Now vs Wait
```

---

## 5. Technology Stack Summary

- **Frontend**: React 18+, Vite, JavaScript (ESNext), Tailwind CSS, React Router v6, Recharts, Lucide React icons.
- **Backend**: Python 3.11+, Django 5+, Django REST Framework (DRF), SimpleJWT authentication, django-cors-headers.
- **Database**: PostgreSQL (with SQLite compatibility for isolated development/test environments).
- **Machine Learning**: Pandas, NumPy, Scikit-learn, XGBoost, Statsmodels (SARIMAX), Joblib.
- **DevOps & Tooling**: Git, GitHub, REST API specifications, Postman collections.

---

## 6. Implementation Principles & Guardrails

1. **Zero Price Fabrication**: System never invents fake prices. If data is absent for an upazila or date, return clear empty states (`No verified price record available for this selection`).
2. **Transparent Forecast Labeling**: Machine learning predictions are always explicitly marked with **PREDICTION / পূর্বাভাস**, model version, generation date, and lower/upper prediction intervals.
3. **Data Lineage**: Every recorded price must trace back to a verified `PriceSource` (DAM or AgriPriceBD citation).
4. **Offline Resilience & Fast TTI**: Minimal bundle footprint, optimized Tailwind utility usage, and mobile viewport optimization down to 390px.
