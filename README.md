# NimbusAI Churn & Retention Analysis

## Project Overview
This project analyzes customer churn drivers, retention risks, revenue trends, and support behavior for NimbusAI using SQL, MongoDB, Python, and Power BI.

The objective was to identify key churn patterns, investigate behavioral signals, and generate actionable business recommendations.

---

## Tools Used
- PostgreSQL (SQL Analysis)
- MongoDB (Aggregation Pipelines)
- Python / Pandas (Data Cleaning & Wrangling)
- Power BI (Dashboarding & Visualization)

---

## Project Structure

### SQL Analysis
Includes PostgreSQL queries covering:

- Monthly Recurring Revenue (MRR) trend analysis  
- Churn and retention analysis  
- Support ticket churn drivers  
- Revenue concentration by country  
- Data quality and duplicate investigation

File:
- churn_analysis.sql

---

## MongoDB Analysis
Aggregation pipelines were used to analyze:

- User activity events (51K+ events)
- Feature usage behavior
- Duplicate/orphan event investigation
- NPS survey response analysis
- Customer sentiment signals

File:
- mongo_queries.js

---

## Data Wrangling
Python notebook used for:

- Data cleaning
- Duplicate checks
- MRR growth calculations
- Preparing CSVs for dashboard modeling

File:
- data_wrangling.ipynb

Outputs:
- clean_mrr.csv
- clean_tickets.csv
- country_revenue.csv

---

## Dashboard
Power BI dashboard includes:

- Monthly Recurring Revenue Trend
- Month-over-Month Growth %
- Churn Rate by Support Ticket Category
- Support Ticket Volume by Category
- Top Revenue Generating Countries

Files:
- NimbusAI_Dashboard.pbix


Published dashboard link included in:
- dashboard_link.txt

---

## Key Findings

### 1. Support Friction Drives Churn
Billing, technical, and performance-related issues show the highest churn rates.

### 2. Revenue Growth is Strong but Volatile
MRR grew substantially through 2025, though some volatility suggests retention risks remain.

### 3. Revenue Concentration Risk
Revenue is concentrated in a few major markets, led by the United States.

---

## Recommendations
1. Prioritize reducing billing-related friction  
2. Use support + NPS signals for early churn intervention  
3. Diversify growth outside concentrated revenue markets

---

## Technical Decision
Duplicate and orphan behavioral events were isolated and analyzed separately rather than blindly removed, preserving potential behavioral signals while addressing data quality issues.

---

## Future Work
With more time, this could be extended into predictive churn modeling using support, product usage, and NPS signals for proactive retention scoring.

---

## Deliverables Included
- SQL query file  
- MongoDB query file  
- Python wrangling notebook  
- Dashboard PBIX file  
- Supporting CSV datasets  
- Dashboard link  
- Video walkthrough link

---
Author: Ritesh More