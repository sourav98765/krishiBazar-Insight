# KrishiBazar Insight (কৃষি বাজার ইনসাইট)
## Comprehensive Project Specification & Details

**Project Title**: Market-Aware Agricultural Price Forecasting and Selling Decision Support for Smallholder Farmers in Bangladesh Using Machine Learning  
**Platform Identifier**: `krishibazar-insight`  
**Target Release**: Production 2026  
**Status**: Phase 01 (Architecture & System Design), Phase 02 (Frontend UI/UX), & Phase 03 (Market Price Intelligence) Completed  

---

## 1. Executive Summary & Problem Background

In Bangladesh, agriculture contributes over 12% to the national GDP and directly employs more than 40% of the active labor force. Despite rapid mobile adoption and internet penetration across rural communities, smallholder farmers face severe market friction:

1. **Information Asymmetry & Middlemen Exploitation**:
   - Farmers primarily rely on word-of-mouth quotes from local village middlemen (*farias*, *beparis*, and *aratdars*).
   - Real-time wholesale and retail prices at district headquarters and major national wholesale centers (*mokams* such as Karwan Bazar in Dhaka, Mahasthangarh in Bogura, or Khatunganj in Chattogram) are hidden from farmers.
2. **Post-Harvest Distress Selling**:
   - Perishable crops (e.g., green chilli, cucumber, sweet pumpkin, garlic) experience seasonal harvest gluts.
   - Lacking dependable short-term price outlooks, farmers sell their entire harvest at distress prices immediately after harvest, suffering substantial financial losses.
3. **Complex Logistics & Spoilage Calculations**:
   - Transporting crops to higher-paying wholesale markets incurs freight fees, handling labor, and transit spoilage.
   - Holding crops in cold storage or traditional aeration facilities incurs daily storage charges and quality degradation.
   - Farmers lack mathematical decision-support tools to evaluate whether the expected price increase will outweigh storage and logistics costs.

**KrishiBazar Insight** is built as an open, research-grade, bilingual platform that provides accurate price transparency, machine learning forecasts, multi-market net return calculations, and personalized selling decision support.

---

## 2. Core Objectives

- **Verified Price Transparency**: Deliver daily grower, wholesale, and retail prices aggregated from the Department of Agricultural Marketing (DAM) and peer-reviewed datasets (AgriPriceBD / Mendeley Data).
- **Strict Scientific Integrity (Zero Fabricated Data)**: Never generate fake market prices. Forecasts are strictly labeled as machine learning projections with confidence intervals, distinguishing observed historical facts from predictive calculations.
- **Short-Term Price Forecasting**: Provide 1-day, 7-day, and 14-day time-series price forecasts for benchmark commodities (Garlic, Chickpea, Green chilli, Cucumber, Sweet pumpkin).
- **Market Net Return Comparison**: Calculate expected revenue across multiple wholesale markets after subtracting dynamic transport and handling costs.
- **Smart Selling Decision Support**: Formulate a quantitative model answering: *"Should I sell my harvest today or store and wait for a higher future price?"*
- **Accessible & Farmer-Centric UX**: Mobile-first responsive layout (down to 390px viewports), high-contrast typography, and native Bengali (বাংলা) localization.

---

## 3. System Architecture & Tech Stack

```
                              ┌──────────────────────────────────────────────┐
                              │            React 18 + Vite SPA               │
                              │  Tailwind CSS | Recharts | Lucide Icons      │
                              │  Bilingual Context (English & বাংলা)         │
                              └──────────────────────┬───────────────────────┘
                                                     │ REST API / JSON
                                                     ▼
                              ┌──────────────────────────────────────────────┐
                              │        Django REST Framework Backend         │
                              │  SimpleJWT Auth | RBAC | CORS Middleware     │
                              │  Modular Apps: prices, predictions, advisor  │
                              └──────────────┬────────────────┬──────────────┘
                                             │                │
                      ┌──────────────────────┘                └──────────────────────┐
                      ▼                                                              ▼
       ┌──────────────────────────────┐                              ┌──────────────────────────────┐
       │   PostgreSQL Relational DB   │                              │   Machine Learning Engine    │
       │  Compound Indexed Records    │                              │  SARIMAX, Random Forest,     │
       │  Audit Logs & Provenance     │                              │  XGBoost Time-Series Models  │
       └──────────────────────────────┘                              └──────────────────────────────┘
```

### Full Technology Stack
- **Frontend**: React 18, Vite, JavaScript (ESNext), Tailwind CSS, React Router v6, Recharts, Lucide React icons.
- **Backend**: Python 3.11+, Django 5+, Django REST Framework (DRF), SimpleJWT, django-cors-headers.
- **Database**: PostgreSQL (relational storage with compound indexes on `[commodity_id, market_id, record_date, price_type]`).
- **Machine Learning**: Pandas, NumPy, Scikit-learn, XGBoost, Statsmodels (SARIMAX), Joblib.
- **Data Engineering**: Automated CSV ingestion, duplicate detection, IQR outlier filtering, date normalization.

---

## 4. Key Modules & Functional Specifications

### 4.1 Market Price Intelligence (`/prices`)
- **Multi-Level Filtering**: Filter historical records by commodity, division (Dhaka, Rajshahi, Chattogram, etc.), district, upazila, market name, and date range.
- **Price Tiers**: Distinct separation of:
  - **Grower Price (কৃষক মূল্য)**: Price received at farm gate / primary rural market.
  - **Wholesale Price (পাইকারি মূল্য)**: Price traded at wholesale *mokams*.
  - **Retail Price (খুচরা মূল্য)**: Price paid by final urban consumers.
