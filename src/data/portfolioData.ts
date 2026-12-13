export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface AchievementCounter {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export type SkillProficiency = "Strong" | "Proficient" | "Familiar";

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  accent: "cyan" | "purple";
  items: {
    name: string;
    focus: string;
    proficiency: SkillProficiency;
    iconKey: string;
  }[];
}

export interface CapabilityCard {
  title: string;
  stack: string;
  description: string;
  iconKey: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export type ProjectFilterCategory =
  | "ALL PROJECTS"
  | "POWER BI"
  | "PYTHON"
  | "SQL";

export type ProjectDashboardTheme = "sales" | "churn" | "ecommerce";

export interface ProjectKpiWidget {
  label: string;
  value: string;
  delta: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  code: string;
  title: string;
  shortDescription: string;
  problemSolved: string;
  projectType: string;
  datasetSizeBadge: string;
  tools: string[];
  category: "POWER BI" | "PYTHON" | "SQL";
  filterTags: Exclude<ProjectFilterCategory, "ALL PROJECTS">[];
  featured?: boolean;
  theme: ProjectDashboardTheme;
  domainUrl: string;
  image: string;
  realScreenshotImage?: string;
  powerBiEmbedUrl?: string;
  pbitDownloadUrl?: string;
  pbitLabel?: string;
  githubUrl: string;
  scopeBadge: string;
  highlightTag: string;
  accent: "cyan" | "purple" | "emerald";
  previewKpis: ProjectKpiWidget[];
  modal: {
    overview: string;
    scenario: string;
    datasetAttribution: string;
    datasetDescription: string;
    dataCleaning: string;
    methodology: string;
    codeSnippet: {
      language: string;
      title: string;
      code: string;
    };
    keyFindings: string[];
    recommendations: string[];
    businessImpact: string;
    screenshots: { title: string; caption: string; image: string }[];
  };
}

export interface JourneyEntry {
  id: string;
  track: "simulation" | "education";
  title: string;
  organization: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
  tools: string[];
  badgeLabel: string;
  certificateImage?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  completionDate: string;
  status: string;
  credentialId?: string;
  verifyUrl: string;
  image: string;
  accent: "cyan" | "purple";
}

export interface ProfilePlatform {
  name: string;
  handle: string;
  description: string;
  url: string;
  iconKey: string;
  accent: "cyan" | "purple";
  isConfigured: boolean;
}

export type ProjectDatasetId = "pizza-sales" | "customer-behavior";

export interface DatasetShowcaseSnapshot {
  id: ProjectDatasetId;
  label: string;
  datasetTag: string;
  note: string;
  kpis: {
    label: string;
    value: string;
    detail: string;
  }[];
  primaryTrendTitle: string;
  primaryTrendSubtitle: string;
  primaryTrend: { bucket: string; ordersOrSpend: number }[];
  secondaryBarTitle: string;
  secondaryBarSubtitle: string;
  secondaryBars: { name: string; value: number }[];
  donutTitle: string;
  donutSubtitle: string;
  categoryMix: { name: string; value: number; unit: string; color: string }[];
  segmentTitle: string;
  segmentSubtitle: string;
  highlights: { label: string; value: string; tone: "cyan" | "purple" | "sky" }[];
}

export interface ResumeImpactBullet {
  project: string;
  action: string;
  finding: string;
  impact: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "Aditya Bhoi",
    brandTitle: "ADITYA BHOI / DATA ANALYST",
    initials: "AB",
    email: "adibhoi0316@gmail.com",
    contactEmail: "adibhoi0316@gmail.com",
    phone: "+91-9358114460",
    location: "Vadodara, Gujarat, India",
    availability:
      "OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES • ONSITE / HYBRID / REMOTE",
    resumeHref: "/Aditya-Bhoi-Resume.pdf",
    resumeLabel: "Download Resume",
    year: "2026",
  },

  navLinks: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavLinkItem[],

  hero: {
    heading: "I Turn Raw Data Into Meaningful Business Insights.",
    subtitle:
      "Data analyst focused on turning complex datasets into clear, actionable insights by cleaning raw data, uncovering trends, and building interactive dashboards that support better business decisions.",
    roles: [
      "Data Analyst",
      "Python Developer",
      "Power BI Developer",
      "SQL Analyst",
    ],
    primaryCta: "Explore My Projects",
    secondaryCta: "Download Resume",
    achievements: [
      {
        metric: "21,350",
        label: "Pizza Orders",
        detail: "$817.8K • SQL Schema",
      },
      {
        metric: "3,900+",
        label: "Customer Rows",
        detail: "$233K • Python & BI",
      },
      {
        metric: "438K",
        label: "E-Com Sales",
        detail: "37K Profit • Power BI",
      },
    ],
  },

  quantifiedImpact: [
    {
      project: "Pizza Sales (SQL)",
      action: "Analyzed 21,350 orders ($817,860)",
      finding: "Found 1:00 PM peak hour & Size L as top size",
      impact: "Recommendation: staffing & inventory planning",
    },
    {
      project: "Customer BI (Python + Power BI)",
      action: "Cleaned 3,900+ purchase records ($233K)",
      finding: "Clothing #1 • Young Adults top segment",
      impact: "Recommendation: targeted campaigns & retention",
    },
    {
      project: "E-Commerce BI (Power BI + SQL)",
      action: "Built multi-axis drill-down reporting",
      finding: "Top products vs. low-profit regions",
      impact: "Recommendation: margin & inventory planning",
    },
  ] satisfies ResumeImpactBullet[],

