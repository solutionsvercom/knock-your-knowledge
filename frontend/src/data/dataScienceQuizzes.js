/** Authored quizzes from KYK Data Science module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const DW_INTRO = [
  q(
    "t01-v01-q1",
    "What is the primary definition and goal of Data Wrangling (also known as Data Munging)?",
    [
      "Writing machine learning algorithms directly on uncleaned databases",
      "Transforming and mapping raw, messy data into a clean, structured format ready for analysis",
      "Encrypting sensitive data files prior to cloud backup",
      "Automatically deleting raw source files after execution",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "According to industry estimates cited in your sources, what percentage of a data scientist's time is typically spent on data wrangling?",
    ["10% to 20%", "30% to 40%", "50% to 80%", "90% to 100%"],
    2
  ),
  q(
    "t01-v01-q3",
    "Which of the 6 core wrangling steps involves inspecting raw data to identify structure, missing values, and anomalies?",
    ["Discovering", "Enriching", "Validating", "Publishing"],
    0
  ),
  q(
    "t01-v01-q4",
    "In Python Pandas, which method replaces missing NaN values with a specific default value or computed statistic?",
    ["df.dropna()", "df.fillna()", "df.isna()", "df.replace_null()"],
    1
  ),
  q(
    "t01-v01-q5",
    "What structural property defines a 'tidy' dataset?",
    [
      "Each row represents a variable and each column represents an observation",
      "Each column represents a single variable, each row represents an observation, and each cell holds a single value",
      "All data attributes are combined into a single text cell",
      "Data is stored strictly in binary files",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Which Unix CLI utility functions as a stream editor to perform text substitution using regular expressions?",
    ["grep", "sed", "uniq", "tail"],
    1
  ),
  q(
    "t01-v01-q7",
    "What occurs during the 'Enriching' step of the data wrangling workflow?",
    [
      "Removing rows with invalid values",
      "Augmenting the dataset by merging external data or creating new derived features",
      "Encrypting column headers",
      "Sorting data alphabetically",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "Which Unix command pipeline counts unique occurrences of repeated lines in sorted tabular data?",
    ["grep -c | sed", "sort | uniq -c", "tail -n 10 | cat", "xargs touch"],
    1
  ),
];

const DW_CORE = [
  q(
    "t01-v02-q1",
    "Which Pandas operation transforms wide-format column headers into key-value pairs, converting wide data back into long (tidy) format?",
    ["df.pivot()", "df.melt()", "df.groupby()", "df.join()"],
    1
  ),
  q(
    "t01-v02-q2",
    "Which type of relational join retains all records from the left table while populating non-matching attributes from the right table with NaN/NULL?",
    ["Inner Join", "Left Outer Join", "Right Outer Join", "Full Outer Join"],
    1
  ),
  q(
    "t01-v02-q3",
    "When imputing missing values in a heavily skewed numerical feature containing extreme outliers, which statistic is recommended?",
    ["Mean", "Median", "Variance", "Standard Deviation"],
    1
  ),
  q(
    "t01-v02-q4",
    "What structural requirement must be satisfied for a dataset to be classified as 'Tidy Data'?",
    [
      "All numerical attributes are stored in a single text column",
      "Each variable forms a column, each observation forms a row, and each cell holds a single value",
      "Data must be stored in binary SQL databases",
      "Every column must contain non-null values",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "Which Pandas method handles missing values by filling them with a specific scalar value or computed statistic?",
    ["df.dropna()", "df.fillna()", "df.isna()", "df.replace_null()"],
    1
  ),
  q(
    "t01-v02-q6",
    "In software architecture, what is the primary benefit of applying the Pipeline Pattern to data wrangling?",
    [
      "It eliminates the need for data validation",
      "It decouples complex transformations into modular, reusable, and testable processing steps",
      "It encrypts raw source datasets during execution",
      "It bypasses memory limits on hardware",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "Which Pandas function concatenates data frames vertically along rows or horizontally along columns?",
    ["pd.merge()", "pd.concat()", "df.pivot()", "df.melt()"],
    1
  ),
  q(
    "t01-v02-q8",
    "In missing data analysis, what does 'Listwise Deletion' entail?",
    [
      "Replacing missing values with zero",
      "Removing entire rows/records that contain any missing value",
      "Filling missing values using linear interpolation",
      "Converting string values to categorical codes",
    ],
    1
  ),
];

const DW_HANDS_ON = [
  q(
    "t01-v03-q1",
    "When loading messy real-world sales data into Pandas, product names contain extra spaces like ' Latte '. Which method removes leading and trailing whitespace from string columns?",
    [
      "df['product'].str.strip()",
      "df['product'].trim()",
      "df['product'].clean_spaces()",
      "df['product'].str.slice()",
    ],
    0
  ),
  q(
    "t01-v03-q2",
    "If a raw price column contains string currency symbols (e.g. '$12.50'), which Pandas string operation removes the '$' symbol before converting to float?",
    [
      "df['price'].remove('$')",
      "df['price'].str.replace('$', '', regex=False).astype(float)",
      "df['price'].to_numeric()",
      "df['price'].str.strip_currency()",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "Which Pandas command identifies exact duplicate transaction rows in a DataFrame?",
    ["df.find_duplicates()", "df.duplicated()", "df.is_unique()", "df.has_copies()"],
    1
  ),
  q(
    "t01-v03-q4",
    "What parameter in df.drop_duplicates() ensures that only the first occurrence of a duplicate row is kept?",
    ["keep='first'", "keep='last'", "keep=False", "strategy='first'"],
    0
  ),
  q(
    "t01-v03-q5",
    "Which Pandas function converts string formatted dates (e.g. '2026-10-24') into datetime objects for time-series aggregation?",
    ["pd.parse_date()", "pd.to_datetime()", "df.as_date()", "pd.cast_datetime()"],
    1
  ),
  q(
    "t01-v03-q6",
    "In a cafe sales dataset, which line of code calculates total revenue grouped by product category?",
    [
      "df.groupby('category')['revenue'].sum()",
      "df.summarize('revenue', by='category')",
      "df.aggregate('category', 'sum')",
      "df.pivot_sum('category', 'revenue')",
    ],
    0
  ),
  q(
    "t01-v03-q7",
    "Which Pandas method drops rows where a specific required column (e.g. 'transaction_id') contains NaN values?",
    [
      "df.dropna(subset=['transaction_id'])",
      "df.remove_nulls('transaction_id')",
      "df.fillna(subset=['transaction_id'])",
      "df.query('transaction_id != NaN')",
    ],
    0
  ),
  q(
    "t01-v03-q8",
    "When exporting a cleaned DataFrame to a CSV file for reporting, how do you prevent Pandas from writing the default integer row index into the output file?",
    [
      "df.to_csv('clean.csv', index=False)",
      "df.to_csv('clean.csv', include_index=0)",
      "df.export_csv('clean.csv', no_index=True)",
      "df.to_csv('clean.csv', header=False)",
    ],
    0
  ),
];

const DW_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary operational advantage of method chaining in Pandas data wrangling pipelines?",
    [
      "It executes code 100x faster than standard Python loops",
      "It allows sequential data transformations without creating cluttering temporary variables",
      "It automatically encrypts data frames on disk",
      "It bypasses memory limits for huge datasets",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "How does Data Wrangling fundamentally differ from Data Cleaning?",
    [
      "Data Cleaning reshapes data; Data Wrangling only deletes nulls",
      "Data Cleaning focuses on fixing errors and missing values; Data Wrangling encompasses end-to-end reshaping, merging, and structuring",
      "Data Wrangling is performed exclusively in SQL databases",
      "There is no difference; the terms are 100% synonymous",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "In automated wrangling systems like DataAssist, what role does Machine Learning play?",
    [
      "It replaces human data scientists entirely",
      "It automatically detects anomalies, suggests missing value imputations, and standardizes text attributes",
      "It translates Pandas code directly into HTML web pages",
      "It encrypts SQL database schemas",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "Which Pandas method allows assigning new calculated columns inside a method chain using lambda functions?",
    [".append()", ".assign()", ".update()", ".concat()"],
    1
  ),
  q(
    "t01-v04-q5",
    "Which phase of the capstone wrangling pipeline verifies data types, non-null constraints, and value ranges before export?",
    ["Ingestion", "Validating", "Discovering", "Structuring"],
    1
  ),
];

export const DATA_SCIENCE_MODULE1_QUIZZES = {
  "t01-v01": DW_INTRO,
  "t01-v02": DW_CORE,
  "t01-v03": DW_HANDS_ON,
  "t01-v04": DW_PROJECT,
};

const EDA_INTRO = [
  q(
    "t02-v01-q1",
    "Which statistician in the 1970s originally conceptualized and championed Exploratory Data Analysis (EDA) to encourage data exploration before formal modeling?",
    ["Dennis Ritchie", "John W. Tukey", "Guido van Rossum", "Thomas Bayes"],
    1
  ),
  q(
    "t02-v01-q2",
    "According to industry surveys, approximately what percentage of project time do data scientists typically spend on data exploration, cleaning, and preparation?",
    ["10% to 20%", "30% to 40%", "50% to 80%", "90% to 100%"],
    2
  ),
  q(
    "t02-v01-q3",
    "Which central tendency statistic is recommended when imputing missing values in a numerical feature that exhibits extreme outliers or heavy skewness?",
    ["Mean", "Median", "Mode", "Variance"],
    1
  ),
  q(
    "t02-v01-q4",
    "Which Python Pandas method provides a comprehensive statistical summary (count, mean, std, min, quartiles, max) for numeric columns?",
    ["df.info()", "df.describe()", "df.head()", "df.corr()"],
    1
  ),
  q(
    "t02-v01-q5",
    "In outlier detection using the Interquartile Range (IQR) rule, what is the standard formula for identifying upper bound outliers?",
    ["Q1 - 1.5 * IQR", "Q3 + 1.5 * IQR", "Mean + 3 * StdDev", "Median + IQR"],
    1
  ),
  q(
    "t02-v01-q6",
    "Which exploratory visualization method displays the five-number summary (minimum, Q1, median, Q3, maximum) while highlighting extreme outliers?",
    ["Histogram", "Box Plot", "Line Chart", "Scatter Plot"],
    1
  ),
  q(
    "t02-v01-q7",
    "Which Pandas method calculates pairwise correlation coefficients between all numerical columns in a DataFrame?",
    ["df.cov()", "df.corr()", "df.align()", "df.pivot()"],
    1
  ),
  q(
    "t02-v01-q8",
    "Which automated EDA Python library generates interactive HTML summary reports containing missing value matrices, distributions, and correlation alerts?",
    ["pytest", "ydata-profiling (pandas_profiling)", "fpdf2", "openpyxl"],
    1
  ),
];

const EDA_CORE = [
  q(
    "t02-v02-q1",
    "What does positive skewness (right-skewed distribution) indicate regarding the relationship between the mean and median?",
    [
      "Mean is strictly equal to the median",
      "Mean is shifted to the right of the median (Mean > Median)",
      "Mean is shifted to the left of the median (Mean < Median)",
      "The median is equal to zero",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "Which kurtosis classification describes a distribution with heavy, fat tails and a sharp central peak (excess kurtosis > 0)?",
    ["Platykurtic", "Mesokurtic", "Leptokurtic", "Homoscedastic"],
    2
  ),
  q(
    "t02-v02-q3",
    "Which statistical test is specifically used to test the null hypothesis that a sample dataset comes from a normally distributed population?",
    ["Breusch-Pagan Test", "Shapiro-Wilk Test", "Durbin-Watson Test", "Mann-Whitney U Test"],
    1
  ),
  q(
    "t02-v02-q4",
    "What condition occurs when the variance of residual errors is non-constant across levels of an independent predictor variable?",
    ["Homoscedasticity", "Heteroscedasticity", "Multicollinearity", "Autocorrelation"],
    1
  ),
  q(
    "t02-v02-q5",
    "What does a Variance Inflation Factor (VIF) score greater than 5 or 10 indicate for a predictor variable in regression analysis?",
    [
      "High degree of severe multicollinearity with other predictor variables",
      "Perfect normal distribution of the predictor feature",
      "Complete absence of any linear correlation",
      "Strong heteroscedasticity in residual errors",
    ],
    0
  ),
  q(
    "t02-v02-q6",
    "Which data transformation method stabilizes variance and normalizes right-skewed positive numerical data?",
    ["Min-Max Scaling", "Log Transformation", "One-Hot Encoding", "Ordinal Encoding"],
    1
  ),
  q(
    "t02-v02-q7",
    "In a Quantile-Quantile (Q-Q) plot, what visual pattern indicates that the sample data closely follows a normal distribution?",
    [
      "Points scatter randomly in a circular cloud",
      "Points fall directly along the straight 45-degree diagonal reference line",
      "Points form a U-shaped parabola",
      "Points cluster tightly along the vertical Y-axis",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "How is the Variance Inflation Factor (VIF) mathematically calculated for feature i?",
    ["VIF = 1 / (1 - R_i^2)", "VIF = R_i^2 / (1 - R_i^2)", "VIF = 1 - R_i^2", "VIF = sqrt(1 - R_i^2)"],
    0
  ),
];

const EDA_HANDS_ON = [
  q(
    "t02-v03-q1",
    "When loading a new CSV file into Pandas, which combination of methods provides the immediate dimensions, column data types, and non-null counts?",
    [
      "df.describe() and df.plot()",
      "df.shape and df.info()",
      "df.head() and df.tail()",
      "df.corr() and df.groupby()",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Which parameter in df.describe() allows generating summary statistics for non-numerical (categorical) columns alongside numerical ones?",
    ["include='all'", "categorical=True", "mode='full'", "show_strings=True"],
    0
  ),
  q(
    "t02-v03-q3",
    "Which Pandas expression calculates the total count of missing (NaN) values in each column of a DataFrame?",
    ["df.count_nulls()", "df.isnull().sum()", "df.isna().count()", "df.dropna().size()"],
    1
  ),
  q(
    "t02-v03-q4",
    "In a Seaborn visualization workflow, which plot type is best suited for assessing the distribution shape and kernel density estimate of a single continuous variable?",
    ["sns.countplot()", "sns.histplot(data, kde=True)", "sns.heatmap()", "sns.barplot()"],
    1
  ),
  q(
    "t02-v03-q5",
    "Which Seaborn plotting function generates a grid of pairwise scatter plots and marginal histograms across all numerical attributes in a dataset?",
    ["sns.pairplot()", "sns.jointplot()", "sns.catplot()", "sns.heatmap()"],
    0
  ),
  q(
    "t02-v03-q6",
    "In a practical hotel pricing dataset, a price column is loaded as string object data containing dollar signs (e.g., '$150.00'). What is the correct Pandas method chain to clean and cast this column to numeric float?",
    [
      "df['price'].to_float()",
      "df['price'].str.replace('$', '', regex=False).astype(float)",
      "df['price'].strip_currency()",
      "pd.to_numeric(df['price'].dropna())",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "Which visualization method is primary for analyzing linear correlation patterns across all continuous variables simultaneously?",
    [
      "sns.heatmap(df.corr(), annot=True)",
      "sns.boxplot(df)",
      "plt.pie(df)",
      "sns.violinplot(df)",
    ],
    0
  ),
  q(
    "t02-v03-q8",
    "Which Pandas method aggregates numerical metrics across combinations of categorical groups (e.g., average hotel price by room type and market segment)?",
    ["df.pivot_table() or df.groupby()", "df.sort_values()", "df.filter()", "df.melt()"],
    0
  ),
];

/** Authored from EDA Project & Recap study guide (guide was uploaded twice; no separate quiz PDF provided). */
const EDA_PROJECT = [
  q(
    "t02-v04-q1",
    "How many primary phases does the standard end-to-end capstone EDA workflow follow?",
    ["Three", "Four", "Six", "Ten"],
    2
  ),
  q(
    "t02-v04-q2",
    "Which phase sets clear analytical goals, research questions, and business KPIs?",
    [
      "Data Ingestion & Audit",
      "Problem Definition & Domain Framing",
      "Feature Engineering & Modeling Prep",
      "Exploratory Analysis & Visualization",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "What does the Data Ingestion & Audit phase primarily involve?",
    [
      "Deploying models to production APIs",
      "Reading structured/unstructured sources and inspecting shapes, types, and health metrics",
      "Writing marketing copy for stakeholders",
      "Training deep neural networks only",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "Univariate profiling analyzes single-variable distributions using which tools?",
    [
      "Only SQL foreign keys",
      "Histograms, box plots, and summary statistics (mean, median, IQR, skewness)",
      "Production A/B test dashboards exclusively",
      "Encrypted binary file dumps",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "Bivariate and multivariate checks typically use which visualization approaches?",
    [
      "Pie charts of file sizes only",
      "Feature interactions via scatter plots and correlation heatmaps",
      "Unlabeled 3D animations with no axes",
      "Single-cell Excel comments",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "Which missingness patterns should be evaluated when choosing drop vs imputation strategies?",
    ["HTTP, HTTPS, FTP", "MCAR, MAR, MNAR", "FIFO, LIFO, FILO", "PNG, JPEG, SVG"],
    1
  ),
  q(
    "t02-v04-q7",
    "What outlier assessment methods does the recap guide specify for flagging extreme anomalies?",
    [
      "Alphabetical sort order only",
      "The IQR rule (Q1 - 1.5*IQR to Q3 + 1.5*IQR) and Z-scores",
      "Random row deletion without rules",
      "Removing the mode of every column",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "Which transforms are applied to normalize right-skewed variables prior to modeling?",
    [
      "One-hot encoding only",
      "Log or Box-Cox transforms",
      "Alphabetical column renaming",
      "Random shuffling exclusively",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "What does the Synthesis & Portfolio Presentation phase emphasize?",
    [
      "Deleting all notebooks after the analysis",
      "Translating visual and statistical evidence into actionable business insights",
      "Hiding all chart titles and axis labels",
      "Storing raw credentials inside the repository",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "Which reproducibility assets should a portfolio EDA project provide?",
    [
      "Screenshots only with no runnable code",
      "Clean README documentation, requirements.txt, and runnable Jupyter notebooks",
      "Hardcoded absolute paths to one private laptop",
      "Password-protected binaries without source notebooks",
    ],
    1
  ),
];

export const DATA_SCIENCE_MODULE2_QUIZZES = {
  "t02-v01": EDA_INTRO,
  "t02-v02": EDA_CORE,
  "t02-v03": EDA_HANDS_ON,
  "t02-v04": EDA_PROJECT,
};

const ML_INTRO = [
  q(
    "t03-v01-q1",
    "What is the fundamental distinction between a machine learning algorithm and a machine learning model?",
    [
      "An algorithm is the output file; a model is the programming language code.",
      "An algorithm is the procedure that learns patterns from data; a model is the trained artifact containing learned parameters.",
      "An algorithm only handles text data, while a model handles numerical arrays.",
      "There is no distinction; the terms are completely identical.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "In supervised learning, what type of dataset is required to train the algorithm?",
    [
      "Unlabeled data consisting only of raw input features.",
      "Labeled data containing both input features and corresponding target output labels.",
      "Encrypted binary files with zero features.",
      "Random noise vectors generated without human intervention.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "Which machine learning task predicts continuous numerical outcomes, such as estimating house prices or sales revenue?",
    ["Classification", "Regression", "Clustering", "Anomaly Detection"],
    1
  ),
  q(
    "t03-v01-q4",
    "How does Logistic Regression differ from Linear Regression?",
    [
      "Logistic Regression predicts continuous values using a straight line.",
      "Logistic Regression applies a sigmoid function to output class probabilities for binary classification tasks.",
      "Logistic Regression is an unsupervised clustering algorithm.",
      "Logistic Regression requires no training data.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "What are model parameters in machine learning?",
    [
      "External settings configured by the developer prior to training (e.g., learning rate, k value).",
      "Learned values updated by the algorithm directly from training data (e.g., weights and biases).",
      "The file size of the Python script in kilobytes.",
      "The hardware specifications of the GPU server.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "Which learning paradigm trains an agent to maximize cumulative rewards through trial-and-error interactions with an environment?",
    ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Semi-Supervised Learning"],
    2
  ),
  q(
    "t03-v01-q7",
    "What is the primary goal of k-Means Clustering in unsupervised learning?",
    [
      "Predict binary class labels using labeled training examples.",
      "Partition unlabeled data points into k distinct clusters by minimizing within-cluster variance around centroids.",
      "Calculate linear correlation coefficients across all features.",
      "Generate synthetic text responses automatically.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "During the Machine Learning Lifecycle, what purpose does the validation or test dataset serve?",
    [
      "Fitting the initial weights and biases of the model.",
      "Assessing the model's generalization performance on unseen data to detect and prevent overfitting.",
      "Encrypting model parameters for production deployment.",
      "Deleting duplicate rows from raw CSV files.",
    ],
    1
  ),
];

const ML_CORE = [
  q(
    "t03-v02-q1",
    "What model condition is characterized by high training error and high validation error due to oversimplified model assumptions?",
    ["Overfitting (High Variance)", "Underfitting (High Bias)", "Optimal Convergence", "Data Leakage"],
    1
  ),
  q(
    "t03-v02-q2",
    "In total expected prediction error decomposition, total error is expressed as:",
    [
      "Total Error = Bias + Variance + Learning Rate",
      "Total Error = (Bias)^2 + Variance + Irreducible Error",
      "Total Error = Precision + Recall + F1-Score",
      "Total Error = MSE * R-squared",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "What is the primary operational difference between Grid Search and Random Search for hyperparameter optimization?",
    [
      "Grid Search randomly samples parameters; Random Search evaluates every combination exhaustively.",
      "Grid Search exhaustively evaluates every combination on a specified grid; Random Search randomly samples combinations over a fixed budget.",
      "Grid Search only works for neural networks; Random Search only works for Decision Trees.",
      "Grid Search optimizes parameters; Random Search optimizes training labels.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "Which ensemble technique trains multiple base estimators independently in parallel on bootstrap random subsets of training data?",
    ["Gradient Boosting", "Bagging (Bootstrap Aggregating)", "Stacking", "Sequential Pruning"],
    1
  ),
  q(
    "t03-v02-q5",
    "How does Boosting fundamentally differ from Bagging in ensemble learning?",
    [
      "Boosting trains models in parallel to increase variance.",
      "Boosting trains models sequentially, where each new model focuses on correcting residual errors of previous models.",
      "Boosting uses random feature sampling without replacement.",
      "Boosting eliminates the need for evaluation metrics.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "In a medical diagnostic task where detecting every positive disease case is critical (minimizing false negatives), which metric should be prioritized?",
    ["Precision", "Recall (Sensitivity)", "Accuracy", "Specificity"],
    1
  ),
  q(
    "t03-v02-q7",
    "What does an F1-Score represent in classification model evaluation?",
    [
      "Arithmetic mean of Precision and Accuracy",
      "Harmonic mean of Precision and Recall",
      "Ratio of True Positives to False Positives",
      "Area under the Receiver Operating Characteristic curve",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "Which regression metric measures the proportion of variance in the target variable explained by the model's feature predictors?",
    [
      "Mean Absolute Error (MAE)",
      "Root Mean Squared Error (RMSE)",
      "Coefficient of Determination (R-squared)",
      "Log-Loss",
    ],
    2
  ),
];

const ML_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Scikit-Learn, which function isolates 20% of data for model testing while guaranteeing reproducibility?",
    [
      "train_test_split(X, y, test_size=0.2, random_state=42)",
      "split_dataset(X, y, ratio=0.8)",
      "KFold(n_splits=5, shuffle=False)",
      "StratifiedShuffle(X, y, pct=20)",
    ],
    0
  ),
  q(
    "t03-v03-q2",
    "In the Scikit-Learn Estimator API, which method fits model parameters to training data?",
    [
      "model.predict(X_train, y_train)",
      "model.fit(X_train, y_train)",
      "model.transform(X_train)",
      "model.compile(X_train, y_train)",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In a PyTorch neural network training loop, what method call resets accumulated parameter gradients before calculating new backward passes?",
    ["optimizer.step()", "optimizer.zero_grad()", "loss.backward()", "model.reset_weights()"],
    1
  ),
  q(
    "t03-v03-q4",
    "Which PyTorch statement calculates parameter gradients via automatic differentiation during the training loop?",
    ["loss.backward()", "torch.autograd.fit()", "optimizer.step()", "model.forward()"],
    0
  ),
  q(
    "t03-v03-q5",
    "In Keras, which method prepares a Sequential model for training by specifying the optimizer, loss function, and evaluation metrics?",
    ["model.fit()", "model.compile()", "model.evaluate()", "model.summary()"],
    1
  ),
  q(
    "t03-v03-q6",
    "Which Scikit-Learn class combines preprocessing steps (like StandardScaler) and estimators into a single reproducible unit?",
    ["FeatureUnion", "Pipeline", "GridSearchCV", "ColumnTransformer"],
    1
  ),
  q(
    "t03-v03-q7",
    "Which function generates a detailed classification summary showing Precision, Recall, and F1-Score for each target class?",
    [
      "confusion_matrix(y_true, y_pred)",
      "classification_report(y_true, y_pred)",
      "accuracy_score(y_true, y_pred)",
      "roc_auc_score(y_true, y_pred)",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "In regression evaluation, what metric measures the mean squared difference between true target values and predicted outputs?",
    [
      "Mean Absolute Error (MAE)",
      "Mean Squared Error (MSE)",
      "R-squared (R2)",
      "Log-Loss",
    ],
    1
  ),
];

const ML_PROJECT = [
  q(
    "t03-v04-q1",
    "What is the primary purpose of constructing a baseline model at the start of an ML capstone project?",
    [
      "To achieve maximum state-of-the-art test accuracy immediately.",
      "To establish a minimum performance benchmark against which complex models are evaluated.",
      "To deploy the application directly into cloud production.",
      "To encrypt raw training datasets on local disk.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "In a Machine Learning Design Document, what is the key role of defining 'Non-Goals'?",
    [
      "To list hyperparameter ranges for Random Search.",
      "To explicitly clarify scope boundaries and prevent scope creep during engineering execution.",
      "To document unit test assertions for PyTorch modules.",
      "To record database password credentials.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "Which phenomenon occurs when the statistical distribution of input feature data shifts in production over time?",
    ["Data Leakage", "Data Drift", "Overfitting", "Stratified K-Fold"],
    1
  ),
  q(
    "t03-v04-q4",
    "Which Python serialization library is standard for exporting trained Scikit-Learn models to disk?",
    ["json", "joblib", "csv", "requests"],
    1
  ),
  q(
    "t03-v04-q5",
    "What primary advantage do frameworks like Gradio and Streamlit offer for ML portfolio projects?",
    [
      "They automatically train deep neural networks on GPUs.",
      "They allow rapid creation of interactive web interfaces for stakeholders to test live model predictions.",
      "They compile Python scripts into fast C executables.",
      "They replace the need for exploratory data analysis.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "In model evaluation, what critical flaw occurs when test set information inadvertently leaks into training preprocessing?",
    ["Data Leakage", "Concept Drift", "High Bias", "Regularization"],
    0
  ),
  q(
    "t03-v04-q7",
    "What does 'Concept Drift' refer to in deployed production ML systems?",
    [
      "Hardware failure on cloud GPU servers.",
      "Shift in the statistical relationship between input features and target output labels over time.",
      "Syntax errors in Python script imports.",
      "Increasing file size of saved joblib artifacts.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "Why is a comprehensive project handover document essential when transitioning ML models to operations?",
    [
      "It replaces the requirement for model unit testing.",
      "It provides operational runbooks, architecture diagrams, and maintenance procedures for seamless ownership transfer.",
      "It automatically tunes hyperparameters in production.",
      "It converts Python code into SQL queries.",
    ],
    1
  ),
];

export const DATA_SCIENCE_MODULE3_QUIZZES = {
  "t03-v01": ML_INTRO,
  "t03-v02": ML_CORE,
  "t03-v03": ML_HANDS_ON,
  "t03-v04": ML_PROJECT,
};

const FE_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary definition and goal of Feature Engineering in Machine Learning?",
    [
      "Writing machine learning algorithms directly in SQL databases",
      "Extracting, transforming, and creating informative features from raw data to improve model accuracy",
      "Encrypting sensitive data attributes prior to cloud storage",
      "Automatically deleting raw source files after model training",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "What core principle highlights that machine learning models cannot produce good predictions from poorly formatted or noisy input features?",
    [
      "The Bias-Variance Tradeoff",
      "Garbage In, Garbage Out (GIGO)",
      "Central Limit Theorem",
      "Occam's Razor",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "Which data type describes categorical variables with a natural, logical order (such as education level or satisfaction rating)?",
    [
      "Nominal categorical features",
      "Ordinal categorical features",
      "Continuous numerical features",
      "Unstructured text features",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "When handling raw DateTime timestamps (e.g., '2026-10-25 10:45:00'), what is a standard feature extraction practice?",
    [
      "Dropping the timestamp column completely from the dataset",
      "Decomposing the timestamp into components like year, month, day, hour, and is_weekend",
      "Converting the raw string directly into a single float value",
      "Encrypting the timestamp string into a binary hash",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "Which feature engineering category involves scaling or applying mathematical transformations (like Log or Box-Cox) to numerical variables?",
    ["Feature Selection", "Feature Transformation", "Feature Encoding", "Feature Aggregation"],
    1
  ),
  q(
    "t04-v01-q6",
    "Why is domain knowledge considered crucial in the feature engineering process?",
    [
      "It eliminates the need for any data preprocessing",
      "It allows data scientists to construct meaningful, problem-specific features that raw algorithms cannot infer automatically",
      "It replaces machine learning algorithms with rule-based if-else statements",
      "It automatically formats Python scripts according to PEP 8",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "How does well-engineered feature representations benefit simpler machine learning algorithms?",
    [
      "It allows simpler algorithms (like Linear Regression) to achieve performance comparable to complex models",
      "It increases model training time by 10x",
      "It requires converting all numerical features into string labels",
      "It eliminates the need for a validation dataset",
    ],
    0
  ),
  q(
    "t04-v01-q8",
    "Which technique converts nominal categorical string labels (without order) into binary indicator columns (0 or 1)?",
    ["Min-Max Scaling", "One-Hot Encoding", "Standard Normalization", "Listwise Deletion"],
    1
  ),
];

const FE_CORE = [
  q(
    "t04-v02-q1",
    "Which feature scaling method transforms continuous numerical data into a strict bounded range between 0 and 1?",
    [
      "Standardization (Z-Score Scaling)",
      "Min-Max Normalization",
      "Robust Scaling",
      "Frequency Encoding",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "If a numerical feature contains extreme statistical outliers, which scaling technique is recommended because it utilizes the Median and Interquartile Range (IQR)?",
    ["MinMaxScaler", "StandardScaler", "RobustScaler", "MaxAbsScaler"],
    2
  ),
  q(
    "t04-v02-q3",
    "Which categorical encoding method creates separate binary indicator columns (0 or 1) for nominal categories without imposing artificial numerical ordering?",
    ["Ordinal Encoding", "One-Hot Encoding", "Label Encoding", "Frequency Encoding"],
    1
  ),
  q(
    "t04-v02-q4",
    "What risk must be carefully managed when implementing Target (Mean) Encoding for high-cardinality categorical features?",
    [
      "Overfitting and target leakage",
      "Loss of all categorical information",
      "Inability to encode ordinal variables",
      "Automatic conversion to image tensors",
    ],
    0
  ),
  q(
    "t04-v02-q5",
    "What is the primary purpose of generating Polynomial Features and Interaction Terms (e.g. x1 * x2)?",
    [
      "To decrease dataset size by removing columns",
      "To capture non-linear relationships and synergies between continuous features",
      "To encrypt numerical values before training",
      "To replace missing values with zeros",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In feature selection taxonomy, which method category uses a predictive machine learning model as an evaluation wrapper to iteratively search for optimal feature subsets (e.g., RFE)?",
    ["Filter Methods", "Wrapper Methods", "Frequency Encoding", "Min-Max Scaling"],
    1
  ),
  q(
    "t04-v02-q7",
    "Which regularization technique performs embedded feature selection during linear model training by driving uninformative feature coefficients exactly to zero?",
    ["L2 Ridge Regularization", "L1 Lasso Regularization", "Dropout only", "Batch Normalization"],
    1
  ),
  q(
    "t04-v02-q8",
    "Which feature selection class evaluates statistical properties of individual features (such as Pearson correlation or Chi-Square) independently of model training?",
    ["Filter Methods", "Wrapper Methods", "Deep Feature Synthesis", "Target Encoding"],
    0
  ),
];

const FE_HANDS_ON = [
  q(
    "t04-v03-q1",
    "To prevent data leakage during feature scaling in Scikit-Learn, how should transformers be fitted and applied to training and testing sets?",
    [
      "Fit on full combined dataset, then transform train and test sets",
      "Fit and transform training set (fit_transform), then transform test set using fitted parameters (transform)",
      "Fit and transform test set first, then transform training set",
      "Fit scalers independently on test set without using training parameters",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In Scikit-Learn, which scaler scales features using the Median and Interquartile Range (IQR), making it robust against extreme outliers?",
    ["StandardScaler", "MinMaxScaler", "RobustScaler", "MaxAbsScaler"],
    2
  ),
  q(
    "t04-v03-q3",
    "Which Scikit-Learn transformer converts nominal categorical string variables into binary (0/1) indicator columns while avoiding dummy variable trap via drop='first'?",
    [
      "OrdinalEncoder",
      "OneHotEncoder(drop='first', sparse_output=False)",
      "LabelEncoder",
      "TargetEncoder",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "When imputing missing numerical values in a feature dataset containing multivariate relationships, which Scikit-Learn class uses neighbor metrics for imputation?",
    [
      "SimpleImputer(strategy='mean')",
      "KNNImputer(n_neighbors=5)",
      "MissingIndicator()",
      "IterativeImputer(estimator=None)",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "Which Scikit-Learn transformer generates non-linear multiplicative interaction features (e.g., x1 * x2) between continuous numerical variables?",
    [
      "StandardScaler",
      "PolynomialFeatures(degree=2, interaction_only=True)",
      "SelectKBest",
      "QuantileTransformer",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "Which feature selection technique iteratively trains an estimator and prunes the least important features until a target number of features is reached?",
    [
      "SelectKBest(score_func=f_classif)",
      "Recursive Feature Elimination (RFE)",
      "VarianceThreshold",
      "Chi-Square Test",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "In a Scikit-Learn Pipeline combining SimpleImputer, StandardScaler, and RandomForestClassifier, what occurs when calling pipeline.fit(X_train, y_train)?",
    [
      "Only the RandomForestClassifier is fitted; transformers are ignored",
      "Transformers sequentially fit_transform training data, and final estimator fits transformed data",
      "The pipeline executes inference directly on test data",
      "Data is exported automatically to CSV files",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "When encoding ordinal categorical features (such as Education Level: High School, Bachelor, PhD), which Scikit-Learn transformer enforces specified category ranks?",
    [
      "OneHotEncoder",
      "OrdinalEncoder(categories=[['High School', 'Bachelor', 'PhD']])",
      "LabelBinarizer",
      "TargetEncoder",
    ],
    1
  ),
];

const FE_PROJECT = [
  q(
    "t04-v04-q1",
    "What primary problem does a Feature Store (such as Feast or Hopsworks) solve in production machine learning systems?",
    [
      "It encrypts every feature value with a unique AES key",
      "It maintains identical feature computation definitions between offline training and online serving, preventing train-serve skew",
      "It replaces the need for any feature selection",
      "It automatically writes raw CSV dumps to public object storage",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "How can data leakage be effectively prevented when fitting feature scaling transformers?",
    [
      "Fitting scalers on the combined train+test dataset for consistency",
      "Fitting scalers only on training data (e.g., inside Scikit-Learn Pipelines) so holdout distributions remain unseen",
      "Fitting scalers exclusively on the test set before training",
      "Skipping scaling entirely for all continuous features",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "In time-series feature engineering, what technique prevents future data from leaking into past feature aggregations?",
    [
      "Time-aware cutoffs / temporal cutoffs that only use history before the prediction horizon",
      "Global aggregation across the entire timeline including future rows",
      "Sorting columns alphabetically before training",
      "Dropping all datetime columns from the dataset",
    ],
    0
  ),
  q(
    "t04-v04-q4",
    "Which automated feature engineering technique constructs complex interaction features by recursively stacking primitive aggregations across relational entities?",
    [
      "Recursive Feature Elimination only",
      "Deep Feature Synthesis (DFS)",
      "Min-Max Scaling",
      "Listwise Deletion",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Why is feature selection critical prior to deploying a machine learning pipeline into production?",
    [
      "It increases inference latency by keeping every raw column",
      "It prunes redundant features, simplifies architecture, reduces latency, and improves generalization",
      "It removes the need for monitoring after deployment",
      "It converts all features into unstructured text",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "Which metric or test is commonly used in MLOps feature governance to detect Feature Drift in production continuous data streams?",
    [
      "Kolmogorov-Smirnov (KS) test and Population Stability Index (PSI)",
      "Only training accuracy on the latest batch",
      "File size of the joblib artifact",
      "Number of Git commits in the repository",
    ],
    0
  ),
  q(
    "t04-v04-q7",
    "What risk occurs if Target Encoding is calculated across the full dataset without out-of-fold cross-validation or smoothing?",
    [
      "Severe overfitting from target leakage into predictor columns",
      "Automatic deletion of all categorical columns",
      "Conversion of the model into unsupervised clustering",
      "Inability to serialize the pipeline with joblib",
    ],
    0
  ),
  q(
    "t04-v04-q8",
    "In a production feature engineering pipeline, what role does a Scikit-Learn ColumnTransformer play?",
    [
      "It executes only one transformer type on the entire DataFrame",
      "It applies different preprocessing chains in parallel (e.g., StandardScaler on numeric and OneHotEncoder on categorical features)",
      "It replaces Pipelines entirely and cannot be nested",
      "It only exports features to a Feature Store without transforming them",
    ],
    1
  ),
];

export const DATA_SCIENCE_MODULE4_QUIZZES = {
  "t04-v01": FE_INTRO,
  "t04-v02": FE_CORE,
  "t04-v03": FE_HANDS_ON,
  "t04-v04": FE_PROJECT,
};

const DEP_INTRO = [
  q(
    "t05-v01-q1",
    "What is the fundamental definition and purpose of Machine Learning Model Deployment?",
    [
      "Fitting neural network weights on historical training data",
      "Integrating a trained model into a production environment to serve predictions for real business applications",
      "Deleting unused Jupyter notebooks after experimentation",
      "Converting all datasets into PDF reports for executives",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "Which deployment pattern generates predictions offline on scheduled intervals (such as nightly customer scoring)?",
    [
      "Real-Time Online Serving",
      "Batch Deployment",
      "Shadow Deployment",
      "Canary Deployment",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "What primary advantage does FastAPI provide over traditional Flask when wrapping ML models into REST APIs?",
    [
      "FastAPI automatically trains deep neural networks on GPUs",
      "FastAPI provides native async performance, automatic Pydantic validation, and interactive OpenAPI documentation",
      "FastAPI cannot accept JSON payloads",
      "FastAPI replaces the need for model serialization",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "Why is containerization using Docker essential for production ML model deployment?",
    [
      "It decreases the file size of saved CSV files",
      "It encapsulates model code, dependencies, and environment runtimes into portable units, eliminating dependency conflicts",
      "It automatically writes unit tests for every Python function",
      "It encrypts training labels before model.fit()",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "What occurs during a Shadow Deployment release strategy?",
    [
      "100% of user traffic is immediately switched to the new model",
      "Live production traffic is routed to the new model alongside the legacy model without sending new predictions to end users",
      "All servers are shut down for maintenance",
      "The model is deleted from disk after each request",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "Which deployment release strategy gradually routes a small percentage of live user traffic (e.g. 5%) to a new model version?",
    ["Blue-Green Deployment", "Canary Deployment", "Big Bang Deployment", "Cold Start Deployment"],
    1
  ),
  q(
    "t05-v01-q7",
    "Which Python library is commonly used to serialize trained Scikit-Learn models into binary files for API serving?",
    ["requests", "joblib", "csv", "fastapi"],
    1
  ),
  q(
    "t05-v01-q8",
    "In an online real-time deployment, what HTTP method is typically used to submit input feature JSON payloads to the /predict endpoint?",
    ["GET", "POST", "DELETE", "HEAD"],
    1
  ),
];

const DEP_CORE = [
  q(
    "t05-v02-q1",
    "What is the fundamental difference between Continuous Delivery and Continuous Deployment?",
    [
      "Continuous Delivery requires manual approval before releasing to production, whereas Continuous Deployment automatically deploys validated code to production.",
      "Continuous Delivery only works with SQL databases, while Continuous Deployment requires Docker.",
      "Continuous Deployment eliminates the need for automated unit testing.",
      "Continuous Delivery is performed manually without pipelines.",
    ],
    0
  ),
  q(
    "t05-v02-q2",
    "What is the primary operational advantage of Infrastructure as Code (IaC) using tools like Terraform?",
    [
      "It executes Python code 10x faster.",
      "It provisions and manages cloud infrastructure via machine-readable configuration files, eliminating environment drift.",
      "It automatically writes unit tests for frontend applications.",
      "It replaces the need for cloud hosting providers.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "How do Feature Flags (Toggles) enable progressive delivery in production software?",
    [
      "They compress PNG image assets during build.",
      "They separate code deployment from feature release, allowing features to be toggled dynamically for specific user cohorts.",
      "They automatically delete old database backups.",
      "They encrypt server memory during HTTP POST calls.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "In a Blue-Green Deployment strategy, what represent the 'Blue' and 'Green' environments?",
    [
      "Blue represents developer laptops; Green represents staging servers.",
      "Blue represents the current live production environment; Green represents the identical idle target environment for testing.",
      "Blue represents frontend code; Green represents backend databases.",
      "Blue represents unit testing; Green represents integration testing.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "Which deployment strategy routes a tiny initial fraction of live traffic (e.g. 5%) to a new release while monitoring health telemetry?",
    ["Blue-Green Deployment", "Canary Deployment", "Big Bang Deployment", "Cold Start Deployment"],
    1
  ),
  q(
    "t05-v02-q6",
    "What is the primary benefit of Rolling Updates compared to Blue-Green deployments?",
    [
      "Rolling updates eliminate the need for load balancers.",
      "Rolling updates require less overall server capacity because nodes are updated incrementally in-place without duplicating the full environment.",
      "Rolling updates provide instantaneous 1-second rollback capabilities.",
      "Rolling updates bypass all unit testing requirements.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "In a CI/CD deployment pipeline, what purpose does static code analysis (linting) serve during the Continuous Integration stage?",
    [
      "Provisioning new virtual machines in AWS.",
      "Detecting code style violations, potential syntax bugs, and security vulnerabilities before compilation.",
      "Switching DNS router records between servers.",
      "Generating PDF reports for executive stakeholders.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "What problem does environment drift refer to in infrastructure management?",
    [
      "Decreasing network latency between database nodes.",
      "Unintended discrepancies between Development, Staging, and Production server configurations resulting from manual setup.",
      "Automatic scaling of CPU instances during high traffic.",
      "Memory leaks in frontend JavaScript code.",
    ],
    1
  ),
];

const DEP_HANDS_ON = [
  q(
    "t05-v03-q1",
    "Which Dockerfile instruction specifies the base operating system or runtime image upon which the container is built?",
    ["WORKDIR", "FROM", "RUN", "EXPOSE"],
    1
  ),
  q(
    "t05-v03-q2",
    "Which CLI command builds a Docker container image tagged as 'my-model-api:v1' from a Dockerfile in the current directory?",
    [
      "docker run -t my-model-api:v1 .",
      "docker build -t my-model-api:v1 .",
      "docker image create my-model-api:v1",
      "docker compile -t my-model-api:v1 .",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "In a FastAPI web application, which decorator defines an asynchronous endpoint that accepts HTTP POST prediction requests?",
    [
      "@app.get('/predict')",
      "@app.post('/predict')",
      "@app.route('/predict', methods=['GET'])",
      "@app.put('/predict')",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "What is the primary purpose of passing Pydantic BaseModel classes into FastAPI endpoint functions?",
    [
      "Automatically converting Python code into C binaries",
      "Validating incoming JSON payload data types and structure automatically",
      "Encrypting server memory",
      "Formatting PDF report files",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "Which CLI command launches a FastAPI web application locally using the Uvicorn ASGI server on host 0.0.0.0 and port 8000?",
    [
      "uvicorn main:app --host 0.0.0.0 --port 8000",
      "python run server --port 8000",
      "gunicorn main:app --start",
      "fastapi launch --host 0.0.0.0",
    ],
    0
  ),
  q(
    "t05-v03-q6",
    "In an Azure DevOps pipeline configuration file (azure-pipelines.yml), which top-level key defines the git branch events that trigger pipeline execution?",
    ["pool", "trigger", "steps", "variables"],
    1
  ),
  q(
    "t05-v03-q7",
    "Which Kubernetes object exposes pod deployments internally within the cluster or externally to external web traffic?",
    ["ConfigMap", "Service", "Volume", "Namespace"],
    1
  ),
  q(
    "t05-v03-q8",
    "Which kubectl CLI command applies declarative YAML manifest configurations (Deployments/Services) to a Kubernetes cluster?",
    [
      "kubectl start -f deployment.yaml",
      "kubectl apply -f deployment.yaml",
      "kubectl create cluster deployment.yaml",
      "kubectl deploy -f deployment.yaml",
    ],
    1
  ),
];

const DEP_PROJECT = [
  q(
    "t05-v04-q1",
    "What is the primary objective of a Post-Implementation Review (PIR) conducted after a software deployment?",
    [
      "To rewrite the entire codebase from scratch",
      "To formally assess project outcomes, user adoption, and operational metrics against original goals after system stabilization",
      "To permanently disable monitoring dashboards",
      "To delete all deployment documentation",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "When is a Post-Implementation Review (PIR) typically conducted during the project lifecycle?",
    [
      "Immediately during the first build of the Docker image",
      "Typically 2 to 8 weeks post-launch so real-world usage telemetry is available for evaluation",
      "Only before any code is written",
      "Never, once production traffic begins",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "What core principle defines a Blameless Post-Mortem meeting culture after an incident?",
    [
      "Identify a single engineer to fire publicly",
      "Analyze process and systemic weaknesses to build resilient safeguards without punishing individuals",
      "Hide all incident details from stakeholders",
      "Skip documentation to save time",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "Which technique is commonly used in post-mortem analysis to drill down into the underlying root causes of an outage?",
    [
      "The 5 Whys technique",
      "Randomly restarting all servers until the issue disappears",
      "Deleting production logs immediately",
      "Increasing font size in the status page",
    ],
    0
  ),
  q(
    "t05-v04-q5",
    "In pre-deployment checklist preparation, what critical safety mechanism must be verified prior to initiating production database migrations?",
    [
      "Deleting all existing backups to free disk space",
      "Verifying database backups and explicit rollback plans for rapid recovery if migration errors occur",
      "Disabling all monitoring alerts for the weekend",
      "Pushing credentials into public repositories",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "What is the key deliverable resulting from an effective post-mortem meeting?",
    [
      "An anonymous blame spreadsheet",
      "Concrete, assigned action items to fix root causes and prevent recurrence",
      "A decision to never write documentation again",
      "Automatic deletion of the incident timeline",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "What activity takes place during the formal Project Closeout phase?",
    [
      "Setting fire to all staging servers",
      "Formalizing handover, documentation archiving, and operational support transition",
      "Starting a brand-new greenfield rewrite with no handover",
      "Removing all monitoring permanently",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "Why is an event or project recap video/presentation valuable for team and stakeholder communications?",
    [
      "It replaces the need for any metrics or KPIs",
      "It communicates major achievements, business ROI, and takeaways clearly to diverse stakeholders",
      "It hides failures from leadership",
      "It automatically deploys the next release",
    ],
    1
  ),
];

export const DATA_SCIENCE_MODULE5_QUIZZES = {
  "t05-v01": DEP_INTRO,
  "t05-v02": DEP_CORE,
  "t05-v03": DEP_HANDS_ON,
  "t05-v04": DEP_PROJECT,
};

export const DATA_SCIENCE_QUIZZES = {
  ...DATA_SCIENCE_MODULE1_QUIZZES,
  ...DATA_SCIENCE_MODULE2_QUIZZES,
  ...DATA_SCIENCE_MODULE3_QUIZZES,
  ...DATA_SCIENCE_MODULE4_QUIZZES,
  ...DATA_SCIENCE_MODULE5_QUIZZES,
};