- **Data Visualizations**: Daily, weekly, and monthly trend lines illustrating price spread between tiers.
- **Provenance Tracking**: Every record displays source organization (e.g. DAM Daily Market Bulletin) and verification status.

### 4.2 Machine Learning Price Forecasting (`/forecast`)
- **Horizons**: 1-day (tomorrow's outlook), 7-day (weekly projection), and 14-day outlooks.
- **Forecast Fan Chart**: Displays actual observed historical prices alongside predicted values and 95% statistical confidence intervals (lower and upper bounds).
- **Model Versioning & Metrics**: Surfaces active model version (e.g. `XGBoost-Reg-v1.2.0`) and benchmark validation metrics (Mean Absolute Error: MAE, Root Mean Squared Error: RMSE, Mean Absolute Scaled Error: MASE).
- **Prominent Disclaimers**: Clear banner warning farmers that forecasts are predictive statistical estimates and subject to supply shocks or weather events.

### 4.3 Multi-Market Net Return Comparison (`/comparison`)
- **Objective**: Determine whether transporting crops to a larger urban wholesale market yields higher net profits compared to selling at the local village market.
- **Net Return Formula**:
  $$\text{Net Return} = (\text{Quantity} \times \text{Wholesale Price}) - \text{Transport Freight} - \text{Handling Cost}$$
- **Interactive Outputs**: Visual bar charts comparing Gross Revenue vs Transport Freight vs Net Return.

### 4.4 Smart Selling Decision Advisor (`/advisor`)
- **Objective**: Evaluates whether holding harvest in storage is financially advantageous or risky.
- **Parameters**:
  - Crop volume ($Q$ kg)
  - Current market price ($P_0$)
  - Expected future price ($P_t$)
  - Holding duration ($t$ days)
  - Storage cost ($C_s$ BDT/kg/day)
  - Spoilage / dehydration loss ($\delta$ %)
  - Transport freight ($C_t$)
- **Mathematical Formulations**:
  $$\text{Current Net Revenue} = (Q \times P_0) - C_t$$
  $$\text{Retained Crop Quantity} = Q \times (1 - \delta)$$
  $$\text{Future Net Revenue} = (\text{Retained Quantity} \times P_t) - (Q \times C_s \times t) - C_t$$
  $$\Delta \text{Net Gain} = \text{Future Net Revenue} - \text{Current Net Revenue}$$
- **Advisory Recommendations**:
  1. *Waiting May Be Financially Beneficial*: Future price appreciation covers storage fees and spoilage loss.
  2. *Selling Now May Be Preferable*: Storage costs and spoilage decay exceed potential price gains.
  3. *Neutral / Insufficient Margin*: Margin difference is negligible relative to holding risk.

### 4.5 Farmer Dashboard (`/dashboard`)
- Customized portal tailored for smallholder farmers:
  - Default preferred district and upazila configuration.
  - Pinned crop cards showing local wholesale price updates and weekly trend indicators.
  - Saved SMS/Push price threshold alerts (e.g. notify when green chilli crosses ৳150/kg).

---

## 5. Target User Roles & Permissions

| Role | Access Scope |
|---|---|
| **Farmer (কৃষক)** | Access to local prices, bilingual farmer dashboard, smart selling advisor, market comparison, SMS/alert configuration. |
| **General Visitor** | Public access to all historical price search pages, commodity trends, and general price forecasting. |
| **Agricultural Researcher** | Access to multi-year historical time-series datasets, model comparison benchmarks (MAE/RMSE/MASE), and data export. |
| **Platform Administrator** | CSV dataset upload, schema validation, outlier auditing, model artifact deployment, user access management. |

---

## 6. Development Milestones & Phase Progress

- [x] **Phase 01: Project Planning & System Architecture** — Completed
  - Deliverables: `PROJECT_PLAN.md`, `SYSTEM_ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `DEVELOPMENT_ROADMAP.md`, `AGENTS.md`.
- [x] **Phase 02: Frontend UI/UX Foundation** — Completed
  - Deliverables: React 18, Vite, Tailwind CSS design system, responsive navigation, footer, hero section, bilingual language context.
- [x] **Phase 03: Market Price Pages & Visualizations** — Completed
  - Deliverables: `MarketPricesPage.jsx`, `PricePredictionPage.jsx`, `MarketComparisonPage.jsx`, `SmartSellingAdvisorPage.jsx`, `FarmerDashboardPage.jsx`, Recharts charts, and demo sample dataset.
- [ ] **Phase 04: Django Backend & PostgreSQL Database** — Next
- [ ] **Phase 05: Agricultural Dataset Collection & Preprocessing (DAM & AgriPriceBD)**
- [ ] **Phase 06: Time-Series Forecasting ML Models (SARIMAX, RF, XGBoost)**
- [ ] **Phase 07: ML Integration with Django Endpoints**
- [ ] **Phase 08: Market Comparison Production API**
- [ ] **Phase 09: Smart Selling Decision Production Engine**
- [ ] **Phase 10: Farmer SMS & Mobile Alert System**
- [ ] **Phase 11: Admin Portal & CSV Ingestion Pipeline**
- [ ] **Phase 12: End-to-End Testing (390px, 768px, 1440px viewports & API security)**
- [ ] **Phase 13: Production Deployment & Comprehensive Documentation**