  about: {
    heading: "Behind Every Dataset, There's a Story.",
    portraitImage: "/images/aditya-bhoi.jpg",
    floatingTechs: ["Python", "SQL", "Power BI", "Excel"],
    introParagraphs: [
      "I'm a final-year B.Tech student in Computer Science Engineering (Artificial Intelligence) at Parul University, Vadodara, passionate about finding insights in raw data and turning them into actionable business decisions.",
      "Using Python, SQL, Power BI, and Advanced Excel, I've analyzed 25,000+ sales and customer records, including 21,350 pizza orders generating $817,860 in revenue and 3,900+ customer purchases generating $233K in revenue. I develop KPIs, track revenue trends, build interactive Power BI dashboards using DAX and Power Query, and write SQL queries using joins and window functions.",
      "I've also completed virtual job simulations with Deloitte and Tata through Forage. I'm looking for a Data Analyst opportunity where I can solve real-world business problems and deliver actionable insights.",
    ],
    counters: [
      {
        value: 25,
        suffix: "K+",
        label: "Records Analyzed",
        detail: "21,350 Pizza Orders + 3,900 Customer Records",
      },
      {
        value: 3,
        suffix: "",
        label: "Analytics Projects",
        detail: "SQL, Python & Power BI",
      },
    ] satisfies AchievementCounter[],
  },

  skills: {
    heading: "My Analytical Toolkit",
    subtitle: "Core tools and methods used to clean data, query schemas, and build BI dashboards.",
    groups: [
      {
        id: "languages-bi",
        code: "01",
        title: "Core Stack",
        accent: "cyan",
        items: [
          {
            name: "Python",
            focus: "Data cleaning, transformation & EDA scripts",
            proficiency: "Strong",
            iconKey: "code",
          },
          {
            name: "SQL",
            focus: "Multi-table joins, CTEs & window functions",
            proficiency: "Strong",
            iconKey: "database",
          },
          {
            name: "Power BI",
            focus: "Interactive dashboards, KPIs & drill-downs",
            proficiency: "Strong",
            iconKey: "barchart",
          },
          {
            name: "Advanced Excel",
            focus: "PivotTables, XLOOKUP, formulas & dashboards",
            proficiency: "Proficient",
            iconKey: "table",
          },
        ],
      },
      {
        id: "python-libraries",
        code: "02",
        title: "Libraries & BI",
        accent: "purple",
        items: [
          {
            name: "Pandas & NumPy",
            focus: "DataFrame preprocessing, arrays & aggregations",
            proficiency: "Strong",
            iconKey: "layers",
          },
          {
            name: "Matplotlib & Seaborn",
            focus: "Distribution plots, heatmaps & trend charts",
            proficiency: "Proficient",
            iconKey: "linechart",
          },
          {
            name: "DAX & Power Query",
            focus: "Calculated measures & automated ETL shaping",
            proficiency: "Strong",
            iconKey: "trending",
          },
          {
            name: "MySQL",
            focus: "Relational schemas & query optimization",
            proficiency: "Strong",
            iconKey: "server",
          },
        ],
      },
      {
        id: "db-tools",
        code: "03",
        title: "Databases & Workflow",
        accent: "cyan",
        items: [
          {
            name: "EDA & Data Cleaning",
            focus: "Deduplication, null handling & KPI analysis",
            proficiency: "Strong",
            iconKey: "filter",
          },
          {
            name: "Jupyter & VS Code",
            focus: "Interactive notebooks & SQL/Python authoring",
            proficiency: "Strong",
            iconKey: "sparkles",
          },
          {
            name: "Git & GitHub",
            focus: "Version control & documented project repos",
            proficiency: "Proficient",
            iconKey: "gitbranch",
          },
          {
            name: "Statistics",
            focus: "Descriptive metrics, distributions & correlation",
            proficiency: "Proficient",
            iconKey: "sigma",
          },
        ],
      },
    ] satisfies SkillGroup[],
    capabilities: [
      {
        title: "Dashboard Building",
        stack: "Power BI + DAX + Power Query",
        description:
          "Design interactive KPI scorecards, time-intelligence trends, and dynamic multi-level slicers for decision makers.",
        iconKey: "barchart",
      },
      {
        title: "SQL Analysis",
        stack: "MySQL • Joins, CTEs & Window Functions",
        description:
          "Query multi-table relational databases cleanly to uncover revenue rankings, peak demand windows, and margin gaps.",
        iconKey: "database",
      },
      {
        title: "Data Cleaning & EDA",
        stack: "Python • Pandas, NumPy & Seaborn",
        description:
          "Resolve missing values, standardize raw schemas, and extract behavioral distributions before visualization.",
        iconKey: "filter",
      },
    ] satisfies CapabilityCard[],
    workflowSteps: [
      {
        step: "01",
        title: "Understand Problem",
        detail: "Define the business question and target KPIs before touching the data.",
      },
      {
        step: "02",
        title: "Clean Data",
        detail: "Validate joins, remove duplicates, and impute missing values in Python or SQL.",
      },
      {
        step: "03",
        title: "Analyze",
        detail: "Run SQL window queries, Python EDA distributions, and Power BI DAX cuts.",
      },
      {
        step: "04",
        title: "Recommend",
        detail: "Translate quantified patterns into clear operational and revenue actions.",
      },
    ] satisfies WorkflowStep[],
    currentlyLearning: [
      "Advanced SQL Optimization & CTEs",
      "A/B Testing & Applied Statistics",
      "Power BI Row-Level Security & Storytelling",
    ],
  },

