export interface RawSaleData {
  transaction_id: string;
  date: string;
  product_id: string;
  category: string;
  region: string;
  units_sold: number;
  unit_price: number;
  discount: number;
  customer_segment: string;
  revenue?: number;
}

export const PRODUCT_CATEGORIES = ['Electronics', 'Furniture', 'Clothing', 'Appliances', 'Sports'];
export const REGIONS = ['North', 'South', 'East', 'West', 'Central'];
export const CUSTOMER_SEGMENTS = ['Corporate', 'Retail', 'Home Office', 'Small Business'];

export const generateMockDataset = (count: number = 200): RawSaleData[] => {
  const data: RawSaleData[] = [];
  const startTimestamp = new Date('2025-01-01').getTime();
  const endTimestamp = new Date('2025-12-31').getTime();

  for (let i = 0; i < count; i++) {
    const randomTime = startTimestamp + Math.random() * (endTimestamp - startTimestamp);
    const date = new Date(randomTime).toISOString().split('T')[0];
    
    // Create some noisy/missing data for the simulation to "clean"
    const hasMissingRegion = Math.random() < 0.05;
    const hasMissingCategory = Math.random() < 0.03;
    const hasNegativeUnits = Math.random() < 0.04;

    const category = hasMissingCategory ? '' : PRODUCT_CATEGORIES[Math.floor(Math.random() * PRODUCT_CATEGORIES.length)];
    const units_sold = hasNegativeUnits ? -Math.floor(Math.random() * 5 + 1) : Math.floor(Math.random() * 100) + 1;
    const unit_price = Math.floor(Math.random() * 500) + 10;
    const discount = Math.random() < 0.3 ? parseFloat((Math.random() * 0.3).toFixed(2)) : 0;

    data.push({
      transaction_id: `TXN-${10000 + i}`,
      date,
      product_id: `PROD-${1000 + Math.floor(Math.random() * 50)}`,
      category,
      region: hasMissingRegion ? '' : REGIONS[Math.floor(Math.random() * REGIONS.length)],
      units_sold,
      unit_price,
      discount,
      customer_segment: CUSTOMER_SEGMENTS[Math.floor(Math.random() * CUSTOMER_SEGMENTS.length)],
    });
  }
  return data;
};

export const cleanData = (data: RawSaleData[]) => {
  const logs: string[] = [];
  logs.push(`🔍 Initiating data cleaning on ${data.length} records...`);

  let droppedEmptyRegion = 0;
  let imputedCategory = 0;
  let absoluteNegativeUnits = 0;

  const cleaned = data.filter((item) => {
    if (!item.region) {
      droppedEmptyRegion++;
      return false; // drop rows with missing critical dimension
    }
    return true;
  }).map((item) => {
    let category = item.category;
    if (!item.category) {
      imputedCategory++;
      category = 'General'; // impute missing value
    }

    let units_sold = item.units_sold;
    if (item.units_sold < 0) {
      absoluteNegativeUnits++;
      units_sold = Math.abs(item.units_sold); // convert negative values
    }

    // Calculate gross revenue & net revenue
    const gross_revenue = units_sold * item.unit_price;
    const revenue = parseFloat((gross_revenue * (1 - item.discount)).toFixed(2));

    return {
      ...item,
      category,
      units_sold,
      revenue,
    };
  });

  logs.push(`✅ Dropped ${droppedEmptyRegion} records with missing regions.`);
  logs.push(`💡 Imputed 'General' category for ${imputedCategory} records.`);
  logs.push(`🔄 Rectified negative units sold for ${absoluteNegativeUnits} records.`);
  logs.push(`📊 Calculated revenue for all remaining records.`);
  logs.push(`✨ Cleaned dataset consists of ${cleaned.length} high-quality records.`);

  return { cleaned, logs };
};

export const calculateKPIs = (data: any[]) => {
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalUnits = data.reduce((sum, item) => sum + item.units_sold, 0);
  const avgOrderValue = totalRevenue / (data.length || 1);
  const avgDiscount = data.reduce((sum, item) => sum + item.discount, 0) / (data.length || 1);

  // Group by Category
  const categorySummary: { [key: string]: number } = {};
  data.forEach(item => {
    categorySummary[item.category] = (categorySummary[item.category] || 0) + item.revenue;
  });

  // Group by Region
  const regionSummary: { [key: string]: number } = {};
  data.forEach(item => {
    regionSummary[item.region] = (regionSummary[item.region] || 0) + item.revenue;
  });

  return {
    totalRevenue,
    totalUnits,
    avgOrderValue,
    avgDiscount,
    categorySummary,
    regionSummary,
  };
};

