/**
 * Central portfolio data, generated from Sahil's resumes (AI Data Analyst + Supply Chain Data Analyst versions)
 * and the READMEs of his public GitHub repositories (github.com/sahilwalawalkar).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume or in a repository.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sahil Ganesh Walawalkar',
  displayName: 'Sahil Walawalkar',
  firstName: 'SAHIL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A WALAWALKAR ORIGINAL',
  role: 'Supply Chain Data Analyst',
  tagline: ['Supply Chain Data Analyst', 'BI & Automation', 'Generative AI'],
  intro:
    'A Business & Data Analyst with 4+ years in supply chain, inventory and operational analytics, currently at Target. I turn messy operational data into SQL views, Power BI dashboards and automated reporting, and I build AI tools like RAG assistants on the side.',
  location: 'United States',
  email: 'sahilgwalawalkar@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sahilwalawalkar/',
    github: 'https://github.com/sahilwalawalkar',
  },
  resumePdf: `${import.meta.env.BASE_URL}assets/Sahil_Walawalkar_Resume.pdf`,
resumeFileName: 'Sahil_Walawalkar_Resume.pdf',
portrait: {
  src: `${import.meta.env.BASE_URL}assets/portrait-720.webp`,
  srcSet: `${import.meta.env.BASE_URL}assets/portrait-420.webp 420w, ${import.meta.env.BASE_URL}assets/portrait-720.webp 720w, ${import.meta.env.BASE_URL}assets/portrait-1100.webp 1100w`,
    alt: 'Portrait of Sahil Walawalkar',
  },
  interests: ['Intelligent Automation', 'Digital Transformation', 'AI-Powered Business Innovation'],
};

export const education = [
  {
    school: 'University of Massachusetts Dartmouth',
    place: 'MA, USA',
    degree: 'MS in Data Science',
    period: 'January 2024 – December 2025',
    score: 'GPA 3.84',
  },
  {
    school: 'University of Mumbai',
    place: 'Mumbai, India',
    degree: 'B.E. in Computer Science',
    period: 'June 2018 – August 2021',
    score: 'CGPA 7.64',
  },
];

export const experience = [
  {
    company: 'Target',
    role: 'Supply Chain Data Analyst',
    place: 'Remote, USA',
    period: 'Oct 2025 – Present',
    points: [
      'Analyze store and distribution-center inventory against sales, forecasts, replenishment and sell-through to find availability gaps and stockout risks.',
      'Built Power BI dashboards (DAX, DirectQuery, on-premises gateway) and SQL Server views for inventory, replenishment and DC KPIs.',
      'Helped drive an estimated $80K–$100K in annualized loss avoidance by surfacing forecast discrepancies and stockout exposure.',
      'Automated daily and weekly reporting with Python, SQLAlchemy, SQL Server and Windows Task Scheduler, cutting manual reporting effort by ~25%.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'Data Analyst',
    place: 'India',
    period: 'Jan 2021 – Dec 2023',
    points: [
      'Analyzed order fulfillment, shipment and delivery performance for a retail client to find bottlenecks and service-level exceptions.',
      'Built SQL ETL workflows integrating order, shipment, inventory and customer data into standardized reporting structures.',
      'Validated Power BI outputs against SQL sources and ran root-cause analysis on shipment delays and fulfillment exceptions.',
      'Automated extract, validate, reconcile and reporting workflows with SQL, Python and Pandas, cutting manual data prep by ~30%.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'bars' | 'radar' | 'lens';
};

export const projects: Project[] = [
  {
    id: 'supplypulse',
    title: 'SupplyPulse',
    year: '2026',
    genre: 'Supply Chain • Forecasting • Inventory',
    logline: 'End-to-end supply chain analytics: demand forecasting, stockout prediction and replenishment planning across five warehouses.',
    stack: ['Python', 'SQL', 'PostgreSQL', 'Pandas', 'Power BI'],
    build: [
      'Built an end-to-end supply chain analytics solution processing 91,250 records across 50 SKUs, 5 warehouses and 10 suppliers, integrating inventory, demand, replenishment and supplier data.',
      'Evaluated forecast accuracy in Python and Pandas, reaching 11.87% WAPE, and analyzed Days of Supply and stockout exposure.',
      'Designed a 30-day inventory risk and replenishment model that flags stockouts, excess inventory and SKU-level replenishment priorities.',
      'Analyzed $33.43M in simulated revenue and $11.09M in gross profit to assess inventory efficiency, warehouse performance and profitability.',
    ],
    features: [
      'Demand forecasting with WAPE evaluation',
      'Days of Supply & stockout exposure',
      '30-day inventory risk model',
      'SKU-level replenishment priorities',
      'Supplier performance analysis',
    ],
    metrics: [
      { value: '91,250', label: 'records processed' },
      { value: '11.87%', label: 'forecast WAPE' },
      { value: '50 × 5', label: 'SKUs × warehouses' },
      { value: '$33.43M', label: 'simulated revenue analyzed' },
    ],
    // Add `github: 'https://github.com/sahilwalawalkar/<repo>',` once the repo link is confirmed.
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'bars',
  },
  {
    id: 'student-support-ai',
    title: 'Student Support AI',
    year: '2026',
    genre: 'Generative AI • RAG • LLM',
    logline: 'A RAG knowledge assistant that answers student questions from official documents, with document- and page-level citations.',
    stack: ['Python', 'OpenAI', 'ChromaDB', 'Sentence Transformers', 'Streamlit'],
    build: [
      'Built a Retrieval-Augmented Generation pipeline: PDF ingestion, text cleaning, sentence-aware chunking with overlap, and all-MiniLM-L6-v2 embeddings stored in a persistent ChromaDB vector database.',
      'Added category-aware retrieval that detects the topic of a question (financial aid, academic policy, career, international students, accessibility, general support) before searching, so authoritative sources rank first.',
      'Grounded OpenAI answers in retrieved context with source and page citations, and a fallback when the knowledge base lacks enough information.',
    ],
    features: [
      'Multi-document PDF ingestion',
      'Category-aware semantic retrieval',
      'Grounded answers with page-level citations',
      'Fallback when information is missing',
      'Streamlit chat with source viewer',
    ],
    metrics: [
      { value: '6', label: 'knowledge categories' },
      { value: 'RAG', label: 'retrieval-augmented generation' },
      { value: 'Page-level', label: 'citations on every answer' },
    ],
    github: 'https://github.com/sahilwalawalkar/StudentsupportAI',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'ecommerce-data-platform',
    title: 'E-Commerce Data Platform',
    year: '2026',
    genre: 'Data Engineering • BI • ETL',
    logline: 'Olist marketplace data turned into a PostgreSQL star-schema warehouse and a four-page Power BI dashboard.',
    stack: ['Python', 'SQL', 'PostgreSQL', 'ETL', 'Power BI'],
    build: [
      'Built reproducible Python ETL pipelines that extract, clean, transform and load order, payment, product, seller and delivery data into a PostgreSQL warehouse.',
      'Designed a star-schema model (customer, product, seller, date and order-item tables) for analysis of GMV, order volume, seller performance, delivery and reviews.',
      'Created a source-controlled Power BI project (.pbip) with four pages: Executive Overview, Products & Sellers, Customers & Payments, and Delivery & Experience.',
    ],
    features: [
      'Automated Python ETL',
      'PostgreSQL star-schema warehouse',
      'Reusable business SQL queries',
      'Defined metrics: GMV, AOV, on-time delivery, review coverage',
      'Four-page interactive Power BI dashboard',
    ],
    metrics: [
      { value: '4', label: 'Power BI dashboard pages' },
      { value: 'Star', label: 'schema warehouse' },
      { value: '2016–18', label: 'Olist orders analyzed' },
    ],
    github: 'https://github.com/sahilwalawalkar/EcommerceDataPlatforms',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'tokyo-olympics',
    title: 'Olympics Data Pipeline',
    year: 'Final project',
    genre: 'Cloud Data Engineering • Azure • PySpark',
    logline: 'An end-to-end Azure pipeline that ingests, lands, transforms and analyzes the Tokyo 2020 Olympics dataset.',
    stack: ['Azure Data Factory', 'ADLS Gen2', 'Databricks', 'PySpark', 'Synapse Analytics'],
    build: [
      'Built a cloud pipeline: Azure Data Factory ingests the CSVs from an HTTP source into a raw zone in Azure Data Lake Storage Gen2.',
      'Transformed athletes, coaches, entries-by-gender, medals and teams data with PySpark in Azure Databricks, writing outputs back to a transformed zone.',
      'Queried the results in Azure Synapse Analytics and visualized participation, discipline popularity, coach distribution and medal performance.',
    ],
    features: [
      'HTTP → ADF → ADLS Gen2 ingestion',
      'Raw and transformed data-lake zones',
      'PySpark transformations in Databricks',
      'Synapse SQL analysis',
      'Secrets via Databricks secret scope',
    ],
    metrics: [
      { value: '5', label: 'source datasets' },
      { value: '5', label: 'Azure services in the pipeline' },
    ],
    github: 'https://github.com/sahilwalawalkar/tokyo-olympics-big-data-analytics',
    palette: { from: '#02101c', via: '#0b3a66', to: '#05080d', accent: '#5aa9ff' },
    motif: 'flow',
  },
  {
    id: 'procurement-spend',
    title: 'Procurement & Supplier Spend Analytics',
    year: '2026',
    genre: 'Procurement • BI • Spend Analysis',
    logline: 'Supplier spend, purchase orders and invoices analyzed for spend patterns, supplier concentration and procurement exceptions.',
    stack: ['SQL', 'Python', 'Power BI', 'DAX', 'Power Query'],
    build: [
      'Analyzed supplier, purchase-order, invoice and procurement transactions with SQL and Python to find spend patterns, supplier concentration, purchasing trends and exceptions.',
      'Evaluated supplier- and category-level spend to identify purchasing variations and supplier dependencies.',
      'Built interactive Power BI dashboards with DAX and Power Query tracking supplier spend, categories, purchase orders, performance and procurement KPIs.',
    ],
    features: [
      'Supplier concentration analysis',
      'Category-level spend breakdown',
      'Purchase-order & invoice review',
      'Procurement exception tracking',
      'Procurement KPI dashboards',
    ],
    metrics: [
      { value: 'PO → Invoice', label: 'end-to-end spend view' },
      { value: 'DAX', label: 'KPI modeling in Power BI' },
    ],
    // Add `github: 'https://github.com/sahilwalawalkar/<repo>',` once the repo link is confirmed.
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
  {
    id: 'retail-sales-forecasting',
    title: 'Parallel Retail Sales Forecasting',
    year: 'Academic',
    genre: 'Retail • Forecasting • Parallel Computing',
    logline: 'Online retail transactions used for sales forecasting and an honest test of whether parallel computing speeds up model training.',
    stack: ['Python', 'Pandas', 'scikit-learn', 'Joblib'],
    build: [
      'Cleaned and analyzed 525,000+ Online Retail II transactions from a UK online retailer and built monthly sales forecasting with a Random Forest regressor.',
      'Compared Decision Tree, Perceptron and Logistic Regression classifiers; the Decision Tree reached about 94% test accuracy.',
      'Benchmarked serial vs. parallel (Joblib) training and prediction, measuring runtime, speedup and efficiency. Speedups stayed near 1×, showing these models gained little from parallelism at this scale.',
    ],
    features: ['Retail transaction analysis', 'Monthly sales forecasting', 'Three-model comparison', 'Serial vs. parallel benchmarks', 'Speedup & efficiency analysis'],
    metrics: [
      { value: '525K+', label: 'transactions analyzed' },
      { value: '~94%', label: 'test accuracy (Decision Tree)' },
      { value: '~1×', label: 'measured parallel speedup' },
    ],
    github: 'https://github.com/sahilwalawalkar/parallel-retail-sales-forecasting',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffd166' },
    motif: 'bars',
  },
  {
    id: 'pdf-qa',
    title: 'Intelligent PDF Search & Q&A',
    year: '2025',
    genre: 'Generative AI • RAG • OCR',
    logline: 'Ask questions of digital or scanned PDFs: semantic search, grounded answers and audience-aware summaries.',
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'Tesseract OCR', 'OpenAI'],
    build: [
      'Built hybrid PDF extraction that reads digital PDFs directly and runs OCR (pytesseract) on scanned ones.',
      'Indexed transformer sentence embeddings in FAISS for semantic search, and answered questions with retrieval-augmented generation.',
      'Added out-of-scope detection with a similarity threshold, so unrelated questions get "not in the provided text" instead of a made-up answer, plus student, technical and non-technical summaries.',
    ],
    features: ['Digital + OCR text extraction', 'FAISS semantic search', 'RAG question answering', 'Out-of-scope detection', 'Audience-aware summaries'],
    metrics: [
      { value: '3', label: 'summary audiences' },
      { value: 'FAISS', label: 'vector index' },
    ],
    github: 'https://github.com/sahilwalawalkar/Intelligent-PDF-Search-and-Q-A-System',
    palette: { from: '#160418', via: '#5a1260', to: '#08060c', accent: '#f07cff' },
    motif: 'shield',
  },
  {
    id: 'scoutvision-ai',
    title: 'ScoutVision AI',
    year: '2026',
    genre: 'Sports Analytics • ML • Streamlit',
    logline: 'Football recruitment intelligence: find, compare and shortlist Premier League players with position-relative data.',
    stack: ['Python', 'Streamlit', 'scikit-learn', 'Pandas', 'Plotly'],
    build: [
      'Turned a 2023/24 Premier League dataset into a scouting workflow covering 339 players across 20 clubs, with 132 raw, derived, percentile and role-scoring fields.',
      'Converted per-90 metrics to percentiles within each position group and built tactical role scores, so players are compared against their own position rather than one generic ranking.',
      'Used cosine-similarity modeling to find stylistically similar alternatives to a reference player, inside a Streamlit app with a player finder, head-to-head radars and an exportable shortlist.',
    ],
    features: [
      'Command center & role leaderboards',
      'Player finder with dossiers',
      'Head-to-head radar comparison',
      'Similarity-based recruitment lab',
      'CSV-exportable shortlist',
    ],
    metrics: [
      { value: '339', label: 'players profiled' },
      { value: '20', label: 'Premier League clubs' },
      { value: '132', label: 'scouting fields' },
      { value: '5', label: 'interactive workspaces' },
    ],
    github: 'https://github.com/sahilwalawalkar/FootballScoutingAI',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'radar',
  },
  {
    id: 'fraud-detection',
    title: 'Credit Card Fraud Detection',
    year: '2024',
    genre: 'Machine Learning • Imbalanced Data',
    logline: 'Catching the 0.17%: logistic regression with eight resampling strategies on a heavily imbalanced fraud dataset.',
    stack: ['Python', 'scikit-learn', 'imbalanced-learn', 'Pandas'],
    build: [
      'Modeled fraud on 284,807 card transactions, of which only 492 (about 0.17%) are fraudulent, with logistic regression as an interpretable baseline.',
      'Compared no resampling, random under- and oversampling, SMOTE, Borderline-SMOTE 1 and 2, SVM-SMOTE and ADASYN, judged on precision, recall, F1 and ROC-AUC rather than accuracy.',
      'Resampling lifted ROC-AUC from 0.81 at baseline to about 0.99 with SVM-SMOTE. Built with Soham Mahajan for CIS 550: Advanced Machine Learning.',
    ],
    features: ['8 class-balancing strategies', 'Precision / recall / F1 / ROC-AUC', 'Confusion-matrix review', 'Report and presentation'],
    metrics: [
      { value: '284,807', label: 'transactions' },
      { value: '0.17%', label: 'fraud rate' },
      { value: '0.81 → 0.99', label: 'ROC-AUC, baseline → SVM-SMOTE' },
    ],
    github: 'https://github.com/sahilwalawalkar/Classification-of-Imbalance-Dataset',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#7cf5c4' },
    motif: 'lens',
  },
  {
    id: 'skin-cancer-detection',
    title: 'Skin Lesion Classification',
    year: 'Final project',
    genre: 'Machine Learning • Computer Vision',
    logline: 'Benign vs. malignant lesion classification with PCA and classical ML models, as an educational data-mining project.',
    stack: ['Python', 'scikit-learn', 'PCA', 'R'],
    build: [
      'Classified 600 balanced 224×224 lesion images by flattening pixels, normalizing, and reducing to 50 PCA components fit on the training set.',
      'Compared Logistic Regression, Random Forest, RBF-kernel SVM and a tuned Random Forest using accuracy, confusion matrices, ROC-AUC and five-fold cross-validation.',
      'Random Forest reached 82.5% test accuracy (ROC-AUC 0.891). Built as an educational project, not a diagnostic tool.',
    ],
    features: ['PCA dimensionality reduction', 'Four-model comparison', 'ROC-AUC & cross-validation', 'Python and R experiments'],
    metrics: [
      { value: '82.5%', label: 'test accuracy (Random Forest)' },
      { value: '0.891', label: 'ROC-AUC' },
      { value: '600', label: 'images' },
    ],
    github: 'https://github.com/sahilwalawalkar/skin-cancer-detection',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff7a59' },
    motif: 'lens',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'leadership-medal',
    title: 'Distinguished Leadership Medal',
    org: 'UMass Dartmouth · Student Affairs',
    detail: 'Awarded in 2025 for outstanding leadership and campus service.',
    laurel: 'Student Affairs 2025',
  },
  {
    id: 'loss-avoidance',
    title: '$80K–$100K Loss Avoided',
    org: 'Target · Supply Chain',
    detail: 'Estimated annualized loss avoidance from catching forecast discrepancies and stockout exposure.',
    laurel: 'Business Impact',
  },
  {
    id: 'senator',
    title: 'Senator, College of Engineering',
    org: 'Graduate Student Senate',
    detail: 'Student governance, budget-related decisions and campus events.',
    laurel: 'Student Government',
  },
  {
    id: 'genai-explorers',
    title: 'Social Chair',
    org: 'GenAI Explorers',
    detail: 'Led student engagement and generative AI community events.',
    laurel: 'AI Community',
  },
  {
    id: 'automation',
    title: '25–30% Less Manual Work',
    org: 'Target · TCS',
    detail: 'Reporting and data-prep automation cut manual effort by ~25% at Target and ~30% at TCS.',
    laurel: 'Automation',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Microsoft', name: 'Power BI Data Analyst Associate (PL-300)' },
  { issuer: 'AWS', name: 'AWS Certified Data Engineer – Associate' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'querying',
    title: 'Programming & Querying',
    subtitle: 'SQL and Python every day',
    skills: [
      { name: 'SQL', mono: 'Sq', note: 'Primary' },
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'SQL Server', mono: 'Ss' },
      { name: 'Oracle SQL', mono: 'Or' },
    ],
  },
  {
    id: 'bi',
    title: 'Business Intelligence',
    subtitle: 'Dashboards people act on',
    skills: [
      { name: 'Power BI', mono: 'Bi', note: 'PL-300' },
      { name: 'DAX', mono: 'Dx' },
      { name: 'Power Query', mono: 'Pq' },
      { name: 'Advanced Excel', mono: 'Xl' },
      { name: 'KPI Dashboards', mono: 'Kp' },
    ],
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Analytics',
    subtitle: 'Inventory to delivery',
    skills: [
      { name: 'Inventory Planning', mono: 'In' },
      { name: 'Demand Analysis', mono: 'Dm' },
      { name: 'Replenishment Analysis', mono: 'Rp' },
      { name: 'Order Fulfillment', mono: 'Of' },
      { name: 'Logistics Analytics', mono: 'Lg' },
      { name: 'Procurement & Spend', mono: 'Pr' },
      { name: 'Supplier Performance', mono: 'Sp' },
    ],
  },
  {
    id: 'data-eng',
    title: 'Data Engineering & Automation',
    subtitle: 'Pipelines that run themselves',
    skills: [
      { name: 'ETL / ELT', mono: 'Et' },
      { name: 'Data Modeling', mono: 'Dm' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Snowflake', mono: 'Sf' },
      { name: 'AWS', mono: 'Aw' },
      { name: 'Azure · Databricks', mono: 'Az' },
      { name: 'PySpark', mono: 'Ps' },
      { name: 'Excel VBA', mono: 'Vb' },
      { name: 'Task Scheduler', mono: 'Ts' },
    ],
  },
  {
    id: 'ai',
    title: 'Generative AI',
    subtitle: 'Applied, grounded, cited',
    skills: [
      { name: 'RAG', mono: 'Rg' },
      { name: 'Prompt Engineering', mono: 'Pe' },
      { name: 'Agentic AI', mono: 'Ag' },
      { name: 'ChromaDB · FAISS', mono: 'Ch' },
      { name: 'ChatGPT · Claude · Gemini', mono: 'Ai' },
    ],
  },
  {
    id: 'analysis',
    title: 'Data Analysis',
    subtitle: 'Finding what went wrong, and why',
    skills: [
      { name: 'Root Cause Analysis', mono: 'Rc' },
      { name: 'Exception Analysis', mono: 'Ex' },
      { name: 'Data Reconciliation', mono: 'Rn' },
      { name: 'Data Validation', mono: 'Dv' },
      { name: 'Forecast Evaluation', mono: 'Fc' },
      { name: 'Machine Learning', mono: 'Ml' },
    ],
  },
  {
    id: 'delivery',
    title: 'Business & Delivery',
    subtitle: 'Working with the people behind the data',
    skills: [
      { name: 'Requirements Gathering', mono: 'Rq' },
      { name: 'Stakeholder Management', mono: 'Sm' },
      { name: 'UAT', mono: 'Ua' },
      { name: 'Agile', mono: 'Ag' },
      { name: 'Jira · Confluence', mono: 'Jr' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the experience, projects or certifications.
 */