  projects: {
    index: "03",
    eyebrow: "SELECTED ANALYTICS PROJECTS",
    heading: "Turning Data Into Decisions.",
    subtitle:
      "From raw datasets to actionable insights — explore my analytical projects built using SQL, Python and Power BI.",
    filters: [
      "ALL PROJECTS",
      "POWER BI",
      "PYTHON",
      "SQL",
    ] satisfies ProjectFilterCategory[],
    items: [
      {
        id: "pizza-sales-analysis",
        number: "01",
        code: "PROJECT 01",
        title: "Pizza Sales Analysis",
        shortDescription:
          "Analyzed 21,350 pizza orders generating $817,860 in revenue across a four-table relational MySQL schema by writing 13 SQL queries using joins and window functions (RANK() OVER, SUM() OVER).",
        problemSolved:
          "Identified 1:00 PM as the peak ordering hour and Size Large as the top-ordered pizza size, alongside category-wise revenue rankings to support kitchen staffing and inventory planning.",
        projectType: "Relational SQL Analytics",
        datasetSizeBadge: "4-Table SQL Schema",
        tools: ["MySQL", "SQL", "13 Queries", "Window Functions"],
        category: "SQL",
        filterTags: ["SQL"],
        featured: true,
        theme: "sales",
        domainUrl: "github.com/AdityaBhoi/Pizza-Sales-SQL-Project",
        image: "/images/project-sales.svg",
        powerBiEmbedUrl:
          "https://github.com/AdityaBhoi/Pizza-Sales-SQL-Project/tree/main/Queries",
        githubUrl: "https://github.com/AdityaBhoi/Pizza-Sales-SQL-Project",
        scopeBadge: "React Data Preview • Not Live Power BI",
        highlightTag: "21,350 Orders Analyzed",
        accent: "cyan",
        previewKpis: [
          { label: "Total Revenue", value: "$817,860", delta: "4-Table Schema" },
          { label: "Total Orders", value: "21,350", delta: "13 SQL Queries" },
          { label: "Peak Hour / Size", value: "1:00 PM", delta: "Top Size: L" },
        ],
        modal: {
          overview:
            "End-to-end relational SQL investigation of 21,350 pizza orders totaling $817,860 in revenue across a normalized 4-table MySQL database schema.",
          scenario:
            "A pizza business wanted granular visibility into hourly order spikes, customer size demand, and category-wise menu revenue across its relational POS database.",
          datasetAttribution:
            "Dataset: Pizza Sales relational dataset (4 linked CSV/SQL tables, 21,350 orders). Used for learning and portfolio purposes.",
          datasetDescription:
            "Normalized 4-table MySQL schema (orders, order_details, pizzas, pizza_types) totaling 21,350 orders and $817,860 revenue.",
          dataCleaning:
            "Verified primary and foreign key joins across all 4 tables in MySQL Workbench, parsed order timestamps cleanly, and checked zero missing quantities or prices.",
          methodology:
            "Authored 13 structured SQL queries using multi-table INNER JOINs, CTEs, and window functions (RANK() OVER and SUM() OVER) to evaluate hourly demand, size distribution, and cumulative category revenue.",
          codeSnippet: {
            language: "SQL (MySQL 8+)",
            title: "Peak Hour & Cumulative Category Revenue Window Query",
            code: `-- Rank pizzas within each category and track running revenue
WITH category_sales AS (
  SELECT
    pt.category,
    pt.name,
    ROUND(SUM(od.quantity * p.price), 2) AS item_revenue
  FROM order_details od
  JOIN pizzas p ON od.pizza_id = p.pizza_id
  JOIN pizza_types pt ON p.pizza_type_id = pt.pizza_type_id
  GROUP BY pt.category, pt.name
)
SELECT
  category,
  name,
  item_revenue,
  RANK() OVER (PARTITION BY category ORDER BY item_revenue DESC) AS category_rank,
  ROUND(
    SUM(item_revenue) OVER (PARTITION BY category ORDER BY item_revenue DESC),
    2
  ) AS running_category_revenue
FROM category_sales;`,
          },
          keyFindings: [
            "Peak ordering hour is 1:00 PM during the lunch rush, followed by a secondary evening dinner surge around 6:00 PM.",
            "Size Large is the top-selling pizza size across customer transactions, driving primary dough and packaging volume.",
            "Category-wise revenue across Classic, Supreme, Veggie, and Chicken summed cleanly to $817,860 across 21,350 orders via 13 SQL queries.",
          ],
          recommendations: [
            "Schedule extra kitchen staff ahead of the 12:00–1:00 PM lunch rush and 6:00 PM evening dinner window.",
            "Maintain higher safety stock levels for Size Large dough bases and packaging boxes.",
          ],
          businessImpact:
            "Recommendation: add extra kitchen staff around the 12–1 PM peak and stock more Size Large pizzas, based on hourly order patterns across 21,350 orders.",
          screenshots: [
            {
              title: "Pizza Sales SQL Insights Visual",
              caption: "Hourly Orders trend, Size Mix, and Category Share summary.",
              image: "/images/project-sales.svg",
            },
          ],
        },
      },
      {
        id: "customer-behavior-analytics",
        number: "02",
        code: "PROJECT 02",
        title: "Customer Behavior Analytics",
        shortDescription:
          "Cleaned and analyzed 3,900+ purchase records ($233,000 total revenue, $59.76 average purchase, 3.75/5 average rating) using Python and SQL, then designed a Power BI dashboard examining Category Mix and Age Cohorts.",
        problemSolved:
          "Identified Clothing as the top revenue-generating category and young adults as the highest-spending customer age cohort to guide targeted campaigns and retention.",
        projectType: "Python + SQL + Power BI",
        datasetSizeBadge: "3,900+ Records",
        tools: ["Python", "SQL", "Power BI", "Category Mix & Age Cohorts"],
        category: "PYTHON",
        filterTags: ["PYTHON", "SQL", "POWER BI"],
        featured: true,
        theme: "churn",
        domainUrl: "github.com/AdityaBhoi/customer-behavior-analytics-end-to-end-project",
        image: "/images/dashboard-customer-behavior.png",
        realScreenshotImage: "/images/dashboard-customer-behavior.png",
        pbitDownloadUrl: "/downloads/CUSTOMER_BEHAVIOR_ANALYTICS.pbit",
        pbitLabel: "Download Power BI (.pbit)",
        githubUrl: "https://github.com/AdityaBhoi/customer-behavior-analytics-end-to-end-project",
        scopeBadge: "Actual Power BI Screenshot",
        highlightTag: "Customer Intelligence Through Data",
        accent: "purple",
        previewKpis: [
          { label: "Total Revenue", value: "$233,000", delta: "3,900+ Rows" },
          { label: "Avg Purchase", value: "$59.76", delta: "DAX KPI" },
          { label: "Avg Rating", value: "3.75 / 5", delta: "Top: Clothing" },
        ],
        modal: {
          overview:
            "Full-cycle customer intelligence pipeline uniting Python preprocessing, MySQL database storage (`customer_behavior.customer`), and an interactive Power BI dashboard (`CUSTOMER_BEHAVIOR_ANALYTICS.pbit`) across 3,900+ purchase records.",
          scenario:
            "A retail team wanted to understand which product categories, age groups, shipping preferences, and subscription statuses drive total spend ($233,000), average purchase amount ($59.76), and review ratings (3.75 / 5).",
          datasetAttribution:
            "Dataset: Customer Shopping Behavior dataset (3,900+ purchase records, 19 columns in MySQL `customer_behavior.customer`, $233,000 revenue). Used for learning and portfolio purposes.",
          datasetDescription:
            "19-column MySQL table (`public customer`) tracking `customer_id`, `age`, `gender`, `item_purchased`, `category`, `purchase_amount`, `location`, `size`, `color`, `season`, `review_rating`, `subscription_status`, `shipping_type`, `discount_applied`, `previous_purchases`, `payment_method`, `frequency_of_purchases`, `age_group`, and `purchase_frequency_days`.",
          dataCleaning:
            "Handled missing review ratings via category-level median imputation in Python (Pandas), standardized 19 column schemas, and connected Power BI directly to the cleaned MySQL `customer_behavior` database via Power Query.",
          methodology:
            "Built a 1600×900 Power BI report (`CUSTOMER_BEHAVIOR_ANALYTICS.pbit`) featuring 4 top KPI cards (`Number of Customers`, `Average Purchase Amount`, `Average Review Rating`, `Sum of Purchase Amount`), 4 sidebar slicers (`Subscription Status`, `Gender`, `Category`, `Shipping Type`), and 5 analytical charts (`Customer Subscription Status` donut, `Revenue by category`, `Sales by category`, `Revenue by Age Group`, and `Sales by Age Group`).",
          codeSnippet: {
            language: "Power Query M + DAX",
            title: "Verified MySQL Connection & Power BI DAX Measures (.pbit)",
            code: `// Power Query M Source (CUSTOMER_BEHAVIOR_ANALYTICS.pbit)
let
  Source = MySQL.Database("localhost", "customer_behavior", [ReturnSingleDatabase=true]),
  customer_behavior_customer = Source{[Schema="customer_behavior", Item="customer"]}[Data]
in
  customer_behavior_customer

// Verified Power BI DAX Measures ('public customer')
Number of Customers     = COUNT('public customer'[customer_id])        // 3,900+
Average Purchase Amount = AVERAGE('public customer'[purchase_amount])  // $59.76
Average Review Rating   = AVERAGE('public customer'[review_rating])    // 3.75 / 5`,
          },
          keyFindings: [
            "Cleaned 3,900+ purchase rows generating $233,000 in total revenue, averaging $59.76 per order and a 3.75 / 5 review rating.",
            "Clothing ranked as the #1 revenue-generating product category ahead of Accessories, Footwear, and Outerwear.",
            "Young Adults emerged as the highest-spending customer age cohort across purchase categories.",
          ],
          recommendations: [
            "Focus seasonal campaigns and loyalty incentives directly on the Young Adult shopper demographic.",
            "Maintain broad assortment depth in Clothing while auditing rating feedback on lower-scored items.",
          ],
          businessImpact:
            "Recommendation: prioritize promotional budget on Young Adults and flagship Clothing lines based on $233,000 across 3,900+ transactions.",
          screenshots: [
            {
              title: "Customer Behavior Power BI Dashboard (Actual Export)",
              caption: "Interactive slicer view (Subscription Status, Gender, Category, Shipping Type) with age cohort & revenue breakdowns.",
              image: "/images/dashboard-customer-behavior.png",
            },
          ],
        },
      },
      {
        id: "ecommerce-sales-dashboard",
        number: "03",
        code: "PROJECT 03",
        title: "E-Commerce Sales Dashboard",
        shortDescription:
          "Modeled Orders and Details tables in Power BI and SQL using DAX to monitor Revenue, Profit, Quantity, and AOV KPIs alongside monthly profit trends and regional and sub-category performance to support inventory and margin decisions.",
        problemSolved:
          "Surfaced high-performing markets led by Maharashtra, top-profit sub-categories led by Printers, Clothing volume share (63%), and peak November profitability for regional sales and inventory planning.",
        projectType: "Power BI + SQL + DAX",
        datasetSizeBadge: "Orders + Details Model",
        tools: ["Power BI", "SQL", "DAX", "Orders & Details Model"],
        category: "POWER BI",
        filterTags: ["POWER BI", "SQL"],
        featured: false,
        theme: "ecommerce",
        domainUrl: "github.com/AdityaBhoi/E-Commerce-Sales-Dashboard",
        image: "/images/dashboard-ecommerce.png",
        realScreenshotImage: "/images/dashboard-ecommerce.png",
        pbitDownloadUrl: "/downloads/ECOMMERCE_SALES_DASHBOARD.pbit",
        pbitLabel: "Download Power BI (.pbit)",
        githubUrl: "https://github.com/AdityaBhoi/E-Commerce-Sales-Dashboard",
        scopeBadge: "Actual Power BI Screenshot",
        highlightTag: "438K Sales • 37K Profit",
        accent: "emerald",
        previewKpis: [
          { label: "Total Sales", value: "438K", delta: "Profit: 37K" },
          { label: "Units Sold", value: "5,615", delta: "AOV: 121K" },
          { label: "Top Market", value: "Maharashtra", delta: "COD 44% / UPI 21%" },
        ],
        modal: {
          overview:
            "Interactive Power BI e-commerce reporting system (`ECOMMERCE_SALES_DASHBOARD.pbit`) joining `Orders.csv` and `Details.csv` on `Order ID` to monitor 438K total sales, 37K profit, 5,615 units sold, and 121K sum of AOV.",
          scenario:
            "Sales and operations planners needed a unified 1280×720 Power BI dashboard to track monthly profit trends, regional performance across Indian states, top customer spend, and payment mode mix with Quarter and State slicers.",
          datasetAttribution:
            "Dataset: E-Commerce `Orders.csv` & `Details.csv` datasets. Screenshot (`dashboard-preview.png`) and metrics sourced directly from `E-Commerce-Sales-Dashboard` GitHub repository.",
          datasetDescription:
            "Two-table relational Power BI model joined via `Order ID`: `Orders` (`Order ID`, `Order Date`, `CustomerName`, `State`, `City`) and `Details` (`Order ID`, `Amount`, `Profit`, `Quantity`, `Category`, `Sub-Category`, `PaymentMode`, calculated `AOV`).",
          dataCleaning:
            "Loaded and typed `Orders.csv` and `Details.csv` in Power Query (1252 CSV parsing & promoted headers), established the `Details[Order ID] -> Orders[Order ID]` relationship, and added the calculated `AOV` column (`[Amount] / [Quantity]`).",
          methodology:
            "Designed a 1280×720 Power BI dashboard featuring 4 KPI cards (`438K Amount`, `37K Profit`, `5,615 Quantity`, `121K AOV`), 2 top slicers (`Order Date — Quarter`, `State`), and 6 visuals (`Profit by Month`, `Profit by Sub-Category`, `Amount by State`, `Amount by CustomerName`, plus `Category` and `PaymentMode` quantity donuts).",
          codeSnippet: {
            language: "Power Query M + DAX",
            title: "Verified Orders–Details Join, AOV Formula & SQL Diagnostic",
            code: `// Power BI Calculated Column (Dashboard.pbit -> Details)
AOV = Details[Amount] / Details[Quantity]

-- Equivalent SQL Diagnostic across Orders & Details
SELECT
  o.State,
  d.Category,
  SUM(d.Amount) AS total_amount,
  SUM(d.Profit) AS total_profit,
  ROUND(SUM(d.Amount) / NULLIF(SUM(d.Quantity), 0), 2) AS avg_order_value
FROM Orders o
JOIN Details d ON o.\`Order ID\` = d.\`Order ID\`
GROUP BY o.State, d.Category
ORDER BY total_profit DESC;`,
          },
          keyFindings: [
            "Maharashtra generated the highest sales revenue, ahead of Madhya Pradesh, Uttar Pradesh, Delhi, and Rajasthan.",
            "Clothing led unit volume at 63% (Electronics 21%, Furniture 17%), while Printers ranked #1 in sub-category profit.",
            "November recorded the peak monthly profit, with COD (44%) and UPI (21%) as the top checkout payment modes.",
          ],
          recommendations: [
            "Prioritize stock replenishment for top-profit Printers & Bookcases and top-volume Clothing lines ahead of Q4 (November peak).",
            "Maintain smooth COD fulfillment and promote UPI offers across top revenue states led by Maharashtra & Madhya Pradesh.",
          ],
          businessImpact:
            "Recommendation: prioritize inventory for Printers and Clothing ahead of November seasonal demand and optimize fulfillment across Maharashtra and Madhya Pradesh.",
          screenshots: [
            {
              title: "E-Commerce Sales Power BI Dashboard (Actual Export)",
              caption: "Live metrics: 438K Sales, 37K Profit, 5,615 Quantity, 121K AOV across State, PaymentMode & Sub-Category.",
              image: "/images/dashboard-ecommerce.png",
            },
          ],
        },
      },
    ] satisfies ProjectCaseStudy[],
  },