export const MOCK_SCRIPTS = {
  pythonCleaning: `import pandas as pd
import numpy as np

def clean_sales_data(file_path):
    print("Loading data from CSV...")
    df = pd.read_csv(file_path)
    
    initial_shape = df.shape
    print(f"Original Dataset Dimensions: {initial_shape}")
    
    # Drop rows where critical dimension 'region' is null
    df.dropna(subset=['region'], inplace=True)
    
    # Impute missing product categories with 'General'
    df['category'].fillna('General', inplace=True)
    
    # Correct negative quantities using absolute value
    df['units_sold'] = df['units_sold'].abs()
    
    # Calculate Revenue after Discount
    df['revenue'] = df['units_sold'] * df['unit_price'] * (1 - df['discount'])
    
    print(f"Processed Dataset Dimensions: {df.shape}")
    print(f"Removed {initial_shape[0] - df.shape[0]} corrupted rows.")
    
    cleaned_path = "cleaned_sales_data.csv"
    df.to_csv(cleaned_path, index=False)
    print(f"Cleaned dataset saved to: {cleaned_path}")
    return df

if __name__ == "__main__":
    clean_sales_data("raw_sales_data.csv")
`,
  sqlWarehouse: `-- 1. Data Definition Language (DDL)
CREATE TABLE IF NOT EXISTS dim_product (
    product_id VARCHAR(50) PRIMARY KEY,
    category VARCHAR(100),
    unit_price NUMERIC(10,2)
);

CREATE TABLE IF NOT EXISTS dim_customer (
    customer_segment VARCHAR(100) PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS fact_sales (
    transaction_id VARCHAR(50) PRIMARY KEY,
    date DATE,
    product_id VARCHAR(50),
    region VARCHAR(100),
    customer_segment VARCHAR(100),
    units_sold INT,
    discount NUMERIC(4,2),
    revenue NUMERIC(12,2),
    FOREIGN KEY (product_id) REFERENCES dim_product(product_id)
);

-- 2. Daily KPI Extract Query for MIS Reporting
SELECT 
    date,
    region,
    COUNT(transaction_id) AS total_orders,
    SUM(units_sold) AS total_units,
    SUM(revenue) AS total_revenue,
    AVG(revenue) AS avg_ticket_size
FROM fact_sales
GROUP BY date, region
ORDER BY date DESC;
`,
  pythonReport: `import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import pandas as pd
import requests

def get_ai_insights(df_summary):
    # Simulated AI endpoint or OpenAI integration
    try:
        prompt = f"Analyze this MIS summary and generate executive insights:\\n{df_summary.to_string()}"
        print("Sending prompt to AI API...")
        # response = requests.post("https://api.openai.com/v1/chat/completions", ...)
        return "AI INSIGHTS:\\n1. Revenue up by 14% MoM.\\n2. North Region consistently outperforms West Region by 2x."
    except Exception as e:
        return f"Could not fetch AI insights: {e}"

def generate_and_email_report():
    df = pd.read_csv("cleaned_sales_data.csv")
    summary = df.groupby('region')['revenue'].sum().reset_index()
    
    insights = get_ai_insights(summary)
    
    html_content = f"""
    <html>
      <body>
        <h2>Executive MIS Daily Summary</h2>
        {summary.to_html(index=False)}
        <h3>AI-Generated Recommendations:</h3>
        <p>{insights}</p>
      </body>
    </html>
    """
    
    # Send email automation
    # server = smtplib.SMTP('smtp.gmail.com', 587)
    # server.send_message(msg)
    print("MIS Report emailed to stakeholders.")

if __name__ == "__main__":
    generate_and_email_report()
`,
  readmeMd: `# AI-Powered MIS Reporting Dashboard
  
An end-to-end management information system (MIS) reporting framework.
It automates the ETL pipeline of organizational raw sales data, stores them in a data warehouse, and uses AI capabilities to deliver strategic insights directly to the dashboard and executive summaries.

## 🚀 Features
- **Data Ingestion:** Extracts raw files (CSV/Excel) and loads them to data frames.
- **Python ETL Pipeline:** Cleans missing parameters, formats data types, and computes core financial KPIs.
- **SQL Data Warehouse:** Implements a Star Schema (fact and dimension tables) for efficient retrieval.
- **Power BI / Tableau Integration:** Live DAX and M-Query templates to power visualizations.
- **AI Automation:** GPT model integration to analyze variances, spot anomalies, and propose actionable recommendations.

## 📁 Project Structure
- \`data/\`: Raw and processed dataset files.
- \`etl/\`: Python preprocessing and cleaning scripts.
- \`database/\`: SQL schema definition and KPI reporting scripts.
- \`dashboard/\`: Power BI / Tableau template files.
- \`automation/\`: AI generation and email reporting scripts.

## 🔧 Setup & Usage
1. Run \`python etl/clean_data.py\` to process raw files.
2. Load data into your database using \`database/store_data.sql\`.
3. Open Power BI and connect it to the SQL data warehouse.
4. Run \`python automation/generate_report.py\` to trigger automated AI reporting emails.
`
};
