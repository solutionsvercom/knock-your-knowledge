/** Authored quizzes from KYK Python for Analytics module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const DC_INTRO = [
  q(
    "t01-v01-q1",
    "What proportion of time do data scientists and analysts typically spend on data cleaning and preparation?",
    ["5% - 10%", "20% - 30%", "60% - 80%", "95% - 100%"],
    2
  ),
  q(
    "t01-v01-q2",
    "Which Pandas function provides a concise summary of column data types, non-null value counts, and memory usage?",
    ["df.describe()", "df.info()", "df.head()", "df.shape"],
    1
  ),
  q(
    "t01-v01-q3",
    "What happens when pd.to_numeric(df['col'], errors='coerce') encounters an unparseable string value?",
    [
      "It raises a ValueError and stops execution.",
      "It converts the unparseable string into 0.",
      "It converts the unparseable string into NaN (missing value).",
      "It ignores the string and keeps the original text.",
    ],
    2
  ),
  q(
    "t01-v01-q4",
    "Which Pandas method removes duplicate rows from a DataFrame?",
    ["df.drop_duplicates()", "df.dropna()", "df.unique()", "df.distinct()"],
    0
  ),
  q(
    "t01-v01-q5",
    "Why is 'Garbage In, Garbage Out' a fundamental principle in data analytics and machine learning?",
    [
      "Machine learning models automatically fix uncleaned data errors.",
      "Flawed or dirty data produces unreliable insights and inaccurate predictive models.",
      "Data cleaning is only required for financial data.",
      "Uncleaned data increases storage costs on hard drives.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Which vector string method in Pandas strips leading and trailing whitespace from string columns?",
    ["df['col'].strip()", "df['col'].str.strip()", "df['col'].clean()", "df['col'].str.trim()"],
    1
  ),
  q(
    "t01-v01-q7",
    "How does df.fillna(df['col'].median()) handle missing values in a numeric column?",
    [
      "It deletes all rows containing missing values.",
      "It replaces missing values with the column's middle (median) value.",
      "It replaces missing values with 0.",
      "It replaces missing values with the most frequent value (mode).",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "What is the main benefit of keeping a raw copy of data before applying cleaning operations?",
    [
      "It speeds up Python script execution.",
      "It allows auditability, comparison of before-and-after states, and undoing accidental data loss.",
      "It automatically creates interactive dashboards.",
      "It reduces memory consumption in Pandas.",
    ],
    1
  ),
];

const DC_CORE = [
  q(
    "t01-v02-q1",
    "What proportion of total project time do data scientists and analysts typically spend on data cleaning and preparation?",
    ["5% - 10%", "20% - 30%", "60% - 80%", "95% - 100%"],
    2
  ),
  q(
    "t01-v02-q2",
    "Which Pandas function converts unparseable string values into NaN (missing values) when given errors='coerce'?",
    ["pd.to_datetime()", "pd.to_numeric()", "df.astype()", "df.replace()"],
    1
  ),
  q(
    "t01-v02-q3",
    "What is the result of applying the default Interquartile Range (IQR) rule to detect outliers?",
    [
      "Outliers are defined as values beyond [Q1 - 1.5 * IQR, Q3 + 1.5 * IQR]",
      "Outliers are defined as values outside 1 standard deviation of the mean",
      "Outliers are automatically replaced with zero",
      "Outliers are deleted from the DataFrame without confirmation",
    ],
    0
  ),
  q(
    "t01-v02-q4",
    "Which Pandas method removes exact or subset-based duplicate records from a DataFrame?",
    ["df.dropna()", "df.drop_duplicates()", "df.unique()", "df.value_counts()"],
    1
  ),
  q(
    "t01-v02-q5",
    "Why is computing the Median preferred over the Mean when imputing missing values in a skewed numeric column with outliers?",
    [
      "The median is faster to compute than the mean in Pandas",
      "The median is robust to extreme outliers, whereas the mean is pulled towards extreme values",
      "The mean converts numeric values into text strings",
      "The median automatically deletes missing rows",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "Which Pandas string accessor method trims leading and trailing whitespace from string columns?",
    ["df['col'].strip()", "df['col'].str.strip()", "df['col'].clean()", "df['col'].trim()"],
    1
  ),
  q(
    "t01-v02-q7",
    "What does the Pandas method df.ffill() do when handling missing values in time-series data?",
    [
      "It fills missing values with the column mean",
      "It propagates the last valid non-null observation forward to next missing entries",
      "It replaces null values with future observations from the next day",
      "It converts missing dates into string text",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "Why is keeping a raw, untouched copy of the dataset considered a non-negotiable data cleaning best practice?",
    [
      "It speeds up Python script execution",
      "It allows auditability, comparison of before-and-after states, and recovery if cleaning logic is revised",
      "It automatically builds executive dashboards in Streamlit",
      "It prevents SQL database deadlocks",
    ],
    1
  ),
];

const DC_HANDS_ON = [
  q(
    "t01-v03-q1",
    "Which Pandas code snippet converts unparseable string entries into NaN (missing values) without throwing an error?",
    [
      "df['col'].astype(float)",
      "pd.to_numeric(df['col'], errors='coerce')",
      "df['col'].dropna()",
      "pd.to_numeric(df['col'], errors='ignore')",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "How can you drop duplicate rows in Pandas while preserving the LAST occurrence of each duplicate user_id?",
    [
      "df.drop_duplicates(subset=['user_id'], keep='first')",
      "df.drop_duplicates(subset=['user_id'], keep='last')",
      "df.duplicated(subset=['user_id'], remove=True)",
      "df.dropna(subset=['user_id'], keep='last')",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "Which vector string operation converts strings to uppercase and removes leading/trailing spaces simultaneously?",
    [
      "df['col'].upper().strip()",
      "df['col'].str.strip().str.upper()",
      "df['col'].to_upper().clean()",
      "pd.strip_upper(df['col'])",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "In IQR outlier detection, what is the lower boundary formula for identifying extreme low outliers?",
    ["Q1 - 1.5 * IQR", "Q3 + 1.5 * IQR", "Mean - 3 * StdDev", "Median - IQR"],
    0
  ),
  q(
    "t01-v03-q5",
    "Which method propagates the last valid non-null value forward to impute missing time-series entries?",
    ["df.bfill()", "df.ffill()", "df.interpolate(method='nearest')", "df.fillna(0)"],
    1
  ),
  q(
    "t01-v03-q6",
    "Which Pandas function allows modular custom data cleaning functions to be chained sequentially?",
    ["df.apply()", "df.map()", "df.pipe()", "df.transform()"],
    2
  ),
];

const DC_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary advantage of structuring Python data cleaning logic using method chaining and df.pipe()?",
    [
      "It automatically deletes source CSV files.",
      "It makes data cleaning pipelines modular, readable, easy to test, and ready for production deployment.",
      "It increases execution memory by 10x.",
      "It converts dataframes into HTML tables.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "What capability does AutoDCWorkflow (LLM-based data cleaning) introduce to modern data engineering?",
    [
      "It replaces relational database engines entirely.",
      "It uses LLM reasoning to auto-generate data cleaning workflows, benchmark candidate steps, and repair complex text errors.",
      "It generates static Matplotlib bar charts.",
      "It encrypts user passwords automatically.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "Why are lightweight automated validation pipelines (<50 lines of Python) critical before feeding data to ML models?",
    [
      "They eliminate the need for cloud databases.",
      "They execute rapid automated sanity checks on incoming data batches to prevent silent failures ('Garbage In, Garbage Out').",
      "They convert all numerical values into uppercase strings.",
      "They delete invalid columns without logging.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "What assertion check ensures primary key uniqueness before completing a data cleaning pipeline in Pandas?",
    [
      "assert df['id'].isna().all()",
      "assert df['id'].is_unique",
      "assert len(df) == 0",
      "assert df.dtypes == 'object'",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "In a recruiter-ready GitHub repository for a data cleaning project, what essential content belongs in the README.md?",
    [
      "Only unformatted code dumps without explanations.",
      "Business problem statement, data quality audit findings, step-by-step cleaning methodology, validation checks, and business impact.",
      "Passwords to internal database servers.",
      "Screenshots of text editor settings.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "Why is maintaining an automated data cleaning audit log necessary in enterprise analytics?",
    [
      "It slows down execution speed.",
      "It guarantees transparency, reproducibility, and auditability for stakeholders and compliance reviews.",
      "It converts numeric metrics into timestamps.",
      "It reduces system RAM consumption to zero.",
    ],
    1
  ),
];

export const PYTHON_FOR_ANALYTICS_MODULE1_QUIZZES = {
  "t01-v01": DC_INTRO,
  "t01-v02": DC_CORE,
  "t01-v03": DC_HANDS_ON,
  "t01-v04": DC_PROJECT,
};

const EA_INTRO = [
  q(
    "t02-v01-q1",
    "Who pioneered the concept of Exploratory Data Analysis (EDA) in the 1970s?",
    ["Thomas Bayes", "John Tukey", "Hadley Wickham", "Guido van Rossum"],
    1
  ),
  q(
    "t02-v01-q2",
    "What is the primary operational difference between Exploratory Data Analysis (EDA) and traditional Hypothesis Testing?",
    [
      "EDA requires complex C++ coding.",
      "EDA uses visual and descriptive methods to explore data before choosing formal models.",
      "Hypothesis testing is only used for text data.",
      "EDA deletes missing data automatically.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "Which measure of central tendency is most robust to extreme outliers in a heavily skewed numerical distribution?",
    ["Mean", "Median", "Standard Deviation", "Variance"],
    1
  ),
  q(
    "t02-v01-q4",
    "What elements constitute John Tukey's Five-Number Summary of numerical data?",
    [
      "Mean, Median, Mode, Variance, Standard Deviation",
      "Minimum, Q1 (25%), Median (50%), Q3 (75%), Maximum",
      "Count, Sum, Mean, Min, Max",
      "Skewness, Kurtosis, Mean, Range, IQR",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Which type of chart is specifically designed to display the frequency distribution of a continuous numerical variable?",
    ["Pie Chart", "Bar Chart", "Histogram", "Heatmap"],
    2
  ),
  q(
    "t02-v01-q6",
    "Which Pandas function returns a comprehensive statistical summary (count, mean, std, min, 25%, 50%, 75%, max) for numeric columns?",
    ["df.info()", "df.head()", "df.describe()", "df.shape"],
    2
  ),
  q(
    "t02-v01-q7",
    "What form of analysis involves examining the relationship between two variables at the same time?",
    ["Univariate Analysis", "Bivariate Analysis", "Multivariate Analysis", "Tri-variate Analysis"],
    1
  ),
  q(
    "t02-v01-q8",
    "Which visual tool is most effective for displaying a 2D matrix of correlation coefficients across multiple numerical features?",
    ["Line Graph", "Heatmap", "Box Plot", "Count Plot"],
    1
  ),
];

const EA_CORE = [
  q(
    "t02-v02-q1",
    "What relationship between central tendency metrics indicates a positively (right) skewed distribution?",
    [
      "Mode > Median > Mean",
      "Mean = Median = Mode",
      "Mean > Median > Mode",
      "Mode > Mean > Median",
    ],
    2
  ),
  q(
    "t02-v02-q2",
    "Which type of Kurtosis describes a distribution with heavy tails and a sharp central peak relative to a normal distribution?",
    ["Mesokurtic", "Leptokurtic", "Platykurtic", "Homoscedastic"],
    1
  ),
  q(
    "t02-v02-q3",
    "In a Shapiro-Wilk test for normality, what conclusion is drawn if the p-value is 0.01 (alpha = 0.05)?",
    [
      "Accept the null hypothesis; data is normally distributed.",
      "Reject the null hypothesis; data is NOT normally distributed.",
      "The sample size is too small for evaluation.",
      "The variance is homoscedastic.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "What pattern in a Q-Q (Quantile-Quantile) plot indicates that a sample dataset is normally distributed?",
    [
      "Points form a perfect circle across the grid.",
      "Points form an S-shaped curve across the grid.",
      "Points fall closely along the 45-degree diagonal reference line.",
      "Points cluster into distinct circular groups.",
    ],
    2
  ),
  q(
    "t02-v02-q5",
    "What visual pattern in a regression residual plot signals Heteroscedasticity?",
    [
      "Residuals randomly scattered with constant spread.",
      "Residuals forming a cone or funnel shape.",
      "Residuals following a U-shaped parabola.",
      "Residuals strictly equal to zero.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "What Variance Inflation Factor (VIF) threshold generally indicates severe multicollinearity requiring variable removal?",
    ["VIF = 5", "VIF = 2", "VIF > 10", "VIF < 0"],
    2
  ),
];

const EA_HANDS_ON = [
  q(
    "t02-v03-q1",
    "Which Pandas method provides a concise summary of DataFrame column dtypes, non-null counts, and total memory usage?",
    ["df.describe()", "df.info()", "df.shape", "df.dtypes"],
    1
  ),
  q(
    "t02-v03-q2",
    "Which statistical plot displays Tukey's Five-Number Summary (Min, Q1, Median, Q3, Max) and highlights outliers beyond 1.5 * IQR?",
    ["Histogram", "Box Plot", "Scatter Plot", "Line Plot"],
    1
  ),
  q(
    "t02-v03-q3",
    "What Seaborn parameter adds exact numerical correlation values inside the grid cells of a correlation heatmap?",
    ["grid=True", "annot=True", "labels=True", "values=True"],
    1
  ),
  q(
    "t02-v03-q4",
    "What is the primary purpose of plotting a KDE (Kernel Density Estimate) overlay on top of a numeric histogram?",
    [
      "To highlight missing values.",
      "To smooth data into a continuous probability density curve.",
      "To count unique categorical labels.",
      "To compute correlation coefficients.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "How is the Interquartile Range (IQR) calculated for outlier filtering?",
    ["IQR = Mean - Median", "IQR = Q3 - Q1", "IQR = Max - Min", "IQR = StdDev / Mean"],
    1
  ),
  q(
    "t02-v03-q6",
    "Which Seaborn function creates a multi-panel matrix of scatter plots and marginal histograms across all numerical pairs?",
    ["sns.heatmap()", "sns.pairplot()", "sns.boxplot()", "sns.jointplot()"],
    1
  ),
  q(
    "t02-v03-q7",
    "What Pandas operation reshapes tabular data into a multi-dimensional summary table grouped by row and column attributes?",
    ["df.dropna()", "df.pivot_table()", "df.sort_values()", "df.value_counts()"],
    1
  ),
  q(
    "t02-v03-q8",
    "Why is the median preferred over the mean when reporting central tendency for a right-skewed distribution with high outliers?",
    [
      "The mean cannot be computed for floats.",
      "The median is robust to extreme values, whereas the mean is pulled towards the long tail.",
      "The median is always larger than the mean.",
      "The median deletes null values automatically.",
    ],
    1
  ),
];

const EA_PROJECT = [
  q(
    "t02-v04-q1",
    "What is the primary deliverable that distinguishes an analyst-grade EDA capstone project from a simple plotting exercise?",
    [
      "A 100-page unformatted CSV file",
      "A 1-page executive insights memo connecting data findings to business recommendations",
      "A screenshot of the Python compiler",
      "A single un-annotated Matplotlib histogram",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "What represents the 5-stage integrated EDA workflow structure outlined in practical Python guides?",
    [
      "Load -> Train Model -> Deploy API -> Delete Database -> Export CSV",
      "Descriptive Analysis -> Variable Type Adjustment -> Missing Data Treatment -> Outlier Identification -> Variable Correlation Analysis",
      "Write Code -> Fix Syntax -> Print Head -> Plot Bar -> Stop",
      "Scrape Web -> Run RegEx -> Build Dashboard -> Format HTML -> Deploy Docker",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "In Python automated EDA profiling, how does DataPrep.EDA achieve faster interactive speeds compared to one-time HTML profilers?",
    [
      "By deleting half of the dataset rows randomly",
      "By leveraging Dask parallel computation graphs to execute fine-grained, task-centric API requests without redundant computations",
      "By converting Python code into static Excel spreadsheets",
      "By disabling all numeric column summaries",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "What statistical pitfall must analysts avoid when interpreting a high positive Pearson correlation coefficient (r = 0.73) between two variables?",
    [
      "Pearson correlation can only be calculated on categorical strings.",
      "Assuming that correlation implies direct causation without considering confounding variables or domain mechanics.",
      "Pearson correlation coefficients cannot exceed 0.5.",
      "High correlation automatically invalidates regression modeling.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "What is the recommended analytical progression when presenting EDA insights to executive stakeholders?",
    [
      "Code -> Functions -> Syntax Errors -> Terminal Logs",
      "Data -> Finding -> Insight -> Business Recommendation",
      "Raw Table -> Plot Bins -> Hex Colors -> Code Comments",
      "Data Cleaning -> Model Fitting -> Hyperparameters -> Web Deployment",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "What component is essential in a recruiter-ready GitHub repository for a Python EDA project?",
    [
      "Raw unformatted text dumps only",
      "A clear README.md covering problem statement, data dictionary, EDA findings, visualizations, and business recommendations",
      "Hardcoded database login credentials",
      "Omission of all code documentation",
    ],
    1
  ),
];

export const PYTHON_FOR_ANALYTICS_MODULE2_QUIZZES = {
  "t02-v01": EA_INTRO,
  "t02-v02": EA_CORE,
  "t02-v03": EA_HANDS_ON,
  "t02-v04": EA_PROJECT,
};

const VIZ_INTRO = [
  q(
    "t03-v01-q1",
    "How did Jim Thomas define Visual Analytics?",
    [
      "The creation of automated database triggers.",
      "The science of analytical reasoning facilitated by interactive visual interfaces.",
      "The practice of writing raw SQL scripts for web hosting.",
      "Converting static tables into Excel macros.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "What is the primary psychological benefit of using data visualization over raw data tables in business reports?",
    [
      "It increases system memory usage.",
      "It reduces cognitive load, allowing stakeholders to spot trends and outliers faster.",
      "It encrypts confidential data fields.",
      "It eliminates the need for data cleaning.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "Which chart type is most appropriate for visualizing continuous trends over time?",
    ["Bar Chart", "Line Chart", "Pie Chart", "Radar Chart"],
    1
  ),
  q(
    "t03-v01-q4",
    "Why must bar chart Y-axes always start at zero (0)?",
    [
      "To make Python execute code faster.",
      "To prevent visual distortion and artificial exaggeration of relative category differences.",
      "Because non-zero axes raise a syntax error in Seaborn.",
      "To convert bar charts into histograms.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "Which color palette type is best suited for visualising categorical data with no natural ordering?",
    ["Sequential Palette", "Diverging Palette", "Qualitative Palette", "Monochromatic Palette"],
    2
  ),
  q(
    "t03-v01-q6",
    "What is Edward Tufte's core advice regarding 'chart junk'?",
    [
      "Add as many 3D effects and shadows as possible.",
      "Strip away non-essential gridlines, decorative background fills, and redundant elements to maximize the data-to-ink ratio.",
      "Fill white space with extra paragraph text.",
      "Always use pie charts for multi-category metrics.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "Which Python visualization library was created by John Hunter in 2002 as a foundational 2D plotting engine built on NumPy?",
    ["Streamlit", "Seaborn", "Matplotlib", "Plotly"],
    2
  ),
  q(
    "t03-v01-q8",
    "How does Seaborn differ from base Matplotlib when plotting dataset DataFrames?",
    [
      "Seaborn requires writing C code.",
      "Seaborn provides a high-level dataset-oriented API that performs statistical aggregation and semantic mapping automatically.",
      "Seaborn only works with uncleaned text files.",
      "Seaborn does not support color customization.",
    ],
    1
  ),
];

const VIZ_CORE = [
  q(
    "t03-v02-q1",
    "What relationship between central tendency measures defines a Positively (Right) Skewed distribution?",
    [
      "Mean < Median < Mode",
      "Mean = Median = Mode",
      "Mean > Median > Mode",
      "Mode > Mean > Median",
    ],
    2
  ),
  q(
    "t03-v02-q2",
    "Which type of Kurtosis describes a probability distribution with heavy, fat tails and a tall, sharp central peak relative to normal?",
    ["Mesokurtic", "Leptokurtic", "Platykurtic", "Homoscedastic"],
    1
  ),
  q(
    "t03-v02-q3",
    "In a Shapiro-Wilk test for normality, what conclusion is drawn if the resulting p-value is 0.01 (alpha = 0.05)?",
    [
      "Accept H0; the distribution is perfectly normal.",
      "Reject H0; the distribution significantly deviates from a normal distribution.",
      "Retain H0; variance is constant across groups.",
      "The test is invalid for sample sizes under 10,000.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "What visual pattern on a Quantile-Quantile (Q-Q) plot confirms that sample data conforms to a theoretical Normal distribution?",
    [
      "Points form a horizontal line along y = 0.",
      "Points form an S-shaped curve.",
      "Points fall tightly along the 45-degree diagonal reference line.",
      "Points split into two distinct vertical clusters.",
    ],
    2
  ),
  q(
    "t03-v02-q5",
    "What visual pattern on a regression residual scatter plot signals Heteroscedasticity (non-constant variance)?",
    [
      "Residuals forming a uniform horizontal band around zero.",
      "Residuals widening into a distinct cone or funnel shape.",
      "Residuals forming a perfect circle at the origin.",
      "Residuals strictly taking positive values.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "What Variance Inflation Factor (VIF) value is widely recognized as indicating severe multicollinearity requiring feature removal?",
    ["VIF = 1", "VIF = 2", "VIF > 10", "VIF < 0"],
    2
  ),
];

const VIZ_HANDS_ON = [
  q(
    "t03-v03-q1",
    "Which Matplotlib function initializes a figure and an array of subplot axes objects simultaneously?",
    ["plt.figure_array()", "fig, ax = plt.subplots(nrows, ncols)", "plt.create_subchart()", "plt.grid_layout()"],
    1
  ),
  q(
    "t03-v03-q2",
    "What Seaborn parameter automatically maps a categorical variable to distinct colors within a plot?",
    ["color_column='col'", "hue='col'", "palette_map='col'", "split='col'"],
    1
  ),
  q(
    "t03-v03-q3",
    "In Plotly Express, which parameter adds an interactive time-series timeline slider that animates observations across years?",
    ["timeline_slider='Year'", "animation_frame='Year'", "dynamic_scroll='Year'", "time_step='Year'"],
    1
  ),
  q(
    "t03-v03-q4",
    "Which Python lightweight web framework allows data analysts to build interactive dashboard apps using pure Python scripts?",
    ["Django Web", "Streamlit", "Celery", "Matplotlib GUI"],
    1
  ),
  q(
    "t03-v03-q5",
    "What core mechanism enables Dash applications to dynamically update charts in response to user dropdown or slider interactions?",
    [
      "Cron scheduled background jobs",
      "Reactive @app.callback decorators linking Input and Output component properties",
      "Static HTML hyperlinks",
      "Hardcoded JSON file rewrites",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "Which Matplotlib method should be called before displaying or saving subplots to automatically prevent overlapping tick labels?",
    ["plt.shrink_margins()", "fig.tight_layout()", "plt.clean_axes()", "ax.remove_padding()"],
    1
  ),
];

const VIZ_PROJECT = [
  q(
    "t03-v04-q1",
    "What core design principle advocated by Edward Tufte emphasizes removing non-essential gridlines, decorative fills, and redundant legends?",
    [
      "The Rainbow Colormap Rule",
      "The Data-to-Ink Ratio (Eliminating Chart Junk)",
      "The 3D Shading Maxim",
      "The Aspect Ratio Inflation Rule",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "Which Python dashboard framework combines a Flask web server backend with reactive @app.callback decorators to build enterprise-scale apps?",
    ["Tkinter", "Dash", "Pygame", "Beautiful Soup"],
    1
  ),
  q(
    "t03-v04-q3",
    "Why must the vertical numerical axis (Y-axis) of a standard bar chart always originate at zero (0)?",
    [
      "Zero baselines are required by the Python interpreter to avoid memory leaks.",
      "Truncating the baseline distorts proportional bar heights, creating misleading perceptions of category differences.",
      "Non-zero axes automatically convert bar plots into line graphs.",
      "To enforce alphabetical ordering among categories.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "What is the recommended structured progression for communicating visual analytics findings to executive business stakeholders?",
    [
      "Code Lines -> Function Calls -> Compiler Logs -> Terminal Outputs",
      "Data -> Finding -> Analytical Insight -> Business Recommendation",
      "Raw Database Schema -> SQL Joins -> Color Hex Codes -> Dashboard Layout",
      "Cleaning Scripts -> Missing Data Imputations -> Chart Junk -> Summary",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "Which chart type is most appropriate for visualizing the correlation between two continuous numerical variables while identifying data clusters?",
    ["Stacked Area Chart", "Scatter Plot", "Pie Chart", "Donut Chart"],
    1
  ),
  q(
    "t03-v04-q6",
    "What essential documentation component should be prominently featured in a GitHub portfolio repository for a capstone visualization project?",
    [
      "A comprehensive README.md explaining the business problem, dataset origin, architecture, key visual insights, and instructions to run the interactive dashboard",
      "An encrypted password file for database access",
      "Only un-commented Python scripts with no text descriptions",
      "Screenshots of terminal command logs without charts",
    ],
    0
  ),
];

export const PYTHON_FOR_ANALYTICS_MODULE3_QUIZZES = {
  "t03-v01": VIZ_INTRO,
  "t03-v02": VIZ_CORE,
  "t03-v03": VIZ_HANDS_ON,
  "t03-v04": VIZ_PROJECT,
};

const RA_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary risk associated with manual spreadsheet reporting ('Excel Hell') in recurring business cycles?",
    [
      "Python scripts refuse to parse valid CSV files.",
      "Silent formula errors, lack of auditability, key-person dependency, and linear increase in manual labor.",
      "Excel files automatically convert into SQL databases.",
      "Dashboards load faster than automated scripts.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "Which Python library is specifically designed to read, edit, format, and add charts to modern Excel (.xlsx) workbooks without requiring Microsoft Excel installed?",
    ["Tkinter", "openpyxl", "NumPy", "BeautifulSoup"],
    1
  ),
  q(
    "t04-v01-q3",
    "Why is establishing a centralized semantic layer or metric store vital in an automated reporting pipeline?",
    [
      "It decreases server RAM to 0 MB.",
      "It establishes governed, single-source-of-truth KPI definitions, eliminating cross-departmental debates over whose numbers are right.",
      "It replaces all relational database tables with flat text files.",
      "It allows unauthenticated users to modify company metrics.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "When is a scheduled point-in-time snapshot report preferred over a continuously updating real-time dashboard?",
    [
      "For live operational monitoring of customer service ticket queues.",
      "For executive board summaries, weekly team reviews, and month-end financial close packs.",
      "For tracking live server uptime.",
      "Real-time dashboards are always preferred for all audiences.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "What operating system utility is commonly used on Windows environments to execute Python reporting scripts unattended on a recurring schedule?",
    ["Windows Task Scheduler", "Windows Defender Firewall", "Disk Cleanup Utility", "Device Manager"],
    0
  ),
  q(
    "t04-v01-q6",
    "Why should parameterized queries (e.g., using placeholders '?') always be used when querying SQL databases from Python?",
    [
      "They automatically convert SQL databases into Microsoft Word docs.",
      "They prevent SQL injection attacks and ensure robust handling of dynamic dates and text inputs.",
      "They eliminate the need for primary keys in database tables.",
      "Parameterized queries make queries run 1,000 times slower.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "What is the primary advantage of generating PDF reports (via ReportLab or FPDF) for external clients and compliance audits?",
    [
      "PDFs allow recipients to edit numbers freely.",
      "PDFs provide an immutable, standardized, professional layout that preserves visual presentation across all devices.",
      "PDFs execute Python code automatically in the browser.",
      "PDFs are faster to query than SQL databases.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "Why must error handling and logging be incorporated into automated reporting scripts before scheduling them?",
    [
      "To ensure scripts fail without notifying anyone.",
      "To capture pipeline failures, trace data schema breaks, and prevent silent failures where stakeholders rely on stale reports.",
      "Because Python scripts cannot run without print() statements.",
      "To encrypt all generated Excel spreadsheets.",
    ],
    1
  ),
];

const RA_CORE = [
  q(
    "t04-v02-q1",
    "What is the primary operational distinction between openpyxl and XlsxWriter in Python reporting?",
    [
      "openpyxl can read and modify existing workbooks; XlsxWriter is a high-speed write-only engine for creating new workbooks.",
      "XlsxWriter only works with CSV files, while openpyxl works with PDFs.",
      "openpyxl requires Microsoft Excel installed on the server machine.",
      "XlsxWriter cannot add charts or conditional formatting to spreadsheets.",
    ],
    0
  ),
  q(
    "t04-v02-q2",
    "Why is establishing a centralized Semantic Layer essential in automated reporting architecture?",
    [
      "It decreases server CPU usage to zero.",
      "It establishes governed single-source metric definitions, preventing conflicting numbers between departments.",
      "It replaces database servers with static flat files.",
      "It converts all numerical numbers into uppercase text strings.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "When is an immutable PDF document preferred over an interactive spreadsheet deliverable?",
    [
      "When recipients need to edit every formula live.",
      "For official board meetings, financial close auditing, and compliance records where layout must remain fixed.",
      "When datasets exceed 100 million raw rows.",
      "When generating live operational streaming metrics.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "What risk arises when automated reporting scripts lack structured logging and error alerting?",
    [
      "The Python interpreter deletes all source files.",
      "Silent failures can occur where upstream extraction breaks and stakeholders continue acting on stale reports.",
      "The Python compiler permanently locks the hard drive.",
      "Microsoft Windows forces an immediate system restart.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "Which operating system utility is commonly used in Linux environments to trigger automated reporting scripts on a timed schedule?",
    ["systemd-analyze", "cron daemon (crontab)", "iptables", "GNU nano"],
    1
  ),
  q(
    "t04-v02-q6",
    "What security practice must be followed when automated Python scripts connect to production data warehouses?",
    [
      "Hardcode credentials in every script file for convenience.",
      "Store credentials in environment variables or a secrets manager, and use parameterized queries.",
      "Commit raw passwords directly to public GitHub repositories.",
      "Disable all database firewall and authentication rules.",
    ],
    1
  ),
];

const RA_HANDS_ON = [
  q(
    "t04-v03-q1",
    "Which openpyxl syntax correctly injects a live Excel summation formula into cell D15?",
    [
      "ws['D15'] = sum(ws['D2:D14'])",
      "ws['D15'] = '=SUM(D2:D14)'",
      "ws.write_formula('D15', formula=SUM)",
      "ws['D15'].calculate('D2:D14')",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "What is the key benefit of enabling 'constant_memory' mode when creating workbooks with XlsxWriter?",
    [
      "It allows reading and updating existing macro-enabled sheets.",
      "It streams row data sequentially to disk, allowing the generation of very large spreadsheets without high RAM usage.",
      "It encrypts the workbook with AES-256 automatically.",
      "It converts the spreadsheet into a PDF file simultaneously.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "Which Python library can open, read, modify, and re-save an existing corporate Excel template without stripping out logos or existing macros?",
    ["XlsxWriter", "openpyxl", "NumPy", "Matplotlib"],
    1
  ),
  q(
    "t04-v03-q4",
    "How can an analyst freeze the top header row of an Excel worksheet in openpyxl so it stays visible while scrolling?",
    ["ws.freeze_panes = 'A2'", "ws.pin_row(1)", "ws.lock_headers = True", "ws.static_view(row=1)"],
    0
  ),
  q(
    "t04-v03-q5",
    "Which built-in Python module is used to connect to a mail server and automatically dispatch generated reports as email attachments?",
    ["urllib.request", "smtplib", "socketserver", "sys.mail"],
    1
  ),
  q(
    "t04-v03-q6",
    "Why is defensive logging with Python's logging module considered essential before putting an automated reporting script into production?",
    [
      "It makes the script run 50% faster.",
      "It records execution timestamps, processed row counts, and exceptions, preventing silent pipeline failures.",
      "It is required to open SQLite databases.",
      "It automatically formats numbers as currencies.",
    ],
    1
  ),
];

const RA_PROJECT = [
  q(
    "t04-v04-q1",
    "What is the primary architectural goal of an end-to-end Python reporting automation pipeline?",
    [
      "To manually copy and paste numbers into spreadsheets faster",
      "To automate ingestion, cleaning, calculation, formatting, and scheduled distribution into a reliable, unattended workflow",
      "To eliminate database servers entirely in favor of flat text files",
      "To convert Python scripts into desktop GUI games",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "When creating a recurring executive spreadsheet report, why is 'openpyxl' often chosen over 'XlsxWriter'?",
    [
      "openpyxl executes Python code 100 times faster",
      "openpyxl can load and modify existing styled templates without destroying logos, formulas, and existing sheets",
      "openpyxl is a write-only library with constant-memory streaming",
      "XlsxWriter cannot add charts or formatting",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "Why are immutable PDF reports (generated via ReportLab or FPDF) preferred over Excel for board packs and compliance audits?",
    [
      "PDFs allow executive board members to edit underlying raw formulas directly",
      "PDFs guarantee visual layout integrity, prevent accidental cell modification, and provide an auditable point-in-time record",
      "PDFs take up zero bytes of storage space",
      "PDFs run SQL queries automatically inside PDF readers",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "What risk arises if an automated reporting script scheduled via cron lacks logging and error alerting?",
    [
      "The server automatically reformats its operating system",
      "Upstream data breaks can fail silently while the script continues emailing stale or empty reports to leadership",
      "Python automatically converts all integers into strings",
      "The database deletes all historical records",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "What Linux cron expression executes an automated reporting script every Monday morning at 6:00 AM?",
    ["6 * * * 1", "0 6 * * 1", "0 6 1 * *", "* * 6 * 1"],
    1
  ),
  q(
    "t04-v04-q6",
    "In a capstone reporting project repository, what is the purpose of the 1-page executive insights memo?",
    [
      "To display raw database schema DDL code lines",
      "To synthesize technical pipeline outputs into concrete business findings, risks, and strategic recommendations for leadership",
      "To list Python compiler error logs",
      "To document virtual environment pip package hashes",
    ],
    1
  ),
];

export const PYTHON_FOR_ANALYTICS_MODULE4_QUIZZES = {
  "t04-v01": RA_INTRO,
  "t04-v02": RA_CORE,
  "t04-v03": RA_HANDS_ON,
  "t04-v04": RA_PROJECT,
};

const BP_INTRO = [
  q(
    "t05-v01-q1",
    "What is the primary purpose of a Project Initiation Document (PID) in business project management?",
    [
      "To write raw Python scripts for automated database migrations",
      "To define the project in sufficient detail, providing the authoritative basis for its management and success assessment",
      "To purchase hardware servers without stakeholder approval",
      "To replace customer service software with a spreadsheet",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "What does the acronym RAID stand for in project governance and risk management?",
    [
      "Requirements, Algorithms, Ingestion, Databases",
      "Risks, Actions, Issues, Documents (or Decisions)",
      "Revenue, Assets, Income, Depreciation",
      "Regression, Analytics, Insights, Dashboards",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "Why is an Agile + CRISP-DM framework preferred over the traditional Waterfall method in data analytics projects?",
    [
      "Waterfall runs 10x faster than modern cloud computing",
      "Analytics projects require iterative flexibility to pivot as findings emerge from noisy and incomplete data, whereas Waterfall rigidly locks requirements upfront",
      "Agile eliminates the need for data cleaning and stakeholder meetings",
      "CRISP-DM is only applicable to hardware engineering",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "What is the conventional pass mark for Benefit-Cost Ratio (BCR) in public-sector project initiation appraisal?",
    ["0.5:1", "1.0:1", "1.5:1", "5.0:1"],
    2
  ),
  q(
    "t05-v01-q5",
    "What are the six core phases of the CRISP-DM process framework in their logical sequence?",
    [
      "Coding, Testing, Debugging, Deploying, Billing, Archiving",
      "Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment",
      "Problem Statement, SQL Extraction, Power BI, Python, Excel, Presentation",
      "Data Ingestion, Scraping, Tokenization, Classification, Linear Regression, Dashboard",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "In Barbara Minto's Pyramid Principle for executive research presentations, how should an analyst structure findings?",
    [
      "Begin with full technical methodology and survey recruitment details, leaving recommendations for the final slide",
      "Lead with the headline answer to the core business question first, followed by 3-5 key insights, then supporting evidence",
      "Show raw code notebooks without written executive summaries",
      "Present all correlation metrics as definitive causation",
    ],
    1
  ),
];

const BP_CORE = [
  q(
    "t05-v02-q1",
    "What are the six core concepts that constitute the Business Analysis Core Concept Model (BACCM)?",
    [
      "Planning, Coding, Testing, Debugging, Deploying, Billing",
      "Change, Need, Solution, Stakeholder, Value, Context",
      "Scope, Time, Cost, Quality, Risk, Procurement",
      "Data, Features, Algorithm, Hyperparameters, Accuracy, Loss",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "In the Triple Constraint (Iron Triangle) of project management, what three variables are fundamentally interdependent?",
    ["Marketing, Sales, Distribution", "Scope, Time, Cost", "Python, SQL, Tableau", "Mean, Median, Mode"],
    1
  ),
  q(
    "t05-v02-q3",
    "What is the primary operational distinction between a Project Initiation Document (PID) and a Business Requirement Document (BRD)?",
    [
      "The PID is written in Python, while the BRD is written in SQL.",
      "The PID authorizes the project with strategic objectives, budget, and governance, while the BRD details specific functional requirements and acceptance criteria.",
      "The BRD is only used for hardware engineering, while the PID is used for web applications.",
      "The PID is created after project completion, while the BRD is created at the start.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "In project appraisal and cost-benefit analysis, what conventional Benefit-Cost Ratio (BCR) pass mark is enforced to justify project funding?",
    ["0.5:1", "1.0:1", "1.5:1", "5.0:1"],
    2
  ),
  q(
    "t05-v02-q5",
    "What does the RAID log track in project governance and risk management?",
    [
      "Revenue, Assets, Income, Debt",
      "Risks, Actions, Issues, Decisions (or Dependencies)",
      "Regressions, Anomalies, Iterations, Datasets",
      "Roles, Access, Integrations, Deployments",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "What project management principle emphasizes adjusting governance, processes, and tools based on environmental context and project complexity?",
    ["Standardization", "Tailoring", "Overfitting", "Isolation"],
    1
  ),
];

const BP_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In a customer value analytics project, what do the letters in RFM stand for?",
    [
      "Revenue, Finance, Margin",
      "Recency, Frequency, Monetary",
      "Retention, Forecasting, Metrics",
      "Regression, Function, Model",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "Why is customer transaction data typically aggregated to the unique Customer ID level before calculating RFM segmentation scores?",
    [
      "To increase the total number of rows in the SQL database",
      "Because each individual transaction must be evaluated as an independent machine learning model",
      "To establish the customer as the analytical unit of observation and summarize lifetime engagement",
      "To delete duplicate column names automatically",
    ],
    2
  ),
  q(
    "t05-v03-q3",
    "Which pure-Python web library allows data teams to convert analysis scripts into interactive executive dashboards with widgets?",
    ["Streamlit", "SQLAlchemy", "Scipy", "BeautifulSoup"],
    0
  ),
  q(
    "t05-v03-q4",
    "What statistical technique is commonly used to divide customers into 5 equal tiered score ranks (1 to 5) for each RFM dimension?",
    [
      "Quintiles / Quantile-based discretization (pd.qcut)",
      "Polynomial feature multiplication",
      "One-hot dummy encoding",
      "Simple random sampling without replacement",
    ],
    0
  ),
  q(
    "t05-v03-q5",
    "What is the primary objective of accompanying an interactive analytics dashboard with a 1-page executive insights memo?",
    [
      "To paste raw Python error tracebacks for the CEO",
      "To synthesize findings into strategic business implications, risks, and actionable operational recommendations",
      "To avoid showing any numerical numbers to leadership",
      "To explain Git version control merge commands",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "What benchmark Benefit-Cost Ratio (BCR) is traditionally used to evaluate whether an analytics initiative's financial return justifies investment?",
    ["BCR >= 0.2:1", "BCR >= 0.8:1", "BCR >= 1.5:1", "BCR >= 10:1"],
    2
  ),
];

const BP_PROJECT = [
  q(
    "t05-v04-q1",
    "What distinguishes the Evaluation stage of CRISP-DM from simple technical validation of statistical metrics?",
    [
      "Technical validation checks code syntax, while Evaluation ensures all Python packages are updated.",
      "Technical validation assesses metric scores (e.g., R-squared, accuracy), whereas Evaluation determines whether the business objectives are met.",
      "Evaluation refers strictly to measuring CPU and memory utilization during inference.",
      "There is no difference; both terms evaluate training loss exclusively.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "According to Barbara Minto's Pyramid Principle, how should findings be structured when presenting an analytics capstone to senior executives?",
    [
      "Begin with the detailed data ETL script, explain data cleaning, show charts, and state the conclusion at the very end.",
      "State the headline answer and strategic recommendation first, followed by supporting insights, and substantiate with data evidence.",
      "Present raw database schemas and SQL queries without interpretation.",
      "Provide an exhaustive technical review of all tested algorithms before discussing any business impact.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "What is the standard benchmark for Benefit-Cost Ratio (BCR) in commercial and public-sector business project appraisal to justify investment?",
    ["BCR >= 0.5:1", "BCR >= 1.0:1", "BCR >= 1.5:1", "BCR >= 10.0:1"],
    2
  ),
  q(
    "t05-v04-q4",
    "Why is an 'optimism bias' contingency factor factored into capstone project budgeting and scheduling?",
    [
      "To ensure that project analysts receive guaranteed bonuses regardless of outcome.",
      "To systematically adjust for the natural tendency of project planners to underestimate operational costs, technical hurdles, and delivery timelines.",
      "Because SQL databases automatically inflate expenses by 44%.",
      "To artificially reduce the perceived ROI of the initiative.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "What core activity takes place regarding the RAID log during formal project closure?",
    [
      "All records are deleted permanently to prevent post-mortem reviews.",
      "Active risks, open issues, and completed decisions are formally audited, closed, or handed over to ongoing operational teams.",
      "The RAID log is published directly to the company website as a marketing brochure.",
      "RAID records are converted into machine learning features.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "What is the primary role of an Executive README.md in a recruiter-ready GitHub portfolio repository for an analytics project?",
    [
      "To store database passwords and administrative API keys.",
      "To provide a clear overview of the business problem, architecture, key visual insights, and instructions to run the interactive dashboard.",
      "To list all Python built-in keywords.",
      "To serve as an automated unit test runner.",
    ],
    1
  ),
];

export const PYTHON_FOR_ANALYTICS_MODULE5_QUIZZES = {
  "t05-v01": BP_INTRO,
  "t05-v02": BP_CORE,
  "t05-v03": BP_HANDS_ON,
  "t05-v04": BP_PROJECT,
};

export const PYTHON_FOR_ANALYTICS_QUIZZES = {
  ...PYTHON_FOR_ANALYTICS_MODULE1_QUIZZES,
  ...PYTHON_FOR_ANALYTICS_MODULE2_QUIZZES,
  ...PYTHON_FOR_ANALYTICS_MODULE3_QUIZZES,
  ...PYTHON_FOR_ANALYTICS_MODULE4_QUIZZES,
  ...PYTHON_FOR_ANALYTICS_MODULE5_QUIZZES,
};