  dashboardShowcase: {
    heading: "Dashboard Previews",
    badge: "Portfolio Project Data — React Preview",
    subtitle:
      "Interactive previews rebuilt in React from my project data. The original dashboards were built in Power BI; screenshots are inside each case study. Switch between datasets below.",
    defaultDataset: "pizza-sales" as ProjectDatasetId,
    datasets: {
      "pizza-sales": {
        id: "pizza-sales",
        label: "Pizza Sales (21,350 Orders)",
        datasetTag: "SQL / MySQL • 4-Table Schema",
        note: "Headline KPIs come from my Pizza Sales SQL project ($817,860 revenue, 21,350 orders across 13 queries, 1:00 PM peak hour, Size L top preference); charts visualize those findings.",
        kpis: [
          {
            label: "Total Revenue",
            value: "$817,860",
            detail: "Sum across 4 SQL tables",
          },
          {
            label: "Total Orders",
            value: "21,350",
            detail: "13 SQL queries executed",
          },
          {
            label: "Peak Order Hour",
            value: "1:00 PM",
            detail: "Lunch rush peak + 6 PM surge",
          },
          {
            label: "Top Pizza Size",
            value: "Size L",
            detail: "Highest customer preference",
          },
        ],
        primaryTrendTitle: "Hourly Orders",
        primaryTrendSubtitle: "Two daily peaks: 1:00 PM lunch rush & 6:00 PM dinner surge",
        primaryTrend: [
          { bucket: "10AM", ordersOrSpend: 520 },
          { bucket: "11AM", ordersOrSpend: 1480 },
          { bucket: "12PM", ordersOrSpend: 2540 },
          { bucket: "1PM", ordersOrSpend: 2940 },
          { bucket: "2PM", ordersOrSpend: 1960 },
          { bucket: "4PM", ordersOrSpend: 1510 },
          { bucket: "6PM", ordersOrSpend: 2380 },
          { bucket: "8PM", ordersOrSpend: 2150 },
          { bucket: "10PM", ordersOrSpend: 1120 },
        ],
        secondaryBarTitle: "Size Mix (Pizza Quantity)",
        secondaryBarSubtitle: "Size L leads customer order preference",
        secondaryBars: [
          { name: "Size L", value: 18526 },
          { name: "Size M", value: 15385 },
          { name: "Size S", value: 14137 },
          { name: "XL", value: 544 },
        ],
        donutTitle: "Category Share",
        donutSubtitle: "Distribution across 4 pizza categories",
        categoryMix: [
          { name: "Classic", value: 26.9, unit: "%", color: "#00D4FF" },
          { name: "Supreme", value: 25.5, unit: "%", color: "#8B5CF6" },
          { name: "Chicken", value: 23.9, unit: "%", color: "#38BDF8" },
          { name: "Veggie", value: 23.7, unit: "%", color: "#A78BFA" },
        ],
        segmentTitle: "Verified SQL Findings",
        segmentSubtitle: "Ranked using RANK() OVER & SUM() OVER across 13 queries",
        highlights: [
          {
            label: "Primary Peak Hour",
            value: "1:00 PM (followed by 6:00 PM dinner window)",
            tone: "cyan",
          },
          {
            label: "Top Ordered Size",
            value: "Size L (largest order volume across menu)",
            tone: "purple",
          },
          {
            label: "SQL Query Scope",
            value: "13 queries • 4-table JOINs, RANK() OVER, SUM() OVER",
            tone: "sky",
          },
        ],
      },
      "customer-behavior": {
        id: "customer-behavior",
        label: "Customer Behavior (3,900+ Rows)",
        datasetTag: "Python + SQL + Power BI DAX",
        note: "These KPIs come from my Customer Behavior Analytics project ($233K revenue, 3,900+ purchases, $59.76 avg purchase, 3.75 avg rating, Clothing #1, Young Adults top cohort).",
        kpis: [
          {
            label: "Total Revenue",
            value: "$233,000",
            detail: "DAX Total Revenue card",
          },
          {
            label: "Purchase Records",
            value: "3,900+",
            detail: "Cleaned via Python & SQL",
          },
          {
            label: "Average Purchase",
            value: "$59.76",
            detail: "DAX Average Purchase KPI",
          },
          {
            label: "Average Rating",
            value: "3.75 / 5",
            detail: "Purchases rated across catalog",
          },
        ],
        primaryTrendTitle: "Spend Across Age Cohorts",
        primaryTrendSubtitle: "Young Adults rank as highest-spending customer segment",
        primaryTrend: [
          { bucket: "Young Adults", ordersOrSpend: 102000 },
          { bucket: "Middle-Aged", ordersOrSpend: 59000 },
          { bucket: "Adults (35-44)", ordersOrSpend: 42000 },
          { bucket: "Seniors (55+)", ordersOrSpend: 30000 },
        ],
        secondaryBarTitle: "Revenue by Category",
        secondaryBarSubtitle: "Clothing drives the #1 revenue share",
        secondaryBars: [
          { name: "Clothing", value: 104200 },
          { name: "Accessories", value: 74200 },
          { name: "Footwear", value: 36100 },
          { name: "Outerwear", value: 18500 },
        ],
        donutTitle: "Category Share",
        donutSubtitle: "Illustrative split aligned to $233K revenue",
        categoryMix: [
          { name: "Clothing", value: 44.7, unit: "%", color: "#00D4FF" },
          { name: "Accessories", value: 31.8, unit: "%", color: "#8B5CF6" },
          { name: "Footwear", value: 15.5, unit: "%", color: "#38BDF8" },
          { name: "Outerwear", value: 8.0, unit: "%", color: "#A78BFA" },
        ],
        segmentTitle: "Key Revenue Drivers",
        segmentSubtitle: "Key revenue drivers across 3,900+ records",
        highlights: [
          {
            label: "#1 Revenue Category",
            value: "Clothing (highest overall product line spend)",
            tone: "cyan",
          },
          {
            label: "Top Spending Cohort",
            value: "Young Adults (highest age-bracket contribution)",
            tone: "purple",
          },
          {
            label: "Quality & Ticket KPIs",
            value: "$59.76 Avg Purchase • 3.75 Avg Rating • Purchases rated 3.5+ stars tracked",
            tone: "sky",
          },
        ],
      },
    } satisfies Record<ProjectDatasetId, DatasetShowcaseSnapshot>,
  },