export const skillEvidence: Record<string, string[]> = {
  SQL: ['Target', 'TCS', 'SupplyPulse', 'E-Commerce Data Platform', 'Procurement Analytics'],
  Python: ['Target', 'TCS', 'SupplyPulse', 'Student Support AI', 'ScoutVision AI'],
  Pandas: ['TCS', 'SupplyPulse', 'ScoutVision AI'],
  'SQL Server': ['Target — views & stored procedures'],
  'Power BI': ['Microsoft PL-300', 'Target', 'TCS', 'E-Commerce Data Platform', 'SupplyPulse'],
  DAX: ['Target', 'Procurement Analytics'],
  'Power Query': ['Procurement Analytics'],
  'Advanced Excel': ['Target', 'TCS'],
  'Inventory Planning': ['Target', 'SupplyPulse'],
  'Demand Analysis': ['Target', 'SupplyPulse'],
  'Replenishment Analysis': ['Target', 'SupplyPulse'],
  'Order Fulfillment': ['TCS'],
  'Logistics Analytics': ['TCS'],
  'Procurement & Spend': ['Procurement Analytics'],
  'Supplier Performance': ['SupplyPulse', 'Procurement Analytics'],
  'ETL / ELT': ['TCS', 'E-Commerce Data Platform', 'Olympics Data Pipeline', 'AWS Data Engineer'],
  'Data Modeling': ['E-Commerce Data Platform — star schema'],
  PostgreSQL: ['E-Commerce Data Platform', 'SupplyPulse'],
  AWS: ['AWS Certified Data Engineer – Associate'],
  'Excel VBA': ['Target — reporting automation'],
  'Task Scheduler': ['Target — daily & weekly reports'],
  RAG: ['Student Support AI', 'Intelligent PDF Search & Q&A'],
  'ChromaDB · FAISS': ['Student Support AI', 'Intelligent PDF Search & Q&A'],
  'Azure · Databricks': ['Olympics Data Pipeline'],
  PySpark: ['Olympics Data Pipeline'],
  'Root Cause Analysis': ['Target', 'TCS'],
  'Exception Analysis': ['Target', 'TCS'],
  'Data Reconciliation': ['Target', 'TCS'],
  'Data Validation': ['Target', 'TCS'],
  'Forecast Evaluation': ['SupplyPulse — 11.87% WAPE', 'Retail Sales Forecasting'],
  'Machine Learning': ['Credit Card Fraud Detection', 'ScoutVision AI', 'Retail Sales Forecasting', 'Skin Lesion Classification'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2018 – 2021',
    synopsis: 'B.E. in Computer Science at the University of Mumbai.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description: 'Bachelor of Engineering in Computer Science, University of Mumbai, with a CGPA of 7.64.',
        tags: ['B.E.', 'Computer Science'],
        runtime: 'Jun 2018 – Aug 2021',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'The Consultant',
    period: '2021 – 2023',
    synopsis: 'Data Analyst at Tata Consultancy Services, supporting supply chain, logistics and fulfillment for a retail client.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Following the Order',
        description: 'Order fulfillment and delivery analytics: tracing stuck orders, regional delays and carrier exceptions to their root cause.',
        tags: ['SQL', 'Power BI', 'Logistics'],
        runtime: 'TCS',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'The Integrator',
        description: 'SQL ETL workflows that brought order, shipment, inventory and customer data from multiple systems into one reporting layer.',
        tags: ['ETL', 'Python', 'Pandas'],
        runtime: 'TCS',
        palette: violet,
      },
      {
        code: 'S02 E03',
        title: 'The Automator',
        description: 'Weekly extract, validate, reconcile and report workflows automated, cutting manual data preparation by about 30%.',
        tags: ['Automation', '−30% manual work'],
        runtime: 'Jan 2021 – Dec 2023',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'The Data Scientist',
    period: '2024 – 2025',
    synopsis: 'MS in Data Science at UMass Dartmouth, with student leadership and an AI community on the side.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Back to School',
        description: 'MS in Data Science at the University of Massachusetts Dartmouth, finishing with a 3.84 GPA.',
        tags: ['MS Data Science', 'GPA 3.84'],
        runtime: 'Jan 2024 – Dec 2025',
        palette: violet,
      },
      {
        code: 'S03 E02',
        title: 'The Senator',
        description: 'Senator for the College of Engineering in the Graduate Student Senate, and Social Chair of GenAI Explorers.',
        tags: ['Student Senate', 'GenAI Explorers'],
        runtime: 'Campus',
        palette: crimson,
      },
      {
        code: 'S03 E03',
        title: 'The Medal',
        description: 'Student Affairs Distinguished Leadership Medal for outstanding leadership and campus service.',
        tags: ['Leadership', '2025'],
        runtime: '2025',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Inside the Supply Chain',
    period: '2025 – Present',
    synopsis: "Supply Chain Data Analyst at Target, across retail stores and distribution centers.",
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Frozen Food Case',
        description: 'Regional frozen-food demand ran ahead of forecast. Comparing sales, forecasts and inventory supported the planners’ call to increase replenishment.',
        tags: ['Demand', 'Replenishment'],
        runtime: 'Target',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'Loss Avoided',
        description: 'Forecast discrepancies and stockout exposure caught early, for an estimated $80K–$100K in annualized loss avoidance.',
        tags: ['$80K–$100K', 'Inventory'],
        runtime: 'Target',
        palette: jade,
      },
      {
        code: 'S04 E03',
        title: 'The Exception Hunter',
        description: 'Inventory mismatches, duplicate transactions and receiving discrepancies traced and fixed; daily and weekly reports automated (−25% manual effort).',
        tags: ['SQL Server', 'Python', 'Automation'],
        runtime: 'Oct 2025 – Present',
        palette: crimson,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Bringing generative AI into everyday business analytics.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The AI Builder',
        description: 'RAG assistants with grounded, cited answers, and a growing interest in intelligent automation and AI-powered business innovation.',
        tags: ['RAG', 'Agentic AI', 'Automation'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'Target', detail: 'Supply Chain Data Analyst', palette: crimson },
  { label: 'Biggest impact', title: '$80K–$100K', detail: 'Estimated annualized loss avoidance', palette: jade },
  { label: 'Experience', title: '4+ Years', detail: 'Target • Tata Consultancy Services', palette: ocean },
  { label: 'The AI Original', title: 'Student Support AI', detail: 'RAG with page-level citations', palette: violet },
  { label: 'Sports intelligence', title: 'ScoutVision AI', detail: '339 players • similarity modeling • recruitment dashboards', palette: violet },
  { label: 'Forecast accuracy', title: '11.87% WAPE', detail: 'SupplyPulse', palette: amber },
  { label: 'BI credential', title: 'PL-300', detail: 'Microsoft Power BI Data Analyst', palette: amber },
  { label: 'Cloud credential', title: 'AWS Data Engineer', detail: 'Associate', palette: ocean },
  { label: 'Automation', title: '−30% manual work', detail: 'ETL & reporting automation at TCS', palette: jade },
  { label: 'Leadership', title: 'Distinguished Medal', detail: 'UMass Dartmouth, 2025', palette: crimson },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Now',
    title: 'Supply Chain Data Analyst',
    lines: ['Target · Remote, USA', 'October 2025 – Present'],
    chips: ['Inventory', 'Replenishment', 'DC KPIs'],
  },
  {
    kicker: 'Stack',
    title: 'SQL + Python + Power BI',
    lines: ['Pandas, SQL Server, PostgreSQL, Snowflake', 'DAX, Power Query, Advanced Excel, VBA'],
    chips: ['SQL', 'Python', 'Power BI', 'ETL', 'AWS'],
  },
  {
    kicker: 'Impact',
    title: 'Numbers that moved',
    lines: ['$80K–$100K estimated annualized loss avoidance', '~25% less manual reporting at Target', '~30% less manual data prep at TCS'],
  },
  {
    kicker: 'Projects',
    title: `${projects.length} Originals`,
    lines: ['ScoutVision AI: 339-player recruitment intelligence', 'SupplyPulse: 91,250 records, 11.87% WAPE', 'Student Support AI: RAG with citations', 'Fraud detection: ROC-AUC 0.81 → 0.99'],
  },
  {
    kicker: 'Education',
    title: 'MS in Data Science',
    lines: ['University of Massachusetts Dartmouth', 'GPA 3.84 · Distinguished Leadership Medal'],
  },
  {
    kicker: 'Certified',
    title: `${certifications.length} Certifications`,
    lines: ['Microsoft Power BI Data Analyst (PL-300)', 'AWS Certified Data Engineer – Associate'],
  },
  {
    kicker: 'Next',
    title: 'AI meets operations',
    lines: ['Intelligent automation · Digital transformation · AI-powered business innovation'],
  },
];

export type ProfileId = 'sahil' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sahil',
    name: 'Sahil',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, impact & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Hiring Manager',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Explorer',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Experience & education', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
