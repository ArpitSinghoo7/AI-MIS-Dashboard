# AI-Powered MIS Reporting Dashboard

Automated Management Information System (MIS) that ingests raw business data,
calculates KPIs, generates AI insights via Claude API, visualises in Power BI,
and emails PDF reports on a schedule.

## Tech Stack
- Python 3.11 · Pandas · NumPy
- MySQL / PostgreSQL
- Power BI / Tableau
- Claude API (Anthropic) for AI insights
- fpdf2 for PDF generation

## Quick Start
```bash
git clone https://github.com/yourname/mis-dashboard
cd mis-dashboard
pip install -r requirements.txt
cp .env.example .env          # fill in your keys
python data/sample/generate_sample.py
python scripts/clean.py
python scripts/kpi.py
python scripts/ai_insights.py
python scripts/report_generator.py
```

## Features
- Automated data cleaning and validation
- KPI engine: Revenue, Growth, Trends, Return Rate
- AI-generated insights, anomaly alerts, recommendations
- PDF report auto-emailed daily/weekly
- Power BI / Tableau dashboard integration

## Environment Variables
| Variable | Description |
|---|---|
| ANTHROPIC_API_KEY | Claude API key |
| DB_PASSWORD | MySQL password |
| SMTP_USER | Email sender address |
| SMTP_PASS | App password |

## Project Structure
See folder tree in documentation.