  experience: {
    heading: "Simulations & Education",
    subtitle:
      "Hands-on virtual job simulations in Data Analytics, Technology, and Generative AI, alongside my B.Tech in Computer Science Engineering (Artificial Intelligence) at Parul University.",
    entries: [
      {
        id: "sim-tata",
        track: "simulation",
        title: "Tata: GenAI Powered Data Analytics Job Simulation",
        organization: "Forage • Tata (Virtual Job Simulation)",
        duration: "Jul 3, 2026",
        responsibilities: [
          "Performed Exploratory Data Analysis (EDA) and customer risk profiling using financial data to identify patterns associated with payment delinquency.",
        ],
        achievements: [
          "Developed an AI-driven customer collections strategy based on risk segmentation and summarized recommendations in a business report.",
        ],
        tools: ["EDA", "Risk Profiling", "GenAI Analytics", "Business Reporting"],
        badgeLabel: "Virtual Job Simulation",
        certificateImage: "/images/cert-tata-genai.png",
      },
      {
        id: "sim-deloitte-tech",
        track: "simulation",
        title: "Deloitte Technology Job Simulation",
        organization: "Forage • Deloitte (Virtual Job Simulation)",
        duration: "Jul 2, 2026",
        responsibilities: [
          "Completed practical software development and coding workflow tasks as part of Deloitte's Technology virtual experience program.",
        ],
        achievements: [
          "Completed technical assignments involving coding, development workflows, and problem-solving, delivering task outputs through the Forage platform.",
        ],
        tools: ["Coding", "Development", "Problem Solving"],
        badgeLabel: "Virtual Job Simulation",
        certificateImage: "/images/cert-deloitte-tech.png",
      },
      {
        id: "sim-deloitte",
        track: "simulation",
        title: "Deloitte Data Analytics Job Simulation",
        organization: "Forage • Deloitte (Virtual Job Simulation)",
        duration: "Jun 11, 2026",
        responsibilities: [
          "Analyzed forensic accounting datasets to identify anomalies, investigate data inconsistencies, and uncover potential irregularities.",
        ],
        achievements: [
          "Identified unusual patterns in forensic accounting data and documented key findings in a concise analytical report.",
        ],
        tools: ["Data Analysis", "Anomaly Detection", "Forensic Datasets", "Reporting"],
        badgeLabel: "Virtual Job Simulation",
        certificateImage: "/images/cert-deloitte-analytics.png",
      },
      {
        id: "edu-parul",
        track: "education",
        title: "B.Tech in Computer Science Engineering (Artificial Intelligence)",
        organization: "Parul University, Vadodara",
        duration: "2023 – 2027",
        responsibilities: [
          "Undergraduate coursework covering Python programming, SQL, Database Management Systems, Statistics, and Artificial Intelligence.",
        ],
        achievements: [
          "Applied analytical concepts to real-world sales, customer behavior, and e-commerce datasets, working with 25,000+ records across data analysis projects.",
        ],
        tools: ["Python", "SQL", "MySQL", "Power BI", "Statistics"],
        badgeLabel: "Education",
      },
    ] satisfies JourneyEntry[],
  },

