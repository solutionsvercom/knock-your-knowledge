/** Authored quizzes from KYK Power BI Dashboarding module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const PBB_INTRO = [
  q(
    "t01-v01-q1",
    "What is the primary operational distinction between Power BI Desktop and the Power BI Service?",
    [
      "Power BI Desktop is only for viewing reports on smartphones, while the Service is for writing code.",
      "Power BI Desktop is a Windows application used primarily to build and model reports, while the Power BI Service is a cloud SaaS platform used for sharing and collaboration.",
      "Power BI Desktop requires a paid Pro license, whereas the Power BI Service is completely free for all organizational sharing.",
      "Power BI Desktop cannot connect to Excel or SQL databases.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "Which component of Power BI handles data extraction, cleansing, transformation, and records steps in the M language?",
    ["DAX Query View", "Power Query Editor", "Power BI Mobile Designer", "Report Canvas"],
    1
  ),
  q(
    "t01-v01-q3",
    "In Power BI Desktop, which view displays the visual entity-relationship diagram where analysts manage relationships and cardinality?",
    ["Report View", "Table View", "Model View", "Power Query Editor"],
    2
  ),
  q(
    "t01-v01-q4",
    "What is a major structural difference between a Power BI Report and a Power BI Dashboard?",
    [
      "A Report is always single-page, whereas a Dashboard contains multiple tabbed pages.",
      "A Report is based on a single semantic model, whereas a Dashboard is a single-screen canvas that can combine pinned visuals from multiple reports.",
      "Dashboards are created exclusively in Power BI Desktop, whereas Reports are created only in the Mobile App.",
      "Reports cannot have slicers or interactive filters, whereas Dashboards support deep multi-level drill-through.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "What happens when an analyst pins a chart visual from a report to a Power BI Service dashboard?",
    [
      "The source report is permanently deleted.",
      "The visual becomes a dashboard 'tile', and clicking it navigates users directly back to the source report page.",
      "The underlying database table is converted into a flat CSV file.",
      "All filters on the source report are permanently removed.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Which feature in Power BI uses AI to allow users to ask natural-language questions (e.g., 'What were sales by region?') and instantly generate visuals?",
    ["Q&A (Question & Answer)", "Power Pivot", "Performance Analyzer", "DirectQuery"],
    0
  ),
  q(
    "t01-v01-q7",
    "What data connectivity mode creates an in-memory copy of the source data inside the Power BI data model, requiring scheduled refreshes?",
    ["DirectQuery", "LiveConnect", "Import Mode", "Push Streaming"],
    2
  ),
  q(
    "t01-v01-q8",
    "What license is generally required for both the creator and the recipient to share and view reports in a standard shared-capacity workspace?",
    ["Power BI Free", "Power BI Pro (or Premium Per User)", "Windows 10 Home License", "Microsoft Excel Basic"],
    1
  ),
];

const PBB_CORE = [
  q(
    "t01-v02-q1",
    "Why is a Star Schema architecture recommended over a single giant flat table in Power BI data modeling?",
    [
      "Flat tables cannot be imported into Power BI Desktop.",
      "Star schemas separate transactional facts from descriptive dimensions, reducing text bloat, optimizing VertiPaq memory compression, and simplifying DAX.",
      "Flat tables require an Enterprise Gateway, whereas star schemas run completely without a gateway.",
      "Star schemas eliminate the need for primary keys or foreign keys.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "In a standard Power BI Star Schema, what is the recommended cross-filter direction between a Dimension table and a Fact table?",
    [
      "Both (Bi-directional)",
      "Single (filtering flows from the 'One' Dimension side down to the 'Many' Fact side)",
      "Inactive",
      "Reverse (filtering flows exclusively from Fact to Dimension)",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "What is the primary difference between a DAX Calculated Column and a DAX Measure?",
    [
      "Calculated columns compute dynamically upon visual interaction, while measures are stored on disk.",
      "Calculated columns are evaluated row-by-row during data refresh and stored in RAM, whereas measures calculate dynamically on the fly based on filter context.",
      "Measures can only be written in SQL, while calculated columns use DAX.",
      "Calculated columns cannot be used in visual charts or slicers.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "What does the DAX CALCULATE() function do that makes it so essential?",
    [
      "It performs simple arithmetic division with zero-error suppression.",
      "It creates an animated line chart visual automatically on the report canvas.",
      "It evaluates a DAX expression in a modified or overridden filter context.",
      "It connects Power BI Desktop directly to Microsoft Excel without Power Query.",
    ],
    2
  ),
  q(
    "t01-v02-q5",
    "Why is the DAX DIVIDE() function preferred over the standard forward slash (/) operator in business reporting?",
    [
      "DIVIDE() executes 10 times faster than the division operator.",
      "DIVIDE() safely handles division by zero or null values by returning a BLANK (or specified alternate), preventing visual error breaks.",
      "The forward slash operator cannot be used inside DAX measures.",
      "DIVIDE() converts numbers into text strings automatically.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "Which DAX function allows an analyst to fetch a column value from a related 'One' side table while iterating across a Fact table under row context?",
    ["VLOOKUP()", "RELATED()", "SEARCH()", "INDEX()"],
    1
  ),
  q(
    "t01-v02-q7",
    "How can an analyst utilize a secondary, inactive relationship between two tables in a specific DAX measure without making it permanently active in the model?",
    [
      "By duplicating both tables in Power Query",
      "By wrapping the calculation in CALCULATE() combined with the USERELATIONSHIP() filter argument",
      "By converting the entire data model into DirectQuery mode",
      "Inactive relationships can never be used in calculations",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "In which scenario is DirectQuery storage mode strictly required instead of Import mode?",
    [
      "When datasets contain fewer than 1,000 rows.",
      "When data volume exceeds memory capacity, organizational security policies forbid data duplication into the cloud, or real-time query updates are required.",
      "When creating calculated tables with DAX.",
      "DirectQuery is always mandatory when connecting to Microsoft Excel files.",
    ],
    1
  ),
];

const PBB_HANDS_ON = [
  q(
    "t01-v03-q1",
    "When importing messy CSV or Excel data into Power BI, which button should an analyst click in the Navigator preview dialog?",
    ["Load", "Transform Data", "DirectQuery", "Cancel"],
    1
  ),
  q(
    "t01-v03-q2",
    "Where in Power Query Editor can an analyst view, edit, reorder, or delete previously applied transformation actions?",
    [
      "DAX Formula Bar",
      "Applied Steps section inside the Query Settings pane",
      "Visualizations Pane",
      "Relationship Diagram in Model View",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "What Power Query operation unrolls wide matrix tables (where months or quarters are column headers) into tall, normalized attribute-value rows?",
    ["Pivot Column", "Unpivot Columns (or Unpivot Other Columns)", "Group By", "Column from Examples"],
    1
  ),
  q(
    "t01-v03-q4",
    "Why is it best practice to uncheck 'Enable Load' on intermediate staging or lookup queries in Power Query?",
    [
      "It prevents Power Query from executing M formulas.",
      "It stops the intermediate table from loading into report memory, reducing VertiPaq RAM consumption while preserving transformation logic.",
      "It deletes the raw source files permanently.",
      "It converts the table into a DAX measure automatically.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "In Model View, what visual indicator distinguishes an inactive relationship from an active relationship between two tables?",
    [
      "A solid dark line for active, and a dashed line for inactive",
      "Active relationships are red; inactive relationships are green",
      "Inactive relationships show a padlock icon",
      "Inactive relationships are completely hidden from the Model View",
    ],
    0
  ),
  q(
    "t01-v03-q6",
    "Which DAX function enables an analyst to dynamically activate a secondary, inactive relationship inside a specific measure calculation?",
    ["RELATED()", "USERELATIONSHIP() wrapped inside CALCULATE()", "KEEPFILTERS()", "CROSSJOIN()"],
    1
  ),
  q(
    "t01-v03-q7",
    "Why is the DAX DIVIDE() function preferred over the standard forward slash (/) operator when authoring margin and ratio measures?",
    [
      "DIVIDE() executes 10 times faster than the division operator.",
      "DIVIDE() provides safe error handling, returning BLANK or an alternate value when dividing by zero or empty values instead of displaying visual errors.",
      "Forward slash division is deprecated in Power BI Desktop.",
      "DIVIDE() automatically formats numbers into currency strings.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "What happens when an end user clicks a specific bar in a column chart on an interactive Power BI report canvas?",
    [
      "The entire report is published to the web automatically.",
      "It initiates cross-filtering and cross-highlighting, dynamically filtering related visuals to reflect that specific category.",
      "The underlying database table is permanently filtered on disk.",
      "The slicers on the page are disabled.",
    ],
    1
  ),
];

const PBB_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary design rule when planning an executive Power BI dashboard?",
    [
      "Include as many visuals as possible on a single page.",
      "Start with the specific business decision the user makes, placing headline KPIs in the top-left",
      "Always use 3D pie charts with more than 15 category slices",
      "Avoid using slicers or date filters entirely",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "In an end-to-end Power BI capstone project, why is a Star Schema strongly preferred over a single denormalized flat table?",
    [
      "Flat tables cannot be published to the Power BI Service.",
      "Star schemas separate numeric facts from descriptive dimensions, optimizing VertiPaq memory compression, relationship filtering, and DAX calculations.",
      "Star schemas require an Enterprise Gateway, whereas flat tables run without one",
      "Star schemas eliminate the need for primary keys",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "What is the recommended best practice for organizing DAX measures in a complex Power BI data model?",
    [
      "Store every measure as a calculated column in the fact table.",
      "Create a dedicated empty table (e.g., '_Measures') to house all explicit measures in one centralized location",
      "Convert all measures into M code inside Power Query",
      "Scatter measures randomly across every imported Dimension table",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "What is the primary operational distinction between a Power BI Workspace and a Power BI App in the Power BI Service?",
    [
      "Workspaces are only for Free licenses, while Apps require Premium.",
      "Workspaces are collaborative staging containers for building and testing, while Apps are packaged, read-only portals for broad end-user distribution.",
      "Workspaces run locally on Windows, while Apps only run on Linux servers",
      "Apps cannot contain dashboards or reports",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "Why should an analyst use 'Edit Interactions' on a report canvas when configuring charts?",
    [
      "To permanently delete unused visuals from the dataset.",
      "To customize or disable cross-filtering/cross-highlighting between specific visuals, preventing misleading partial charts",
      "To encrypt the .pbix file with password protection",
      "To convert a bar chart into a DAX measure",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "What essential elements should be included in a recruiter-ready GitHub portfolio repository for a Power BI capstone project?",
    [
      "Only the raw .pbix binary with no documentation.",
      "A clear README detailing the business question, data source, visual screenshots, DAX measures, key findings, and a link to the interactive dashboard",
      "Hardcoded database administrator credentials and connection strings",
      "A copy of the Windows operating system license",
    ],
    1
  ),
];

export const POWER_BI_DASHBOARDING_MODULE1_QUIZZES = {
  "t01-v01": PBB_INTRO,
  "t01-v02": PBB_CORE,
  "t01-v03": PBB_HANDS_ON,
  "t01-v04": PBB_PROJECT,
};

const DAX_INTRO = [
  q(
    "t02-v01-q1",
    "What does the acronym DAX stand for in Power BI?",
    [
      "Data Analysis Expressions",
      "Database Analytical XML",
      "Dynamic Aggregation Extension",
      "Data Automation eXecutable",
    ],
    0
  ),
  q(
    "t02-v01-q2",
    "How does DAX fundamentally differ from traditional Microsoft Excel worksheet formulas?",
    [
      "Excel operates on tables, while DAX operates exclusively on individual cell addresses (e.g., B4).",
      "Excel formulas reference coordinate cells, whereas DAX operates across entire columns, tables, and dynamic filter contexts.",
      "DAX cannot perform mathematical addition or division.",
      "DAX is only used for formatting font colors on visuals.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "What is the primary operational distinction between a Calculated Column and a DAX Measure?",
    [
      "Calculated columns compute dynamically at query time; measures are stored in memory.",
      "Calculated columns are evaluated row-by-row during data refresh and stored in RAM, while measures calculate on the fly under Filter Context without consuming storage.",
      "Measures can only be written in SQL, while calculated columns use DAX.",
      "Calculated columns cannot be used in slicers.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "According to established DAX syntax best practices, how should columns and measures be referenced in formulas?",
    [
      "Columns should be unqualified [ColumnName], and measures should be fully qualified TableName[MeasureName].",
      "Columns should always be fully qualified as TableName[ColumnName], and measures should be unqualified [MeasureName].",
      "Both columns and measures must always include the database IP address.",
      "Neither columns nor measures should use square brackets.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Which DAX aggregation function is designed to count the number of unique non-duplicate values in a column?",
    ["COUNT()", "COUNTROWS()", "DISTINCTCOUNT()", "SUM()"],
    2
  ),
  q(
    "t02-v01-q6",
    "Why is the DAX DIVIDE() function strictly recommended over the standard forward slash (/) operator in business reporting?",
    [
      "DIVIDE() executes 10 times faster on CPU hardware.",
      "DIVIDE() safely handles division by zero or empty values by returning BLANK or a fallback value, preventing visual error breakdowns.",
      "Forward slash division is unsupported in modern Power BI versions.",
      "DIVIDE() automatically multiplies the result by 100.",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "When should an analyst choose a Calculated Column over a DAX Measure?",
    [
      "For aggregating total sales across millions of rows.",
      "When the calculated result needs to be placed into a slicer, a chart axis, or a matrix row header.",
      "When creating time-intelligence period-over-period comparisons.",
      "To reduce model memory usage.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "What is the recommended organizational practice for managing explicit DAX measures in Power BI Desktop?",
    [
      "Scatter measures randomly across every imported dimension table.",
      "Store all measures inside the Date table as calculated columns.",
      "Create a dedicated empty table (e.g., _Measures) to centralize all explicit measures at the top of the Data pane.",
      "Keep all measures in an external notepad document only.",
    ],
    2
  ),
];

const DAX_CORE = [
  q(
    "t02-v02-q1",
    "What is the fundamental difference between Row Context and Filter Context in DAX?",
    [
      "Row context is evaluated on the cloud server, while filter context is evaluated on the client machine.",
      "Row context refers to the current row during iteration without automatic relationship filtering; Filter context refers to active filters determining which table rows are visible.",
      "Filter context only exists in calculated columns, while row context only exists in measures.",
      "Row context modifies data types, while filter context controls user access permissions.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "What occurs when a calculated column in a Customer table references SUM(Sales[Amount]) without wrapping it in CALCULATE?",
    [
      "The formula throws a syntax compilation error and refuses to save.",
      "Every row returns the grand total of all sales in the entire table because Row Context does not automatically filter related tables.",
      "It correctly calculates sales for each individual customer.",
      "It converts the Sales table into an Excel spreadsheet.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "What is 'Context Transition' in DAX evaluation mechanics?",
    [
      "Converting text strings into decimal numbers.",
      "The process triggered by CALCULATE that transforms the current Row Context into an equivalent Filter Context, filtering the data model by the row's attributes.",
      "Switching a dataset from Import Mode to DirectQuery Mode.",
      "Navigating from Power Query Editor back to the Report canvas.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "Why is the ALL() function commonly used inside CALCULATE as the denominator of a percentage-of-total measure?",
    [
      "It multiplies the numerator by 100 automatically.",
      "It strips away active slicers and visual filters from the target table or column, returning the unconditional grand total baseline.",
      "It enforces a strict 1-to-Many relationship between tables.",
      "It sorts categories in descending chronological order.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "When is it mandatory to use SUMX instead of the standard SUM function?",
    [
      "Whenever summing a single, existing physical column in an un-filtered table.",
      "When evaluating an expression row-by-row across multiple columns (e.g., Price * Quantity) before summing, or when aggregating across a filtered sub-table.",
      "When connecting to SQL Server databases via DirectQuery.",
      "SUMX is deprecated and SUM should always be used.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "Which DAX navigation function is used on the 'Many' side of an active relationship to fetch a scalar attribute from the related 'One' side table under row context?",
    ["RELATEDTABLE()", "RELATED()", "USERELATIONSHIP()", "VLOOKUP()"],
    1
  ),
  q(
    "t02-v02-q7",
    "How does SAMEPERIODLASTYEAR('Date'[Date]) differ from PREVIOUSYEAR('Date'[Date]) when evaluated in a quarterly or monthly visual context?",
    [
      "SAMEPERIODLASTYEAR dynamically shifts the exact current period (e.g., Q2 2024 to Q2 2023), whereas PREVIOUSYEAR returns the entire previous calendar year regardless of month/quarter.",
      "SAMEPERIODLASTYEAR only works on weekdays.",
      "PREVIOUSYEAR is an iterator function, while SAMEPERIODLASTYEAR is a scalar function.",
      "There is no functional difference; they are identical aliases.",
    ],
    0
  ),
  q(
    "t02-v02-q8",
    "What is the role of USERELATIONSHIP() inside a CALCULATE measure?",
    [
      "It permanently modifies the physical data model schema in Model View.",
      "It temporarily activates an inactive relationship between two tables exclusively for the evaluation of that specific measure.",
      "It merges two user accounts into a single security role.",
      "It creates a bi-directional cross-filter direction across all model tables.",
    ],
    1
  ),
];

const DAX_HANDS_ON = [
  q(
    "t02-v03-q1",
    "Why is it an enterprise architectural best practice to create a dedicated empty table (e.g., '_Measures') to store explicit DAX measures?",
    [
      "Power BI Desktop crashes if measures are authored inside transactional fact tables.",
      "It isolates and centralizes all model calculations at the top of the Data pane, streamlining maintenance and team collaboration.",
      "Dedicated measure tables automatically convert measures into calculated columns.",
      "A dedicated table reduces dataset RAM consumption by exactly 50%.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Which DAX measure syntax correctly computes Gross Profit Margin % while preventing divide-by-zero visual errors?",
    [
      "Margin % = [Gross Profit] / [Total Revenue]",
      "Margin % = DIVIDE([Gross Profit], [Total Revenue], 0)",
      "Margin % = CALCULATE([Gross Profit] / [Total Revenue])",
      "Margin % = SUMX('Sales', [Gross Profit] / [Total Revenue])",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "When calculating net revenue where each transaction line has an individual unit price, order quantity, and discount rate, why is SUMX preferred over SUM?",
    [
      "SUM cannot be used inside Power BI Desktop.",
      "SUM only aggregates a single physical column; SUMX iterates row-by-row evaluating multi-column arithmetic before summing the result.",
      "SUMX automatically converts numbers from USD to EUR.",
      "SUMX runs 100 times faster because it ignores model relationships.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "What is the primary role of the ALL() function in the measure: All Region Sales = CALCULATE([Total Revenue], ALL('Territory'[Region]))?",
    [
      "It filters the report to only include countries in Europe.",
      "It removes active visual and slicer filters from the Region column, returning the grand total baseline for percentage-of-total calculations.",
      "It sorts the territory table in ascending alphabetical order.",
      "It converts the Territory table into a Fact table.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "How can an analyst evaluate sales along an inactive secondary relationship (such as 'Sales'[ShipDateKey] to 'DimDate'[DateKey]) inside a specific DAX measure?",
    [
      "Duplicate the DimDate table in Power Query and create a second active relationship.",
      "Wrap the calculation inside CALCULATE([Total Revenue], USERELATIONSHIP('Sales'[ShipDateKey], 'DimDate'[DateKey])).",
      "Change the relationship cross-filter direction to 'Both'.",
      "Convert the model storage mode from Import to DirectQuery.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "Which DAX function dynamically shifts the current date context back by exactly one year across matching days, months, quarters, or years?",
    [
      "LASTYEAR('DimDate'[Date])",
      "SAMEPERIODLASTYEAR('DimDate'[Date])",
      "PREVIOUSMONTH('DimDate'[Date])",
      "DATESYTD('DimDate'[Date])",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "What is the function of the RELATED() function in the measure: SUMX('Sales', 'Sales'[Qty] * RELATED('Product'[StandardCost]))?",
    [
      "It fetches the corresponding cost value from the 'One' side Product dimension table during row-context iteration across the 'Many' side Sales table.",
      "It creates a bi-directional cross-filter between Sales and Product.",
      "It aggregates total product costs across all rows without iteration.",
      "It converts StandardCost from text to a currency integer.",
    ],
    0
  ),
  q(
    "t02-v03-q8",
    "In the RANKX formula: RANKX(ALL('Product'[Category]), [Total Revenue], , DESC, Dense), what does the 'Dense' parameter specify?",
    [
      "It compresses the underlying database memory by 10%.",
      "If multiple items tie for rank 1, the next distinct revenue value is assigned rank 2 (without skipping rank numbers).",
      "It skips rank values after ties (e.g., 1, 1, 3).",
      "It forces the ranking to only evaluate top-10 products.",
    ],
    1
  ),
];

const DAX_PROJECT = [
  q(
    "t02-v04-q1",
    "What core performance benefit is achieved by storing calculation results in local variables (VAR / RETURN) within a complex DAX measure?",
    [
      "The variable converts the entire data model from DirectQuery into Import Mode.",
      "The variable expression is evaluated exactly once in its initial context and cached as a constant, preventing redundant recalculations across nested conditions.",
      "Variables allow measures to be used as physical row headers in slicers.",
      "Variables permanently write the calculation results to the client hard drive.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "In the percentage-of-total measure: CALCULATE([Total Sales], ALL('Product'[Category])), what specific transformation does the ALL() modifier perform on the filter context?",
    [
      "It filters the Product table to only rows where Category is equal to 'All'.",
      "It removes all active visual coordinate and slicer filters from the Category column, providing an unfiltered denominator total across all categories.",
      "It converts the measure into a table iterator that steps row-by-row through the Product table.",
      "It creates a bi-directional cross-filter relationship between Sales and Product.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Why is the calculation SUMX('Sales', 'Sales'[OrderQty] * RELATED('Product'[StandardCost])) technically valid, whereas SUM('Sales'[OrderQty] * RELATED('Product'[StandardCost])) fails to compile?",
    [
      "SUM requires both columns to be located in the exact same physical table, whereas SUMX creates an in-memory SQL join.",
      "SUM only accepts a single physical column reference as its argument; SUMX evaluates an arbitrary multi-column row-context expression row-by-row before aggregating.",
      "RELATED() is an iterator function that cannot be wrapped inside any function other than SUMX.",
      "SUM cannot process numeric columns with decimals.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "What is the primary technical distinction between the ALL() and ALLEXCEPT() filter modifiers in DAX?",
    [
      "ALL removes filters from designated columns, while ALLEXCEPT clears filters from the entire table except for the specifically designated columns.",
      "ALLEXCEPT can only be evaluated inside Calculated Columns, while ALL is restricted to Measures.",
      "ALL creates a new physical table in RAM, whereas ALLEXCEPT deletes rows permanently.",
      "ALLEXCEPT converts dates into fiscal quarters, while ALL converts dates into calendar months.",
    ],
    0
  ),
  q(
    "t02-v04-q5",
    "In an e-commerce model where FactOrders connects to DimDate via OrderDateKey (active) and ShipDateKey (inactive), how can an analyst calculate revenue based on the shipping date?",
    [
      "Change the OrderDateKey relationship cross-filter direction to 'Both'.",
      "Duplicate the entire FactOrders table in Power Query to create a second table.",
      "Write CALCULATE([Total Revenue], USERELATIONSHIP(FactOrders[ShipDateKey], DimDate[DateKey])).",
      "Inactive relationships cannot be utilized in calculations.",
    ],
    2
  ),
  q(
    "t02-v04-q6",
    "What occurs when the DAX formula DIVIDE([Gross Profit], [Total Revenue], 0) encounters a visual row where [Total Revenue] is 0 or BLANK?",
    [
      "The entire visual canvas displays a red '#ERROR' card and stops rendering.",
      "The measure safely suppresses the arithmetic error and returns the fallback value 0 (or BLANK if omitted), ensuring clean report aesthetics.",
      "Power BI Desktop automatically shuts down to prevent data corruption.",
      "The calculation converts the result into positive infinity.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "Why does a contiguous, unbroken Date Dimension table marked as an official Date Table serve as a strict prerequisite for DAX Time Intelligence functions?",
    [
      "Without a continuous Date table, Power BI cannot connect to Microsoft SQL Server.",
      "Time intelligence algorithms rely on contiguous date sequences with zero missing calendar days to calculate shifts (SAMEPERIODLASTYEAR, DATEADD, TOTALYTD) accurately without data skew.",
      "The marked Date table automatically compresses transactional tables by 80%.",
      "Unbroken Date tables are only needed if the report uses Italian or French language settings.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "What is the key difference between SAMEPERIODLASTYEAR('DimDate'[Date]) and PREVIOUSYEAR('DimDate'[Date]) when evaluated inside a monthly matrix visual (e.g., March 2024)?",
    [
      "SAMEPERIODLASTYEAR shifts the exact corresponding month back one year (March 2023), whereas PREVIOUSYEAR returns all dates for the entire prior year (Jan 1 - Dec 31, 2023).",
      "SAMEPERIODLASTYEAR only functions on fiscal calendars, whereas PREVIOUSYEAR only works on calendar years.",
      "PREVIOUSYEAR is an iterator function, while SAMEPERIODLASTYEAR is a scalar function.",
      "There is no functional difference; both functions return identical date ranges in all contexts.",
    ],
    0
  ),
];

export const POWER_BI_DASHBOARDING_MODULE2_QUIZZES = {
  "t02-v01": DAX_INTRO,
  "t02-v02": DAX_CORE,
  "t02-v03": DAX_HANDS_ON,
  "t02-v04": DAX_PROJECT,
};

const DM_INTRO = [
  q(
    "t03-v01-q1",
    "What is the primary role of a Conceptual Data Model in database and analytics system design?",
    [
      "To define database-specific data types such as VARCHAR(255) and BIGINT",
      "To define high-level business entities and their relationships without technical column names, keys, or DBMS constraints",
      "To create physical indexes and partition specs in the storage engine",
      "To execute SQL queries against relational tables",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "How does a Fact Table differ from a Dimension Table in dimensional modelling?",
    [
      "Fact tables contain descriptive category text, while dimension tables store quantitative metrics",
      "Fact tables store numerical observations/measurements and foreign keys, while dimension tables store descriptive attributes (context)",
      "Fact tables only exist in SQLite databases, while dimension tables exist in Power BI",
      "Fact tables always have fewer rows than dimension tables",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "Why is a Star Schema architecture preferred over a single denormalized giant flat table in Power BI?",
    [
      "Flat tables cannot be imported into Power BI Desktop",
      "Star schemas separate numeric facts from descriptive dimensions, optimizing VertiPaq columnar compression, speeding queries, and simplifying DAX",
      "Flat tables require an Enterprise Gateway, whereas star schemas run without one",
      "Star schemas eliminate the need for primary or foreign keys",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "What structural characteristic defines a Snowflake Schema compared to a Star Schema?",
    [
      "Snowflake schemas store all descriptive dimensions in a single denormalized table",
      "Snowflake schemas partially normalize dimension tables into hierarchical sub-tables (e.g., Product joins Subcategory joins Category)",
      "Snowflake schemas cannot have fact tables",
      "Snowflake schemas only connect to Snowflake cloud data warehouses",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "In Power BI Desktop Model View, what is the recommended cross-filter direction between a Dimension table and a Fact table?",
    [
      "Both (Bi-directional)",
      "Single (filtering flows from the 'One' Dimension side down to the 'Many' Fact side)",
      "Reverse (filtering flows from the Fact table up to the Dimension table)",
      "Inactive",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "What is a 'Factless Fact Table' in dimensional data modeling?",
    [
      "A table containing incorrect or unverified data",
      "A table that contains only dimension keys without numeric measure columns, used to record events or serve as a bridge table",
      "A calculated table that contains only DAX measure expressions",
      "An Excel spreadsheet with no header rows",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "How does a Type 2 Slowly Changing Dimension (SCD) handle historical attribute updates?",
    [
      "It permanently overwrites the old value with the new value, erasing historical context",
      "It inserts a new version row with a surrogate key, StartDate, EndDate, and an IsCurrent flag, preserving history",
      "It deletes all historical fact records related to that entity",
      "It converts the dimension table into a DirectQuery source",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "What technique allows an analyst to dynamically activate a secondary, inactive date relationship in a specific DAX measure?",
    [
      "Creating a bi-directional cross-filter relationship",
      "Wrapping the calculation in CALCULATE() combined with USERELATIONSHIP()",
      "Duplicating the Fact table in Power Query",
      "Converting the model into a Snowflake schema",
    ],
    1
  ),
];

const DM_CORE = [
  q(
    "t03-v02-q1",
    "Why is declaring the 'Grain' of a fact table considered the most critical early step in dimensional modeling?",
    [
      "Because it determines whether Power BI Desktop can run in 64-bit mode.",
      "Because the grain establishes what a single fact row represents, preventing double-counting and determining which dimensions can legally attach.",
      "Because it automatically writes all DAX measures in Power Query.",
      "Because declaring the grain converts snowflake schemas into SQL relational databases.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "What is the primary operational distinction between a Star Schema and a Snowflake Schema in an enterprise analytical data warehouse?",
    [
      "Star schemas only work with Microsoft Excel, whereas snowflake schemas require cloud databases.",
      "Star schemas maintain denormalized dimension tables with single-hop joins to facts, while snowflake schemas normalize dimensions into multi-hop sub-tables.",
      "Snowflake schemas completely eliminate fact tables from the semantic model.",
      "Star schemas cannot support numeric measures or DAX calculations.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "Why are system-generated integer Surrogate Keys strongly recommended over operational Natural Keys for dimension primary keys?",
    [
      "They decouple the data warehouse from operational source code changes, buffer against key recycling, and optimize columnar VertiPaq compression.",
      "They eliminate the need for Fact tables in the Power BI semantic model.",
      "Natural keys cannot be imported into Power BI Desktop.",
      "Surrogate keys force all relationships to be bi-directional.",
    ],
    0
  ),
  q(
    "t03-v02-q4",
    "In a retail model, what dimensional modeling technique is used to consolidate scattered, low-cardinality flags (e.g., Payment Method, Delivery Status, Promo Flag) from the fact table?",
    ["Snowflake Decomposition", "Junk Dimension", "Accumulating Snapshot", "Degenerate Normalization"],
    1
  ),
  q(
    "t03-v02-q5",
    "How does a Type 2 Slowly Changing Dimension (SCD) accurately preserve historical reporting context when an entity's attribute changes?",
    [
      "It permanently overwrites the existing row, updating historical fact rows to reflect the new state.",
      "It inserts a new dimension row with a new surrogate key, validity dates, and an active indicator, leaving past fact records attached to the previous profile.",
      "It drops the dimension table and reloads from scratch.",
      "It converts the fact table from Import Mode to DirectQuery Mode.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "What risk arises when modelers enable Bi-directional Cross-Filtering ('Both') across all relationships in a Star Schema by default?",
    [
      "Power BI Desktop uninstalls automatically.",
      "It creates ambiguous filter propagation paths, circular relationship loops, and significant query performance penalties.",
      "It converts all DAX measures into static text strings.",
      "It forces the data model to use only DirectQuery mode.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "When a single dimension table fulfills multiple roles against a fact table (e.g., DimDate serving as OrderDate and ShipDate), how is this managed in Power BI without duplicating physical tables?",
    [
      "By creating two active relationships between the tables.",
      "By setting one relationship as active and secondary relationships as inactive, activating them on demand via CALCULATE(..., USERELATIONSHIP()).",
      "By converting the model into a Snowflake schema.",
      "By deleting the ShipDate column from the Fact table.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "In Dynamic Row-Level Security (RLS), how does Power BI restrict data visibility for an individual signed-in user?",
    [
      "By creating a separate PBIX file for every single employee.",
      "By evaluating a DAX filter expression like [UserEmail] = USERPRINCIPALNAME() against a security mapping table linked to the data model.",
      "By disabling all visual slicers on the report canvas.",
      "By converting all table columns into whole numbers.",
    ],
    1
  ),
];

const DM_HANDS_ON = [
  q(
    "t03-v03-q1",
    "When extracting a Dim_Customer dimension table from a flat staging query in Power Query, which sequence of transformations produces a clean, normalized table?",
    [
      "Group By CustomerID -> Transpose Columns -> Pivot Table",
      "Reference staging query -> Select customer columns -> Remove Other Columns -> Remove Duplicates -> Add Index Column (Surrogate Key)",
      "Merge staging query with Fact_Sales -> Unpivot all columns -> Change data type to text",
      "Duplicate query -> Sort descending -> Replace errors with zeros",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "Why is it best practice to uncheck 'Enable Load' on intermediate staging and reference queries in Power Query?",
    [
      "It permanently deletes the transformation logic from the Power Query M engine.",
      "It prevents the staging table from loading into report memory, reducing VertiPaq RAM consumption while keeping upstream transformation steps intact.",
      "It forces the queries to execute using DirectQuery storage mode.",
      "It converts the staging query into a calculated DAX table.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Power BI Desktop Model View, what visual indicator confirms an inactive relationship between two tables, and how is it utilized in calculations?",
    [
      "A red solid line; it is activated by right-clicking the visual.",
      "A dashed line; it is activated dynamically inside specific DAX measures using CALCULATE(..., USERELATIONSHIP()).",
      "A padlock icon; it can never be used in any formula.",
      "A wavy green line; it only operates when bi-directional filtering is enabled.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "When modeling a Many-to-Many association between Customers and Bank Accounts, what modeling pattern resolves ambiguity and avoids double-counting transaction metrics?",
    [
      "Setting the relationship to Many-to-Many (*:*) with Bi-directional cross-filtering.",
      "Introducing an intermediate Bridge Table containing unique CustomerID and AccountID key pairs with two One-to-Many relationships.",
      "Merging the Account table directly into the Customer table in Power Query.",
      "Converting the entire data model into a Snowflake schema with four sub-dimensions.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "Why must an analyst configure 'Sort by Column' on MonthName by MonthNum in a Dim_Date table?",
    [
      "To ensure MonthName is compressed using run-length encoding in VertiPaq.",
      "To prevent chart visuals from sorting month names in alphabetical order ('April, August, December...') rather than calendar order ('January, February, March...').",
      "Because Power BI throws an error if two date columns exist in the same table.",
      "To convert the Date table into an official Fiscal calendar.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In the VertiPaq storage engine, why does splitting a combined 'OrderDateTime' column into separate 'OrderDate' and 'OrderTime' columns significantly reduce model size?",
    [
      "It converts text strings into floating-point numbers.",
      "It drastically reduces the column cardinality (distinct values) in the dictionary, allowing much higher compression ratios.",
      "VertiPaq cannot store timestamps longer than 8 characters.",
      "Splitting columns automatically deletes old historical records.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "Which DAX expression implements Dynamic Row-Level Security (RLS) by matching the authenticated user's email against a security table?",
    [
      "[UserEmail] = USERNAME()",
      "[UserEmail] = USERPRINCIPALNAME()",
      "[Role] = CURRENTUSER()",
      "CALCULATE([UserEmail], ALL(Users))",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "What happens if the relationship between a Dynamic RLS security mapping table and the Fact table is configured with Single cross-filter direction pointing away from the Fact table?",
    [
      "The user is granted full administrator access to all rows.",
      "The security filter fails to propagate to the Fact table, leaving transactional rows un-filtered or throwing an error.",
      "Power BI automatically converts the relationship to DirectQuery mode.",
      "All visuals on the canvas convert into pie charts.",
    ],
    1
  ),
];

const DM_PROJECT = [
  q(
    "t03-v04-q1",
    "Why is declaring the exact 'Grain' of a fact table the foundational prerequisite in dimensional modeling?",
    [
      "Because it automatically writes all DAX measures in Power Query.",
      "Because establishing what an individual fact row represents prevents double-counting and dictates which dimensions can legally connect.",
      "Because it forces Power BI Desktop to switch from Import Mode to DirectQuery Mode.",
      "Because declaring the grain converts snowflake schemas into SQL relational databases.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "In an enterprise multi-fact semantic model (e.g., FactSales and FactBudget), how should the two fact tables be connected?",
    [
      "Direct 1-to-1 relationship with bi-directional cross-filtering.",
      "They should never join directly to each other; they connect exclusively through shared, conformed dimension tables.",
      "By merging the two tables into a single giant flat table in Power Query.",
      "Direct Many-to-Many (*:*) relationship with security filtering enabled.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "What is the primary operational distinction between a Transaction Fact Table and a Periodic Snapshot Fact Table?",
    [
      "Transaction facts are semi-additive, while periodic snapshots are non-additive.",
      "Transaction facts record discrete events and are fully additive; periodic snapshots record status/balances at regular intervals and are semi-additive.",
      "Transaction facts only contain text, while periodic snapshots contain integers.",
      "Periodic snapshot tables cannot contain date keys.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "How does a Type 2 Slowly Changing Dimension (SCD) accurately preserve historical reporting context when an entity attribute changes?",
    [
      "It permanently overwrites the existing row, updating past historical transactions to the new value.",
      "It inserts a new row with a new surrogate key, validity date timestamps (StartDate, EndDate), and an active indicator.",
      "It deletes all past fact transactions associated with that customer.",
      "It converts the dimension table into an Excel worksheet.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "Why is an intermediate Bridge Table used to resolve Many-to-Many associations between dimensions and facts?",
    [
      "It compresses the underlying database by exactly 50%.",
      "It normalizes the relationship into two distinct 1-to-Many relationships, avoiding Cartesian fanout and metric duplication.",
      "It forces all Power BI visuals to display data in dark mode.",
      "Bridge tables are required to enable DirectQuery mode.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "Why does splitting a combined 'TransactionDateTime' column into separate 'Date' and 'Time' columns significantly optimize Power BI's VertiPaq engine?",
    [
      "VertiPaq cannot store text strings longer than 10 characters.",
      "It drastically reduces the column cardinality (distinct dictionary entries), maximizing columnar compression and shrinking RAM usage.",
      "It automatically converts the table into a Snowflake schema.",
      "Splitting columns automatically deletes old historical records.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "In a Star Schema with role-playing dates (Order Date, Ship Date), how should the secondary date relationship be managed in Power BI?",
    [
      "By setting both relationships to Active with Bi-directional cross-filtering.",
      "By keeping the secondary relationship Inactive (dashed line) and activating it dynamically in DAX via CALCULATE(..., USERELATIONSHIP()).",
      "By deleting the Ship Date column from the fact table.",
      "By converting the semantic model into a flat table.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "What is the recommended cross-filter direction between a Dimension table and a Fact table in an enterprise Star Schema?",
    [
      "Both (Bi-directional cross-filtering across all tables).",
      "Single (filtering flows strictly from the 'One' dimension side down to the 'Many' fact side).",
      "Inactive for all relationships.",
      "Reverse (filtering flows strictly from Fact to Dimension).",
    ],
    1
  ),
];

export const POWER_BI_DASHBOARDING_MODULE3_QUIZZES = {
  "t03-v01": DM_INTRO,
  "t03-v02": DM_CORE,
  "t03-v03": DM_HANDS_ON,
  "t03-v04": DM_PROJECT,
};

const VF_INTRO = [
  q(
    "t04-v01-q1",
    "What is the fundamental behavioral difference between Cross-Filtering and Cross-Highlighting in Power BI?",
    [
      "Cross-filtering changes font colors, while cross-highlighting changes chart backgrounds.",
      "Cross-filtering removes non-matching data entirely, while cross-highlighting retains all data points but dims unselected portions.",
      "Cross-highlighting is only available for Line charts, while cross-filtering is only for Cards.",
      "Cross-filtering operates exclusively in the Power Query Editor.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "In the Power BI Filter Pane, which filter scope applies a condition across every single page in the entire report?",
    [
      "Filters on this visual",
      "Filters on this page",
      "Filters on all pages (Report-level filter)",
      "Cross-drill filters",
    ],
    2
  ),
  q(
    "t04-v01-q3",
    "Why is a horizontal Bar Chart often preferred over a vertical Column Chart when presenting category comparisons?",
    [
      "Bar charts execute 50% faster in DAX calculations.",
      "Bar charts accommodate long categorical text labels (e.g., product names or URLs) without requiring awkward tilt or truncation.",
      "Column charts cannot display negative numbers.",
      "Bar charts automatically create drillthrough navigation pages.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "What feature allows report authors to prevent a specific chart from reacting when users click elements in another visual?",
    [
      "Row-Level Security (RLS)",
      "Edit Interactions (setting the interaction icon to 'None')",
      "DAX Calculated Columns",
      "Power Query Unpivot",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "What distinguishes an on-canvas Slicer from the dockable Filter Pane?",
    [
      "Slicers can only filter date columns, while the Filter pane only filters text.",
      "Slicers sit directly on the report canvas for interactive user filtering, while the Filter pane is a collapsible panel for developer configuration.",
      "Slicers cannot be synchronized across multiple pages.",
      "The Filter pane requires a dedicated SQL database connection.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "Which filter condition type allows an analyst to dynamically display only the top 5 products generating the highest revenue?",
    [
      "Basic Filtering",
      "Relative Date Filtering",
      "Top N Filtering (visual-level filter)",
      "URL Parameter Filtering",
    ],
    2
  ),
  q(
    "t04-v01-q7",
    "When setting up a target Drillthrough page in Power BI Desktop, what element is automatically created when a field is placed into the Drillthrough filters well?",
    [
      "A 3D Pie Chart",
      "A navigable Back button to return to the original report page",
      "A new SQL table in the semantic model",
      "An automated email subscription",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "What visual control is recommended when users must track a single critical KPI against a defined numerical goal with color status?",
    ["Scatter Plot", "KPI Visual or Radial Gauge", "100% Stacked Bar Chart", "Treemap"],
    1
  ),
];

const VF_CORE = [
  q(
    "t04-v02-q1",
    "When configuring 'Edit Interactions' in Power BI Desktop, what is the primary operational difference between the 'Filter' and 'Highlight' options?",
    [
      "Filter changes font color to black; Highlight changes background to yellow.",
      "Filter removes unselected rows entirely and recalculates visual axes; Highlight keeps all bars but dims unselected segments to show proportion.",
      "Filter only works on matrix tables; Highlight only works on slicers.",
      "There is no functional difference; both options produce identical visual queries.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "In an executive dashboard, why should an analyst set the interaction on high-level KPI target cards to 'None' when users click category charts?",
    [
      "Because KPI cards crash if cross-filtering is applied.",
      "To prevent overall company-wide targets and gross revenue benchmarks from being unintentionally fragmented into category sub-totals.",
      "To convert the KPI card into a pie chart automatically.",
      "Because 'None' speeds up Power Query ETL data loading.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "In the 'Sync Slicers' pane (View > Sync slicers), what is the distinct function of the 'Visible' checkbox versus the 'Sync' checkbox?",
    [
      "'Sync' controls data types; 'Visible' controls font size.",
      "'Sync' applies the filter selection across designated pages; 'Visible' determines whether the slicer visual is rendered on that page.",
      "'Visible' requires a Power BI Pro license, whereas 'Sync' is free.",
      "'Sync' only works on DirectQuery models; 'Visible' only works on Import mode.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "How do filters from different levels (e.g., Report-level filter and Visual-level filter) combine during visual evaluation?",
    [
      "They combine using logical OR (either condition can be satisfied).",
      "They combine using logical AND (intersection: rows must satisfy all active filter levels).",
      "The Visual-level filter permanently deletes the Report-level filter.",
      "Slicers override and cancel all background Filter pane rules.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "What visual design problem arises when an analyst places 8 vertical list slicers directly onto a single report canvas?",
    [
      "It consumes excessive canvas real estate and degrades performance by issuing multiple concurrent storage engine queries.",
      "Power BI Desktop automatically shuts down after 5 slicers.",
      "Slicers convert all calculated measures into integers.",
      "It converts the data model into a Snowflake schema.",
    ],
    0
  ),
  q(
    "t04-v02-q6",
    "Which type of filter condition is specifically designed to isolate and display only the top 10 most profitable customers by measure value?",
    [
      "Relative Date Filtering",
      "Basic Filtering",
      "Top N Filtering (configured in Visual-level filters)",
      "Advanced Text Filtering",
    ],
    2
  ),
  q(
    "t04-v02-q7",
    "What is the recommended visual layout pattern for executive dashboard design based on human eye-tracking studies?",
    [
      "Place detailed data tables at the top-left, and summary KPI cards in the bottom-right.",
      "Follow an F/Z scanning layout: place critical KPI summary cards across the top-left, trends in the center, and granular details below.",
      "Fill the entire canvas with 3D pie charts in random positions.",
      "Place all chart visuals on drillthrough pages only.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "How does 'Edit Interactions' differ from 'Filter Pane' locking?",
    [
      "Edit Interactions dictates visual-to-visual communication on canvas clicks; Filter Pane locking prevents consumers from altering developer-defined background rules.",
      "Edit Interactions is only available in Power BI Service; Filter Pane locking is only in Desktop.",
      "They are identical settings located in the same menu.",
      "Edit Interactions controls data source refresh schedules.",
    ],
    0
  ),
];

const VF_HANDS_ON = [
  q(
    "t04-v03-q1",
    "When configuring 'Edit Interactions' between an on-canvas Bar Chart and a high-level Total Revenue KPI Card, which interaction setting should be applied to the KPI Card to preserve corporate targets?",
    ["Filter", "Highlight", "None", "Drillthrough"],
    2
  ),
  q(
    "t04-v03-q2",
    "In the Sync Slicers pane (View > Sync slicers), what is the primary benefit of checking the 'Sync' box for Page 2 while leaving the 'Visible' box unchecked?",
    [
      "It permanently deletes the slicer from the data model.",
      "It applies the filter selections made on Page 1 to Page 2 without consuming valuable canvas screen space on Page 2.",
      "It converts the slicer into a DAX calculated measure.",
      "It converts the slicer into a 3D pie chart.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "Why is a horizontal Bar Chart recommended over a vertical Column Chart when presenting category rankings with long descriptive text labels?",
    [
      "Bar charts execute 50% faster in VertiPaq in-memory storage.",
      "Horizontal bar charts display lengthy category text horizontally without requiring diagonal tilt, truncation, or awkward scrolling.",
      "Column charts cannot display positive values.",
      "Bar charts automatically create SQL database tables.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "Which filter type in the Filter Pane allows an analyst to dynamically restrict a table visual to display only the top 10 customers generating the highest gross profit?",
    [
      "Basic filtering",
      "Relative Date filtering",
      "Top N filtering (configured on 'Filters on this visual')",
      "Advanced text predicate filtering",
    ],
    2
  ),
  q(
    "t04-v03-q5",
    "What happens automatically when an analyst drags a dimensional field into the 'Drillthrough fields' well of a new report tab?",
    [
      "The entire report is published to the public web.",
      "Power BI automatically creates a navigable 'Back' button in the upper-left corner of the target canvas.",
      "All relationships in Model View are changed to bi-directional.",
      "All slicers on the page are locked permanently.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "When applying Conditional Formatting 'Rules' to a profit margin column, why is setting explicit numerical ranges (e.g., < 0 for Red, >= 0.15 for Green) preferred over automatic color gradients?",
    [
      "Power BI does not support color gradients.",
      "Explicit rules provide clear, unambiguous business status thresholds (Alert, Warning, Target) rather than arbitrary shades of color.",
      "Rules force the report to use DirectQuery storage mode.",
      "Gradients cause severe memory leaks in the browser.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "What is the difference between 'Locking' a filter card in the Filter Pane and 'Hiding' it?",
    [
      "Locking disables filtering; Hiding enables filtering.",
      "Locking prevents report viewers from modifying the filter condition; Hiding conceals the filter card entirely from the viewer's pane.",
      "Locking only works in Power BI Desktop; Hiding only works on smartphones.",
      "There is no difference; both options delete the filter.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "How does 'Highlight' interaction mode differ from 'Filter' interaction mode when clicking a category in a source visual?",
    [
      "Highlight changes the chart title to bold; Filter changes the background color.",
      "Highlight keeps all original baseline bars but dims unselected portions to show proportional share, while Filter completely removes unselected rows and rescales axes.",
      "Highlight only works on matrix tables; Filter only works on cards.",
      "Highlight permanently deletes unselected records from the underlying semantic model.",
    ],
    1
  ),
];

const VF_PROJECT = [
  q(
    "t04-v04-q1",
    "According to executive eye-tracking research (the F/Z scanning pattern), where should primary corporate KPI cards be positioned on an enterprise Power BI dashboard?",
    [
      "In the bottom-right corner as a final concluding note",
      "Across the top-left header band to answer 'What is the number?' immediately upon glance",
      "Hidden inside a right-click tooltip page only",
      "Scattered randomly across the canvas to maximize visual variety",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "When configuring 'Edit Interactions' on a report page, what is the primary operational distinction between 'Filter' and 'Highlight'?",
    [
      "Filter changes the font color; Highlight adds a colored border around the chart",
      "Filter completely discards non-matching rows and rescales axes; Highlight retains the full baseline but dims unselected portions to show proportional share",
      "Filter only functions on slicers; Highlight only functions on matrix grids",
      "There is no difference; both options generate identical DAX storage engine queries",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "Why is it best practice to set the interaction icon to 'None' for high-level company target KPI cards when category charts are clicked?",
    [
      "Because KPI cards crash if cross-filtering is applied",
      "To prevent overall corporate revenue benchmarks and annual targets from being fragmented into misleading category sub-totals",
      "To convert the KPI card into an Excel spreadsheet automatically",
      "Because 'None' interaction deletes unselected records from the underlying semantic model",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "In the 'Sync Slicers' pane (View > Sync slicers), what is the specific architectural advantage of checking 'Sync' while leaving 'Visible' unchecked for a report tab?",
    [
      "It permanently removes the slicer from the Power BI model",
      "It applies the filter selection to that tab's visuals without cluttering the canvas with an unnecessary slicer visual",
      "It converts the slicer into a DAX measure",
      "It forces the report to use DirectQuery storage mode",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Why are horizontal Clustered Bar Charts recommended over vertical Column Charts when comparing product subcategories or web URLs?",
    [
      "Bar charts execute 50% faster in VertiPaq in-memory storage",
      "Horizontal bars provide natural left-to-right reading room for long text labels, avoiding diagonal tilt, truncation, and awkward scrolling",
      "Vertical column charts cannot display positive numerical values",
      "Bar charts automatically generate drillthrough destination pages",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "Which type of filter condition in Power BI allows report authors to dynamically restrict a visual to display only the top 5 most profitable customers by measure value?",
    [
      "Basic Filtering",
      "Relative Date Filtering",
      "Top N Filtering (configured in Visual-level filters)",
      "URL Parameter Filtering",
    ],
    2
  ),
  q(
    "t04-v04-q7",
    "What diagnostic information does the Power BI Performance Analyzer (View > Performance Analyzer) provide for each visual on a canvas?",
    [
      "Total number of website visits and user IP addresses",
      "Exact millisecond breakdowns for DAX Query execution, Visual Display browser rendering, and Other thread overhead",
      "The monetary cost of running Microsoft Azure cloud servers",
      "Automated Python syntax error corrections",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "Why is adding 'Apply all slicers' and 'Clear all slicers' buttons recommended for complex dashboards with multiple filters?",
    [
      "It converts the semantic model from Import mode to DirectQuery mode",
      "It allows users to configure multiple filter selections before firing a single query batch, reducing unnecessary visual queries and improving responsiveness",
      "It automatically changes all chart visuals to high-contrast dark mode",
      "It prevents users from taking screenshots of the dashboard",
    ],
    1
  ),
];

export const POWER_BI_DASHBOARDING_MODULE4_QUIZZES = {
  "t04-v01": VF_INTRO,
  "t04-v02": VF_CORE,
  "t04-v03": VF_HANDS_ON,
  "t04-v04": VF_PROJECT,
};

const LD_INTRO = [
  q(
    "t05-v01-q1",
    "What is the primary operational distinction between a Pure Streaming semantic model and a Push semantic model in Power BI?",
    [
      "A Pure Streaming model stores data in an on-premises SQL Server, whereas a Push model stores data in Excel.",
      "A Pure Streaming model caches data temporarily in-memory for 1 hour without report building, whereas a Push model writes to a database allowing reports and full DAX.",
      "A Push model only works on mobile devices, while a Pure Streaming model only works in Power BI Desktop.",
      "There is no difference; both models retain permanent historical data for over 10 years.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "Where can a Power BI Dashboard be authored and designed?",
    [
      "Exclusively in Power BI Desktop on Windows",
      "In Microsoft Excel using the Power Pivot add-in",
      "Exclusively in the Power BI Service (cloud SaaS portal at app.powerbi.com)",
      "On Power BI Mobile apps for iOS and Android",
    ],
    2
  ),
  q(
    "t05-v01-q3",
    "How does 'Change Detection' Automatic Page Refresh (APR) differ from 'Fixed Interval' APR in DirectQuery reports?",
    [
      "Change Detection refreshes only when a nominated measure changes, whereas Fixed Interval executes queries on a blind timer cadence.",
      "Change Detection deletes the underlying database tables, whereas Fixed Interval creates backups.",
      "Fixed Interval is only available on dedicated capacity, while Change Detection is available on free licenses.",
      "Change Detection is restricted to Import mode datasets.",
    ],
    0
  ),
  q(
    "t05-v01-q4",
    "On which visual types can Power BI Data Alerts be configured in the Power BI Service?",
    [
      "Multi-column Matrix tables, Treemaps, and Waterfall charts",
      "Dashboard tiles displaying single numeric values: Cards, Gauges, and KPI tiles",
      "Any report visual displayed in Power BI Desktop",
      "Slicers and filter panes exclusively",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "What happens if an entire report page is pinned to a dashboard using the 'Pin Live Page' feature when push data arrives?",
    [
      "The live page visuals update immediately with smooth streaming animations.",
      "The live page tiles do NOT update automatically in real-time; the user must manually click Refresh to see new data.",
      "The source report is permanently deleted from the workspace.",
      "Power BI automatically converts the dataset to a PubNub feed.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "What is the standard maximum ingestion rate for the Power BI Push Dataset REST API?",
    [
      "1 request per day and 500 total rows",
      "120 POST requests per minute per dataset, up to 10,000 rows per request, and 1,000,000 rows per hour",
      "Unlimited requests with zero throughput constraints",
      "50 MB per second per user",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "What is the primary role of Azure Stream Analytics (ASA) when placed between IoT data sources and Power BI?",
    [
      "To convert Power BI dashboards into printable PDF memos",
      "To perform real-time windowed aggregations, filtering, and anomaly detection, reducing event volume before sending to Power BI",
      "To manage user workspace login passwords",
      "To host Excel files on OneDrive for Business",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "According to Microsoft's official architecture roadmap, what technology is recommended for new enterprise real-time analytics projects?",
    [
      "Microsoft Access 2003 via ODBC",
      "Real-Time Intelligence in Microsoft Fabric (Eventstreams, Eventhouses with KQL, and Activator)",
      "Power BI Desktop XMLA endpoints only",
      "Publish to Web public URLs",
    ],
    1
  ),
];

const LD_CORE = [
  q(
    "t05-v02-q1",
    "What is the primary architectural limitation of a Pure Streaming semantic model in Power BI compared to a Push model?",
    [
      "Pure Streaming models only support Microsoft Excel workbooks.",
      "Pure Streaming models store data only in an in-memory 1-hour cache, meaning they do not support report building, DAX calculations, or cross-filtering.",
      "Pure Streaming models cannot display data on dashboard tiles.",
      "Pure Streaming models require an on-premises Enterprise Gateway.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "What happens when a Push Dataset reaches its maximum storage limit of 5,000,000 rows without basicFIFO enabled?",
    [
      "The dataset automatically upgrades to Microsoft Fabric capacity.",
      "The REST API begins rejecting new POST requests with error responses until older records are programmatically cleared.",
      "Power BI automatically converts the dataset into a DirectQuery connection.",
      "All historical dashboard tiles are permanently deleted.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "In a Power BI Push Dataset definition, what is the role of setting the parameter 'defaultRetentionPolicy: basicFIFO'?",
    [
      "It compresses all incoming data using columnar VertiPaq encoding.",
      "It automatically evicts the oldest records to maintain a moving rolling window of the most recent 200,000 rows.",
      "It encrypts telemetry data using Azure Key Vault.",
      "It restricts dashboard access to licensed Pro users only.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "How does 'Change Detection' Automatic Page Refresh (APR) optimize database performance compared to 'Fixed Interval' APR in DirectQuery reports?",
    [
      "Change Detection runs all queries on the client browser CPU rather than the database.",
      "Change Detection executes a single lightweight polling query (e.g., MAX timestamp) and only refreshes on-canvas visuals when the measure value changes.",
      "Change Detection converts DirectQuery tables into imported parquet files.",
      "Change Detection disables cross-filtering across all report pages.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "What is the standard ingestion rate limit enforced on the Power BI Push Dataset REST API?",
    [
      "10 requests per second and 100 total rows per hour",
      "120 POST requests per minute per dataset, up to 10,000 rows per request, and 1,000,000 rows per hour",
      "Unlimited requests with zero throughput constraints",
      "50 MB per minute per capacity node",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "Which windowing function in Azure Stream Analytics (ASA) segments streaming data into non-overlapping, contiguous time intervals of fixed duration?",
    ["Sliding Window", "Tumbling Window", "Hopping Window", "Session Window"],
    1
  ),
  q(
    "t05-v02-q7",
    "Why is 'Pin Live Page' discouraged when building dashboards intended for automatic real-time streaming updates?",
    [
      "Live report pages cannot be pinned to Power BI dashboards.",
      "Live page tiles do not automatically update in real-time when streaming data arrives; users must manually click Refresh.",
      "Pinning a live page converts all DirectQuery models into CSV exports.",
      "Live pages can only be viewed in Power BI Desktop.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "According to Microsoft's architectural roadmap, what unified capability in Microsoft Fabric replaces legacy Power BI streaming datasets?",
    [
      "Power BI Embedded Playground",
      "Real-Time Intelligence (Eventstreams, KQL Eventhouses, Real-Time Dashboards, and Data Activator)",
      "Azure Synapse SQL Serverless On-Demand Pools",
      "Excel Power Pivot Data Feeds",
    ],
    1
  ),
];

const LD_HANDS_ON = [
  q(
    "t05-v03-q1",
    "When creating a new API streaming dataset in Power BI Service, what essential technical capability is unlocked by toggling 'Historic data analysis' to ON?",
    [
      "It automatically switches the storage engine to pub-sub DirectQuery mode.",
      "It creates a permanent cloud database that stores arriving records, enabling report authoring, DAX measures, and historical trend analysis.",
      "It encrypts telemetry payloads using TLS 1.3 security tokens.",
      "It limits dataset storage to a maximum of 5,000 rows.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "What is the maximum ingestion rate limit enforced on the Power BI Push Dataset REST API?",
    [
      "10 requests per second and 500 total rows per hour.",
      "120 POST requests per minute per dataset, up to 10,000 rows per request, and 1,000,000 rows per hour.",
      "Unlimited requests with zero throughput constraints on dedicated capacity.",
      "1 request per minute per workspace.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "When configuring a real-time Line Chart streaming tile on a Power BI Dashboard, what setting determines how much continuous historical data appears on the screen?",
    [
      "The 'Edit Interactions' filter matrix well.",
      "The 'Time window to display' setting (e.g., last 5, 10, or 30 minutes).",
      "The DirectQuery connection string timeout parameter.",
      "The DAX CALCULATE sliding window measure.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "In Power BI Desktop, how does 'Change Detection' Automatic Page Refresh (APR) differ from 'Fixed Interval' APR in DirectQuery reports?",
    [
      "Change Detection runs all visual queries on client RAM rather than the source database.",
      "Change Detection executes a single lightweight polling measure (e.g., MAX timestamp) and only refreshes on-canvas visuals when that value changes.",
      "Change Detection is only supported on Excel files stored in OneDrive.",
      "Fixed Interval APR is limited to Pro licenses, while Change Detection is completely free on Desktop.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "On which visual types can Power BI Data Alerts be authored in the Power BI Service?",
    [
      "Matrix tables, Treemaps, and Waterfall breakdown bridges.",
      "Single-value KPI tiles pinned to a dashboard: Cards, Gauges, and KPI visuals.",
      "Any on-canvas visual displayed inside Power BI Desktop.",
      "Slicers and filter panes exclusively.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "Why is 'Pin Live Page' discouraged when building dashboards that require automated real-time visual updates?",
    [
      "Live report pages cannot be pinned to dashboards.",
      "Live page tiles do not update automatically in real-time when push streaming data arrives; users must manually click Refresh.",
      "Pinning a live page permanently deletes the underlying semantic model.",
      "Live pages can only be viewed in mobile layout view.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "What is the recommended design pattern to prevent high-frequency IoT streaming telemetry (e.g., 2,000 events/sec) from exceeding Power BI REST API limits?",
    [
      "Send all 2,000 events directly to Power BI using multiple threads.",
      "Use Azure Stream Analytics (ASA) to perform windowed tumbling aggregations (e.g., 1-minute averages) before streaming to Power BI.",
      "Disable TLS security encryption on the push endpoint.",
      "Convert the dataset into an on-premises CSV flat file.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "What enterprise technology is Microsoft standardizing as the replacement for legacy Power BI streaming datasets?",
    [
      "Microsoft Access 2003 via ODBC.",
      "Real-Time Intelligence in Microsoft Fabric (combining Eventstreams, KQL Eventhouses, Real-Time Dashboards, and Data Activator).",
      "Power BI Desktop XMLA endpoints only.",
      "Excel Power Pivot Web Data Feeds.",
    ],
    1
  ),
];

const LD_PROJECT = [
  q(
    "t05-v04-q1",
    "What is the primary architectural difference between a Pure Streaming semantic model and a Push semantic model in Power BI?",
    [
      "Pure Streaming models only connect to Excel workbooks, whereas Push models connect to SQL Server.",
      "Pure Streaming models cache data in-memory for 1 hour with no report authoring, whereas Push models store data in a database enabling reports and full DAX.",
      "Pure Streaming models are only supported on Android mobile devices, while Push models run on Windows.",
      "There is no difference; both retain permanent historical data for over ten years.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "What happens when a Push Dataset reaches its maximum capacity of 5,000,000 rows without basicFIFO enabled?",
    [
      "The dataset automatically converts into a DirectQuery connection to Azure SQL.",
      "The REST API rejects new POST requests with error codes until older records are programmatically deleted.",
      "Power BI automatically compresses the dataset and doubles storage capacity.",
      "All historical dashboard tiles are permanently deleted from the workspace.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "In a Power BI Push Dataset definition, what is the operational purpose of configuring 'defaultRetentionPolicy: basicFIFO'?",
    [
      "It compresses all incoming data using columnar dictionary encoding in VertiPaq.",
      "It automatically evicts the oldest records to maintain a moving rolling window of the most recent 200,000 rows.",
      "It encrypts telemetry payloads using TLS 1.3 security tokens.",
      "It restricts dashboard access to licensed Pro users only.",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "How does 'Change Detection' Automatic Page Refresh (APR) optimize source database performance compared to 'Fixed Interval' APR in DirectQuery reports?",
    [
      "Change Detection executes queries on the client browser CPU rather than the database.",
      "Change Detection executes a single lightweight polling query (e.g., MAX timestamp) and only refreshes on-canvas visuals when the measure value changes.",
      "Change Detection converts DirectQuery tables into imported parquet files.",
      "Change Detection disables cross-filtering across all report pages.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "What is the standard ingestion rate limit enforced on the Power BI Push Dataset REST API?",
    [
      "10 requests per second and 100 total rows per hour.",
      "120 POST requests per minute per dataset, up to 10,000 rows per request, and 1,000,000 rows per hour.",
      "Unlimited requests with zero throughput constraints on dedicated capacity.",
      "50 MB per minute per capacity node.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "Which windowing function in Azure Stream Analytics (ASA) segments streaming data into non-overlapping, contiguous time intervals of fixed duration?",
    ["Sliding Window", "Tumbling Window", "Hopping Window", "Session Window"],
    1
  ),
  q(
    "t05-v04-q7",
    "On which visual types can Power BI Data Alerts be authored in the Power BI Service?",
    [
      "Multi-column Matrix tables, Treemaps, and Waterfall breakdown bridges.",
      "Single-value KPI tiles pinned to a dashboard: Cards, Gauges, and KPI visuals.",
      "Any on-canvas visual displayed inside Power BI Desktop.",
      "Slicers and filter panes exclusively.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "According to Microsoft's architectural roadmap, what unified capability in Microsoft Fabric replaces legacy Power BI streaming datasets?",
    [
      "Power BI Embedded Playground",
      "Real-Time Intelligence (Eventstreams, KQL Eventhouses, Real-Time Dashboards, and Data Activator)",
      "Azure Synapse SQL Serverless On-Demand Pools",
      "Excel Power Pivot Web Data Feeds",
    ],
    1
  ),
];

export const POWER_BI_DASHBOARDING_MODULE5_QUIZZES = {
  "t05-v01": LD_INTRO,
  "t05-v02": LD_CORE,
  "t05-v03": LD_HANDS_ON,
  "t05-v04": LD_PROJECT,
};

export const POWER_BI_DASHBOARDING_QUIZZES = {
  ...POWER_BI_DASHBOARDING_MODULE1_QUIZZES,
  ...POWER_BI_DASHBOARDING_MODULE2_QUIZZES,
  ...POWER_BI_DASHBOARDING_MODULE3_QUIZZES,
  ...POWER_BI_DASHBOARDING_MODULE4_QUIZZES,
  ...POWER_BI_DASHBOARDING_MODULE5_QUIZZES,
};