  certifications: {
    heading: "Certifications",
    subtitle:
      "Explore my professional certifications and virtual job simulations, covering Data Analytics, Python, SQL, and Generative AI. Each credential includes a certificate preview and a verification link where available.",
    items: [
      {
        id: "cert-ibm-python",
        name: "Data Analysis with Python (DA0101EN)",
        issuer: "IBM (Cognitive Class)",
        completionDate: "Apr 26, 2026",
        status: "Verified",
        credentialId: "d02b73b1453a470eb319289c0e81c0e4",
        verifyUrl:
          "https://courses.cognitiveclass.ai/certificates/d02b73b1453a470eb319289c0e81c0e4",
        image: "/images/cert-ibm-python.png",
        accent: "cyan",
      },
      {
        id: "cert-hackerrank-sql",
        name: "SQL (Intermediate)",
        issuer: "HackerRank",
        completionDate: "May 29, 2026",
        status: "Verified",
        credentialId: "ID: CCC1DA43428A",
        verifyUrl: "https://www.hackerrank.com/certificates/ccc1da43428a",
        image: "/images/cert-hackerrank-sql.png",
        accent: "purple",
      },
      {
        id: "cert-kaggle-python",
        name: "Python (Kaggle Learn)",
        issuer: "Kaggle",
        completionDate: "Apr 24, 2026",
        status: "Verified",
        verifyUrl: "",
        image: "/images/cert-kaggle-python.png",
        accent: "cyan",
      },
      {
        id: "cert-letsupgrade-dsa",
        name: "DSA with Java Bootcamp",
        issuer: "LetsUpgrade • NSDC • ITM • GDG MAD",
        completionDate: "May 14, 2025",
        status: "Verified",
        credentialId: "Cert No: LUEDSAMAY12582",
        verifyUrl: "https://verify.letsupgrade.in/",
        image: "/images/cert-letsupgrade-dsa.png",
        accent: "purple",
      },
    ] satisfies CertificationItem[],
  },

  profiles: {
    heading: "Find Me Online",
    subtitle:
      "Connect with me on GitHub and LinkedIn to inspect SQL queries, Python notebooks, and BI case studies.",
    items: [
      {
        name: "GitHub",
        handle: "github.com/AdityaBhoi",
        description:
          "SQL queries, Python EDA notebooks, data cleaning workflows, and Power BI project repositories.",
        url: "https://github.com/AdityaBhoi",
        iconKey: "github",
        accent: "cyan",
        isConfigured: true,
      },
      {
        name: "LinkedIn",
        handle: "linkedin.com/in/adityabhoi",
        description:
          "B.Tech CSE (AI) at Parul University, Forage job simulations, certifications, and Data Analyst updates.",
        url: "https://www.linkedin.com/in/adityabhoi",
        iconKey: "linkedin",
        accent: "purple",
        isConfigured: true,
      },
      {
        name: "Email",
        handle: "adibhoi0316@gmail.com",
        description: "Direct contact via email.",
        url: "mailto:adibhoi0316@gmail.com",
        iconKey: "email",
        accent: "cyan",
        isConfigured: true,
      },
      {
        name: "LeetCode",
        handle: "leetcode.com/u/aditya_bhoi03",
        description: "SQL & problem-solving practice.",
        url: "https://leetcode.com/u/aditya_bhoi03/",
        iconKey: "leetcode",
        accent: "purple",
        isConfigured: true,
      },
      {
        name: "HackerRank",
        handle: "HackerRank Profile",
        description: "SQL (Intermediate) certified.",
        url: "",
        iconKey: "hackerrank",
        accent: "cyan",
        isConfigured: false,
      },
      {
        name: "Kaggle",
        handle: "Kaggle Learn • Python",
        description: "Python notebooks and certificates.",
        url: "",
        iconKey: "kaggle",
        accent: "purple",
        isConfigured: false,
      },
    ] satisfies ProfilePlatform[],
  },

  contact: {
    heading: "Let's Work Together on Your Data",
    subtitle:
      "Open to Data Analyst internships, entry-level opportunities, and collaborative analytics projects. Feel free to reach out for professional opportunities, project discussions, or collaborations.",
  },
};
