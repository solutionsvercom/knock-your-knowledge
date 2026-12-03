/** Authored quizzes from KYK Tableau Visualization module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const TB_INTRO = [
  q(
    "t01-v01-q1",
    "What is the primary role of Tableau's proprietary VizQL (Visual Query Language) engine?",
    [
      "To convert Excel workbooks into PDF presentation documents.",
      "To translate drag-and-drop visual actions on shelves into database queries and render the returned data as visual marks.",
      "To encrypt user passwords when publishing to Tableau Server.",
      "To automatically write Python machine learning models.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "What is the fundamental difference between a Tableau Workbook (.twb) and a Tableau Packaged Workbook (.twbx)?",
    [
      "A .twb file is an image; a .twbx file is a video.",
      "A .twb contains XML definitions without data; a .twbx bundles the XML workbook together with local data extracts and image assets.",
      "A .twb file can only be opened on Linux; a .twbx file can only be opened on Windows.",
      "A .twbx file cannot contain dashboards or story points.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "In the Tableau workspace, what does the color of a pill (Blue vs. Green) signify?",
    [
      "Blue indicates a Dimension; Green indicates a Measure.",
      "Blue indicates a Discrete field (generating headers); Green indicates a Continuous field (generating an axis).",
      "Blue indicates live database data; Green indicates an extract.",
      "Blue indicates positive numbers; Green indicates negative numbers.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "What is the primary operational advantage of connecting to a data source using an Extract (.hyper) rather than a Live Connection?",
    [
      "Extracts ensure data is refreshed instantaneously every microsecond without scheduling.",
      "Extracts store a columnar in-memory snapshot of data, delivering fast sub-second aggregations without burdening the source database.",
      "Extracts allow Tableau Public to connect directly to Oracle enterprise servers.",
      "Extracts permanently delete unselected tables from the host operating system.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "Which shelf or card on the worksheet workspace allows an analyst to modify mark color, size, text labels, and tooltip details?",
    ["Pages Shelf", "Marks Card", "Columns Shelf", "Analytics Pane"],
    1
  ),
  q(
    "t01-v01-q6",
    "What occurs when an analyst drops a field onto the 'Detail' tile within the Marks Card?",
    [
      "It filters out all null records from the worksheet.",
      "It increases the Level of Detail (granularity) of the visualization by splitting marks per member without creating additional row/column headers.",
      "It converts the worksheet into a published dashboard.",
      "It translates the field values into uppercase text strings.",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "What are the primary operational limitations of Tableau Public (Desktop edition) compared to Tableau Desktop Professional?",
    [
      "Tableau Public cannot create bar charts or scatter plots.",
      "Tableau Public connects only to local files, caps datasets at 15M rows, cannot save locally, and requires publishing all visualizations to the public cloud.",
      "Tableau Public costs $70 per month per user.",
      "Tableau Public cannot aggregate measures using SUM or AVERAGE.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "In Tableau workbook structure, how does a Worksheet differ from a Dashboard and a Story?",
    [
      "A Worksheet contains multiple dashboards; a Story is an Excel file.",
      "A Worksheet is a single view/chart; a Dashboard combines multiple worksheets; a Story is a sequential narrative of sheets or dashboards.",
      "Dashboards only run on mobile devices; Worksheets only run in web browsers.",
      "Stories cannot contain interactive filters or actions.",
    ],
    1
  ),
];

const TB_CORE = [
  q(
    "t01-v02-q1",
    "What is the primary operational advantage of establishing multi-table models in Tableau's Logical Layer using Relationships ('noodles') rather than Physical Joins?",
    [
      "Relationships convert all measures into discrete dimensions automatically.",
      "Relationships preserve the native granularity of each table, querying only relevant tables and eliminating row duplication caused by Cartesian joins.",
      "Relationships require custom SQL queries for every database connection.",
      "Relationships are restricted exclusively to Excel spreadsheets.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "How does Data Blending differ from a standard Physical Join in Tableau?",
    [
      "Data Blending joins tables at row level before any query executes.",
      "Data Blending queries the Primary and Secondary sources independently, aggregates the secondary data to the linking field level, and blends post-aggregation.",
      "Data Blending permanently writes secondary data into the primary database.",
      "Data Blending can only be performed in Tableau Prep Builder.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "Why does the calculated field [Profit] / [Sales] yield severely distorted results when aggregated to the Category level, whereas SUM([Profit]) / SUM([Sales]) returns the correct margin?",
    [
      "Tableau does not support division operators in basic calculations.",
      "[Profit] / [Sales] evaluates row-by-row on each transaction and then sums the individual percentages, whereas SUM([Profit]) / SUM([Sales]) aggregates totals before dividing.",
      "SUM([Profit]) / SUM([Sales]) converts the measure into a discrete string.",
      "Row-level division requires a FIXED Level of Detail expression.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "What determines the Level of Detail (granularity) of a worksheet visualization in Tableau?",
    [
      "The number of rows in the source database connection.",
      "The specific Dimension fields placed on the view shelves (Rows, Columns, Color, Size, Shape, Detail).",
      "The number of green measure pills placed on Rows.",
      "Whether the workbook is saved as a .twb or .twbx file.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "What is the visual and structural effect of placing a Continuous field (green pill) on the Rows shelf?",
    [
      "It creates discrete categorical headers and separate row bands.",
      "It creates a continuous quantitative numerical or temporal Axis.",
      "It automatically filters out negative numbers from the view.",
      "It converts the worksheet into a Dashboard layout container.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "In Tableau's Filter Order of Operations, which filter evaluates BEFORE a Top N or FIXED Level of Detail (LOD) expression?",
    ["Dimension Filter", "Measure Filter", "Context Filter", "Table Calculation Filter"],
    2
  ),
  q(
    "t01-v02-q7",
    "What happens when an analyst navigates to Analysis > Aggregate Measures and unchecks the setting?",
    [
      "Tableau deletes all calculated fields in the workbook.",
      "Tableau disaggregates the view, plotting every individual underlying database row as a distinct mark on the canvas.",
      "Tableau permanently converts all measures into dimensions.",
      "Tableau switches the data source from Live to Extract.",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "How can an analyst filter the display of a visualization (e.g., hiding previous years) WITHOUT altering the underlying data table required for running totals or table calculations?",
    [
      "Apply an Extract Filter during data connection.",
      "Apply a Table Calculation Filter (e.g., LOOKUP(MIN([Year]), 0)) at the very end of the Order of Operations.",
      "Add a Context Filter on the Date dimension.",
      "Convert the Date field into a discrete dimension.",
    ],
    1
  ),
];

const TB_HANDS_ON = [
  q(
    "t01-v03-q1",
    "When connecting to an Excel or CSV file in Tableau Desktop, what is the key difference between choosing 'Live' versus 'Extract'?",
    [
      "Live stores data in client RAM; Extract queries the cloud database every microsecond.",
      "Live queries the original file on every user interaction; Extract creates an in-memory .hyper snapshot that provides faster analytical query speed.",
      "Live connection only works on mobile devices; Extract works only on Mac OS.",
      "There is no difference; both options produce identical query execution plans.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "When constructing a bar chart comparing 17 product subcategories with long text names, why is a horizontal bar chart preferred over a vertical column chart?",
    [
      "Vertical column charts cannot display negative numbers in Tableau.",
      "Horizontal bar charts provide natural left-to-right reading room for lengthy labels, avoiding 45-degree text tilt or truncation.",
      "Horizontal bar charts execute 50% faster in the VizQL engine.",
      "Vertical column charts automatically convert dimensions into discrete measures.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In a scatter plot with Sales on Columns and Profit on Rows, what happens when an analyst drops Customer Name onto the 'Detail' tile of the Marks Card?",
    [
      "Tableau filters out customers who have zero sales.",
      "Tableau breaks down the single aggregated mark into individual marks for each customer without creating new row or column headers.",
      "Tableau converts the scatter plot into an interactive map.",
      "Tableau changes the color palette to red-green diverging.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "What is the mandatory step to combine Sales (in dollars) and Profit Ratio (as a percentage) onto a single Dual-Axis chart in Tableau?",
    [
      "Place both measures on Rows, right-click the second measure pill, select 'Dual Axis', and assign independent mark types in the Marks Card.",
      "Multiply Profit Ratio by 1,000,000 in Power Query.",
      "Check 'Synchronize Axis' so percentage numbers match dollar figures on the exact same scale.",
      "Convert both measures into discrete Blue pills.",
    ],
    0
  ),
  q(
    "t01-v03-q5",
    "Why is the calculated field SUM([Profit]) / SUM([Sales]) strictly required instead of [Profit] / [Sales] when computing overall Profit Margin?",
    [
      "Tableau throws a fatal syntax error if square brackets are used without SUM.",
      "The row-level calculation [Profit]/[Sales] computes a ratio per row and then sums those percentages, yielding a grossly inflated result.",
      "SUM([Profit]) / SUM([Sales]) permanently converts the measure into a discrete string.",
      "There is no difference between the two expressions in aggregated views.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "When right-clicking Order Date on Columns, what is the visual difference between selecting the discrete 'Month' (blue) vs the continuous 'Month' (green)?",
    [
      "Discrete Month aggregates all Mays across all years into a single column header; Continuous Month plots May 2023, May 2024, and May 2025 as sequential chronological points along an axis.",
      "Discrete Month creates a line chart; Continuous Month creates a pie chart.",
      "Continuous Month can only be used with Live connections.",
      "Discrete Month automatically deletes previous years from the dataset.",
    ],
    0
  ),
  q(
    "t01-v03-q7",
    "How can an analyst isolate and display only the top 10 customers by total sales using Tableau's built-in filtering interface?",
    [
      "Write a 50-line SQL subquery in a custom connection.",
      "Drag Customer Name to the Filters shelf, navigate to the 'Top' tab, select 'By field', and configure Top 10 by SUM(Sales).",
      "Create a Context Filter on Category and select all items.",
      "Right-click Customer Name and choose 'Convert to Measure'.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "In Tableau worksheet design, what is the primary role of exposing a 'Quick Filter' (Show Filter) to the end-user?",
    [
      "To permanently delete excluded rows from the underlying database.",
      "To provide an interactive on-canvas widget (e.g., dropdown, checkboxes, date slider) allowing consumers to dynamically slice data.",
      "To convert worksheets into downloadable PDF files automatically.",
      "To encrypt user passwords using SSL certificates.",
    ],
    1
  ),
];

const TB_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary operational benefit of connecting multi-table datasets via Relationships ('noodles') in Tableau's Logical Layer rather than Physical Joins?",
    [
      "Relationships convert all measures into discrete dimensions automatically.",
      "Relationships preserve the native granularity of each table, issuing independent queries at sheet LoD and preventing row duplication.",
      "Relationships require custom SQL scripts for every table connection.",
      "Relationships are restricted exclusively to single-sheet Excel files.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "Why does the calculated field [Profit] / [Sales] yield severely distorted results when aggregated to the Category level, whereas SUM([Profit]) / SUM([Sales]) returns accurate margins?",
    [
      "Tableau does not support division operators in basic calculated fields.",
      "[Profit] / [Sales] divides row-by-row on every record and sums the percentages across the view, whereas SUM([Profit]) / SUM([Sales]) aggregates totals before dividing.",
      "SUM([Profit]) / SUM([Sales]) converts the field into a discrete text string.",
      "Row-level division requires an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "In Tableau's strict 10-stage Filter Order of Operations, which filter evaluates BEFORE a Top N ranking filter or FIXED Level of Detail expression?",
    ["Dimension Filter", "Measure Filter", "Context Filter", "Table Calculation Filter"],
    2
  ),
  q(
    "t01-v04-q4",
    "What is the visual and structural effect of placing a Continuous field (green pill) on the Rows shelf in a Tableau worksheet?",
    [
      "It generates discrete categorical row headers and separate visual row bands.",
      "It generates a continuous quantitative or temporal Axis.",
      "It filters out all negative numbers from the active view.",
      "It converts the worksheet into a dashboard container automatically.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "Why is building dashboards using strict 'Tiled' layout containers considered an enterprise design best practice over 'Floating' objects?",
    [
      "Floating objects cannot contain chart visualizations.",
      "Tiled containers establish a responsive, clean structural grid that scales predictably across varying screen resolutions without overlapping.",
      "Tiled dashboards run 10 times faster in the GPU memory buffer.",
      "Floating objects cannot use interactive dashboard filter actions.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "How does Data Blending differ from a Physical Join when combining two distinct data sources in Tableau?",
    [
      "Data Blending joins tables at the row level before any query executes.",
      "Data Blending queries sources independently, aggregates the secondary source to the linking field LoD, and blends post-aggregation like a Left Join.",
      "Data Blending permanently merges tables into a single .hyper extract.",
      "Data Blending can only be authored in Tableau Public.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "How can an analyst filter the visual display (e.g., hiding previous years) WITHOUT altering the underlying data table required for running totals or table calculations?",
    [
      "Apply an Extract Filter during data ingestion.",
      "Apply a Table Calculation Filter (e.g., LOOKUP(MIN([Year]), 0)) at the very end of the Order of Operations.",
      "Add a Context Filter on the Date dimension.",
      "Convert the Date field into a discrete dimension.",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "Which built-in Tableau diagnostic tool allows developers to record and inspect exact query execution times, layout rendering durations, and calculation overhead?",
    [
      "Show Me Panel",
      "Performance Recorder (Help > Settings and Performance > Start Performance Recording)",
      "Tableau Prep Conductor",
      "Sync Slicers Manager",
    ],
    1
  ),
];

export const TABLEAU_VISUALIZATION_MODULE1_QUIZZES = {
  "t01-v01": TB_INTRO,
  "t01-v02": TB_CORE,
  "t01-v03": TB_HANDS_ON,
  "t01-v04": TB_PROJECT,
};

const CF_INTRO = [
  q(
    "t02-v01-q1",
    "What is the primary architectural purpose of a Calculated Field in Tableau Desktop?",
    [
      "To permanently modify and overwrite columns in the underlying SQL database or Excel file.",
      "To create new virtual fields using formulas and existing data without modifying original source data.",
      "To convert Tableau Desktop workbooks into Microsoft PowerPoint slide decks.",
      "To restrict user login credentials on Tableau Server.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "How does Tableau visually indicate in the Data Pane that a field is a Calculated Field rather than a native source field?",
    [
      "The pill is highlighted in purple text.",
      "An equals sign (=) appears immediately in front of the data type icon (e.g., =# or =Abc).",
      "A padlock icon is displayed next to the field name.",
      "Calculated fields are only visible in the Analytics pane.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "Why does the formula [Profit] / [Sales] yield severely distorted results when aggregated to the Category level, whereas SUM([Profit]) / SUM([Sales]) is correct?",
    [
      "Tableau does not support division operators without the DIVIDE() function.",
      "[Profit] / [Sales] divides row-by-row on every record and sums those percentages, whereas SUM([Profit]) / SUM([Sales]) aggregates totals before dividing.",
      "SUM([Profit]) / SUM([Sales]) converts the field into a discrete text string.",
      "Row-level division requires a FIXED Level of Detail expression.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "What causes the common Tableau calculation error: 'Cannot mix aggregate and non-aggregate arguments'?",
    [
      "Using square brackets around field names.",
      "Combining aggregated functions (e.g., SUM([Sales])) with row-level unaggregated fields (e.g., [Profit]) in the same expression.",
      "Referencing a date field inside an IF statement.",
      "Saving a workbook as a packaged .twbx file.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Which of the following is NOT one of the standard methods for creating a calculated field in Tableau Desktop?",
    [
      "Selecting Analysis > Create Calculated Field from the top menu.",
      "Right-clicking an empty white space in the Data pane and selecting Create Calculated Field.",
      "Clicking the downward arrow disclosure triangle at the top-right of the Data pane.",
      "Selecting File > Export Packaged Data Source from the application menu.",
    ],
    3
  ),
  q(
    "t02-v01-q6",
    "In the Calculation Editor window, what does the color coding represent when authoring a formula?",
    [
      "Blue for Functions, Orange for Fields, Black for Operators, Purple for Parameters, and Gray for Comments.",
      "Green for Measures, Blue for Dimensions, Red for Errors, and Yellow for Warnings.",
      "Orange for Functions, Blue for Operators, and Black for Parameters.",
      "All text in the calculation editor is displayed in monochromatic black.",
    ],
    0
  ),
  q(
    "t02-v01-q7",
    "What is the function of the ZN() function in Tableau calculated fields?",
    [
      "It converts numerical values into scientific notation.",
      "It returns zero when a numerical expression evaluates to NULL; otherwise, it returns the original value.",
      "It rounds floating numbers to the nearest whole integer.",
      "It calculates the z-score of a distribution.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "What happens when an analyst creates an ad-hoc calculation by double-clicking on the Rows or Columns shelf and typing a formula?",
    [
      "Tableau permanently adds the calculation to all other workbooks on the computer.",
      "The calculation is created locally for that specific view; dragging it into the Data pane saves it as a reusable global field.",
      "The workbook crashes unless the user has administrative privileges.",
      "Tableau converts the active worksheet into a Tableau Prep flow.",
    ],
    1
  ),
];

const CF_CORE = [
  q(
    "t02-v02-q1",
    "What is the primary architectural difference between a Basic Aggregate calculation and a Level of Detail (LOD) expression in Tableau?",
    [
      "Basic aggregate calculations are evaluated in Excel, while LOD expressions evaluate in Python.",
      "Basic aggregate calculations compute strictly at the visualization's Level of Detail defined by dimensions on shelves, whereas LOD expressions compute at explicitly defined granularities independent of the view.",
      "LOD expressions can only return text strings, while basic calculations only return numbers.",
      "Basic calculations require curly braces { }, whereas LOD expressions do not.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "In Tableau's strict 10-stage Filter Order of Operations, which filter evaluates BEFORE a FIXED Level of Detail (LOD) expression?",
    [
      "Dimension Filter (Blue pill)",
      "Measure Filter (Green pill)",
      "Context Filter (Gray pill)",
      "Table Calculation Filter",
    ],
    2
  ),
  q(
    "t02-v02-q3",
    "Why is the calculated field [Profit] / [Sales] considered an anti-pattern when calculating commercial Profit Margin, whereas SUM([Profit]) / SUM([Sales]) is correct?",
    [
      "Tableau does not support division operators in basic calculated fields.",
      "[Profit] / [Sales] computes an individual ratio per record and sums those percentages across categories, causing rapid inflation (often >500%), whereas SUM([Profit]) / SUM([Sales]) aggregates totals before dividing.",
      "SUM([Profit]) / SUM([Sales]) converts the measure into a discrete text string.",
      "Row-level division requires an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "What happens when an analyst writes the calculation { INCLUDE [Customer ID] : SUM([Sales]) } and places it onto a view with Region on Rows as an AVERAGE aggregation?",
    [
      "Tableau throws a fatal syntax error because Customer ID is not on the Rows shelf.",
      "Tableau calculates the total sales for each customer within each region, and then computes the average customer sales across each region.",
      "Tableau displays the total global sales across all customers combined.",
      "Tableau permanently adds Customer ID to the primary database schema.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "How does an EXCLUDE Level of Detail expression differ in behavior from a FIXED Level of Detail expression?",
    [
      "EXCLUDE calculations permanently delete excluded columns from the data source.",
      "EXCLUDE calculations are evaluated after Dimension Filters in the Order of Operations and must consider the view context, whereas FIXED expressions evaluate before Dimension Filters.",
      "FIXED calculations cannot be used with measures.",
      "EXCLUDE expressions can only be authored in Tableau Public.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "In Table Calculations, what is the fundamental conceptual difference between 'Partitioning' and 'Addressing'?",
    [
      "Partitioning defines the direction of calculation; Addressing defines where calculations reset.",
      "Partitioning defines the boundary groups where the calculation resets; Addressing defines the direction and sequence along which the calculation executes.",
      "Partitioning applies only to dates; Addressing applies only to text strings.",
      "Partitioning runs on the database; Addressing runs in the web browser.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "What is the primary advantage of configuring Table Calculations using 'Compute Using > Specific Dimensions' rather than directional options like 'Table (Across)'?",
    [
      "Specific Dimensions speeds up database query compilation by 90%.",
      "Specific Dimensions explicitly assigns dimensions to Addressing vs. Partitioning, ensuring calculation logic remains resilient even if visual shelves are rearranged.",
      "Table (Across) can only be evaluated on live SQL connections.",
      "Specific Dimensions converts Table Calculations into FIXED LOD expressions.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "How can an analyst filter the visual marks displayed on a worksheet (e.g., hiding previous years) WITHOUT filtering out underlying rows needed for a RUNNING_SUM table calculation?",
    [
      "Apply an Extract Filter during data connection.",
      "Apply a Context Filter on Order Date.",
      "Apply a Table Calculation Filter such as LOOKUP(MIN([Year]), 0) on the Filters shelf.",
      "Convert the Order Date dimension into an integer measure.",
    ],
    2
  ),
];

const CF_HANDS_ON = [
  q(
    "t02-v03-q1",
    "Which Tableau date function accurately computes the elapsed duration in days between [Order Date] and [Ship Date] at the row level?",
    [
      "DATEADD('day', [Order Date], [Ship Date])",
      "DATEDIFF('day', [Order Date], [Ship Date])",
      "DATETRUNC('day', [Ship Date] - [Order Date])",
      "DATEPART('day', [Ship Date]) - DATEPART('day', [Order Date])",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Why does placing the row-level calculation [Profit] / [Sales] on Rows as SUM([Profit]/[Sales]) produce wildly inflated numbers (e.g. 500%+ margin) across categories?",
    [
      "Tableau does not support division operators without the DIVIDE() function.",
      "The calculation divides profit by sales row-by-row on every record and then sums those fractions together across the view.",
      "The calculation converts numerical currency into discrete text strings.",
      "Row-level division requires an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "In a cohort retention analysis, which Level of Detail (LOD) expression permanently tags each customer with the year of their earliest purchase?",
    [
      "{ INCLUDE [Customer ID] : MIN(YEAR([Order Date])) }",
      "{ FIXED [Customer ID] : MIN(YEAR([Order Date])) }",
      "{ EXCLUDE [Order Date] : MIN(YEAR([Order Date])) }",
      "WINDOW_MIN(YEAR([Order Date]))",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "An analyst notices that changing a Region filter on their worksheet has NO effect on a FIXED LOD calculation. How can this be resolved?",
    [
      "Rewrite the calculation using EXCLUDE instead of FIXED.",
      "Right-click the Region filter pill on the Filters shelf and select 'Add to Context'.",
      "Change the data source connection from Extract to Live.",
      "Convert the Region field into a continuous measure.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "When configuring a Table Calculation in Tableau, what is the operational purpose of selecting 'Compute Using > Specific Dimensions'?",
    [
      "It improves database extract speed by 90%.",
      "It explicitly defines which dimensions serve as Addressing (traversal path) versus Partitioning (group boundary resets), preventing layout shifts from inverting logic.",
      "It converts the Table Calculation into a permanent SQL stored procedure.",
      "It restricts table calculation usage to Tableau Public users only.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "Which formula correctly computes a 3-month moving average of sales across the current month and previous two months?",
    [
      "RUNNING_AVG(SUM([Sales]), 3)",
      "WINDOW_AVG(SUM([Sales]), -2, 0)",
      "AVG(SUM([Sales])) / 3",
      "LOOKUP(SUM([Sales]), -3)",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "In a parameter-driven measure switcher, which formula correctly routes visual display based on a string parameter named [Select Metric]?",
    [
      "IF [Select Metric] = 'Sales' THEN [Sales] ELSE [Profit] END",
      "CASE [Select Metric] WHEN 'Sales' THEN SUM([Sales]) WHEN 'Profit' THEN SUM([Profit]) END",
      "SELECT [Select Metric] FROM [Superstore]",
      "PARAMETER([Select Metric], SUM([Sales]), SUM([Profit]))",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "Why is the function ZN() frequently wrapped around LOOKUP() expressions in Year-over-Year growth calculations?",
    [
      "It rounds floating percentage decimals to the nearest whole number.",
      "It returns zero if the lookup offset references a non-existent or NULL previous year, preventing NULL propagation in subtraction.",
      "It encrypts the calculation for HIPAA data privacy compliance.",
      "It forces Tableau to evaluate the calculation using in-memory GPU buffers.",
    ],
    1
  ),
];

const CF_PROJECT = [
  q(
    "t02-v04-q1",
    "What is the primary architectural difference between a Basic Aggregate calculation and a Level of Detail (LOD) expression in Tableau Desktop?",
    [
      "Basic aggregate calculations are evaluated in Python, whereas LOD expressions evaluate in Excel.",
      "Basic aggregate calculations compute strictly at the visualization's Level of Detail defined by dimensions on shelves, whereas LOD expressions compute at explicitly defined granularities independent of the view.",
      "LOD expressions can only return text strings, while basic calculations only return numbers.",
      "Basic calculations require curly braces { }, whereas LOD expressions do not.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "In Tableau's strict 10-stage Filter Order of Operations, which filter evaluates BEFORE a FIXED Level of Detail (LOD) expression?",
    [
      "Dimension Filter (Blue pill)",
      "Measure Filter (Green pill)",
      "Context Filter (Gray pill)",
      "Table Calculation Filter",
    ],
    2
  ),
  q(
    "t02-v04-q3",
    "Why is the calculated field [Profit] / [Sales] considered an anti-pattern when calculating commercial Profit Margin, whereas SUM([Profit]) / SUM([Sales]) is correct?",
    [
      "Tableau does not support division operators in basic calculated fields.",
      "[Profit] / [Sales] computes an individual ratio per record and sums those percentages across categories, causing rapid inflation (often >500%), whereas SUM([Profit]) / SUM([Sales]) aggregates totals before dividing.",
      "SUM([Profit]) / SUM([Sales]) converts the measure into a discrete text string.",
      "Row-level division requires an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "What happens when an analyst writes the calculation { INCLUDE [Customer ID] : SUM([Sales]) } and places it onto a view with Region on Rows as an AVERAGE aggregation?",
    [
      "Tableau throws a fatal syntax error because Customer ID is not on the Rows shelf.",
      "Tableau calculates total sales for each customer within each region, and then computes the average customer sales across each region.",
      "Tableau displays the total global sales across all customers combined.",
      "Tableau permanently adds Customer ID to the primary database schema.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "How does an EXCLUDE Level of Detail expression differ in behavior from a FIXED Level of Detail expression?",
    [
      "EXCLUDE calculations permanently delete excluded columns from the data source.",
      "EXCLUDE calculations are evaluated after Dimension Filters in the Order of Operations and must consider the view context, whereas FIXED expressions evaluate before Dimension Filters.",
      "FIXED calculations cannot be used with measures.",
      "EXCLUDE expressions can only be authored in Tableau Public.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "In Table Calculations, what is the fundamental conceptual difference between 'Partitioning' and 'Addressing'?",
    [
      "Partitioning defines the direction of calculation; Addressing defines where calculations reset.",
      "Partitioning defines the boundary groups where the calculation resets; Addressing defines the direction and sequence along which the calculation executes.",
      "Partitioning applies only to dates; Addressing applies only to text strings.",
      "Partitioning runs on the database; Addressing runs in the web browser.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "What is the primary advantage of configuring Table Calculations using 'Compute Using > Specific Dimensions' rather than directional options like 'Table (Across)'?",
    [
      "Specific Dimensions speeds up database query compilation by 90%.",
      "Specific Dimensions explicitly assigns dimensions to Addressing vs. Partitioning, ensuring calculation logic remains resilient even if visual shelves are rearranged.",
      "Table (Across) can only be evaluated on live SQL connections.",
      "Specific Dimensions converts Table Calculations into FIXED LOD expressions.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "How can an analyst filter the visual marks displayed on a worksheet (e.g., hiding previous years) WITHOUT filtering out underlying rows needed for a RUNNING_SUM table calculation?",
    [
      "Apply an Extract Filter during data connection.",
      "Apply a Context Filter on Order Date.",
      "Apply a Table Calculation Filter such as LOOKUP(MIN([Year]), 0) on the Filters shelf.",
      "Convert the Order Date dimension into an integer measure.",
    ],
    2
  ),
];

export const TABLEAU_VISUALIZATION_MODULE2_QUIZZES = {
  "t02-v01": CF_INTRO,
  "t02-v02": CF_CORE,
  "t02-v03": CF_HANDS_ON,
  "t02-v04": CF_PROJECT,
};

const DD_INTRO = [
  q(
    "t03-v01-q1",
    "According to eye-tracking research and the F/Z scanning pattern, where is the 'sweet spot' on a dashboard where primary KPIs belong?",
    [
      "The exact center of the screen surrounded by circular radial gauges.",
      "The upper-left corner of the dashboard where viewers instinctively begin scanning.",
      "The bottom-right corner as a concluding summary note.",
      "Hidden inside a right-click tooltip menu exclusively.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "What is the core premise of the '5-Second Rule' in executive dashboard design?",
    [
      "Dashboards must automatically delete raw database records after 5 seconds of user inactivity.",
      "A viewer should be able to grasp whether business performance is on-track or at-risk within five seconds of glancing at the screen.",
      "Every chart animation must complete within exactly five seconds.",
      "Users must submit form responses within five seconds to avoid session timeouts.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "What is the primary operational difference between 'Tiled' and 'Floating' layout containers in Tableau Desktop?",
    [
      "Tiled containers only support text objects, while floating containers only support charts.",
      "Tiled containers snap into structured grids that adjust predictably across screen sizes; floating containers layer objects freely but risk pixel drift.",
      "Tiled containers require custom Python code to compile.",
      "Floating containers are only supported in Tableau Public.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "Why is a horizontal Bar Chart recommended over a vertical Column Chart when displaying 15 product subcategories?",
    [
      "Horizontal bar charts execute 50% faster in Tableau's VizQL engine.",
      "Horizontal bar charts provide natural left-to-right reading room for lengthy category text labels without diagonal tilt or truncation.",
      "Vertical column charts cannot display positive numerical values.",
      "Horizontal bars automatically convert measures into discrete dimensions.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "What is the primary architectural purpose of a 'Strategic' dashboard compared to an 'Operational' dashboard?",
    [
      "Strategic dashboards track minute-by-minute warehouse queues; Operational dashboards review annual financial statements.",
      "Strategic dashboards monitor high-level North Star KPIs against long-term goals for leadership; Operational dashboards monitor live, real-time activities for daily intervention.",
      "Strategic dashboards are exclusively printed as black-and-white memos.",
      "There is no difference; all dashboards serve identical functional needs.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "When configuring a Tableau Dashboard Filter Action, why is it critical to set 'Clearing the selection will' to 'Show all values'?",
    [
      "It permanently deletes excluded records from the database.",
      "It restores all charts to their complete baseline view when a user clicks off an active mark, preventing blank visual states.",
      "It forces Tableau to export the dashboard to PDF.",
      "It switches the data source from Live to Extract.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "In Tableau layout governance, what role does the 'Item Hierarchy' tree in the Layout Pane serve?",
    [
      "It defines user role permissions on Tableau Server.",
      "It visualizes the nesting structure of layout containers (blue) and content (gray), allowing developers to spot and remove redundant auto-generated containers.",
      "It computes the mathematical standard deviation of measures.",
      "It schedules extract refresh pipelines.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "Why is 'Automatic Sizing' frequently discouraged for complex corporate dashboards compared to 'Fixed Size'?",
    [
      "Automatic sizing causes Tableau Desktop to crash during publishing.",
      "Automatic sizing dynamically resizes containers to fit browser windows, frequently causing scrunched charts, text truncation, and unwanted scrollbars on smaller displays.",
      "Automatic sizing disables all dashboard filter actions.",
      "Automatic sizing converts workbooks into PowerPoint presentations.",
    ],
    1
  ),
];

const DD_CORE = [
  q(
    "t03-v02-q1",
    "Which Gestalt principle explains why users instinctively perceive cards surrounded by light gray background boxes as belonging to a single analytical module, even when separated by whitespace?",
    [
      "Principle of Continuity",
      "Principle of Enclosure (Common Region)",
      "Principle of Symmetry",
      "Principle of Figure-Ground Reversal",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "According to Cognitive Load Theory in data visualization, what constitutes 'Extraneous Cognitive Load' on a business dashboard?",
    [
      "The inherent mental effort required to understand complex business metrics like Net Revenue Retention.",
      "Mental processing friction caused by visual clutter, inconsistent fonts, misaligned axes, and chartjunk.",
      "The computational time required by Tableau's VizQL engine to query SQL databases.",
      "The time spent exporting dashboard snapshots to Microsoft PowerPoint slides.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "Which preattentive visual attribute is the MOST quantitatively accurate for the human visual system to evaluate rank and comparative magnitude?",
    [
      "Color saturation and hue intensity.",
      "Spatial Position along a common aligned scale / axis.",
      "Angular arc degree in a 3D circular pie chart.",
      "Curvature shape of geometric mark outlines.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "In Tableau layout engineering, what occurs when an author enables 'Distribute Contents Evenly' on a Horizontal Container holding 4 KPI cards?",
    [
      "All cards are automatically converted into line trend charts.",
      "The container forces each of the 4 child cards to occupy exactly 25% of the total container width.",
      "Tableau locks the cards so they cannot be viewed on mobile devices.",
      "It converts all container borders to dashed red lines.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "How does 'Dynamic Zone Visibility' (introduced in Tableau 2022.3) optimize sheet swapping compared to legacy container-collapse techniques?",
    [
      "It requires writing custom Python machine learning scripts inside Tableau Prep.",
      "It cleanly binds a zone's visibility to a Boolean field, eliminating title-hiding workarounds and layout shifting.",
      "It permanently deletes hidden worksheets from the underlying workbook file.",
      "It converts desktop dashboards into static JPEG image files.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "What is the primary architectural purpose of utilizing Tableau's 'Device Designer' when building enterprise dashboards?",
    [
      "To test whether dashboard colors meet dark-mode OLED screen hardware specifications.",
      "To author tailored, device-specific layouts (e.g. single-column vertical flows for Phone) without creating separate workbooks.",
      "To automatically translate English dashboards into foreign languages on tablets.",
      "To restrict dashboard access exclusively to corporate laptops.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "In Tableau Dashboard Filter Actions, what is the critical operational consequence of setting 'Clearing the selection will:' to 'Leave the filter'?",
    [
      "The target worksheets will restore all baseline data across all marks.",
      "The target worksheets will remain locked in their filtered state, confusing users who expect clicks off marks to reset the view.",
      "All dashboard visuals are immediately deleted from the screen.",
      "Tableau automatically emails a PDF snapshot to system administrators.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "What diagnostic tool built into Tableau Desktop allows analysts to record and pinpoint exact query durations, layout computations, and visual mark rendering times?",
    [
      "The Show Me Architecture Wizard.",
      "The Performance Recorder (Help > Settings and Performance > Start Performance Recording).",
      "The Tableau Server License Auditor.",
      "The Sync Slicers Diagnostic Palette.",
    ],
    1
  ),
];

const DD_HANDS_ON = [
  q(
    "t03-v03-q1",
    "Why is it best practice to set canvas size to 'Fixed Size' (e.g., 1200 x 800) rather than 'Automatic' when engineering enterprise dashboards?",
    [
      "Automatic sizing causes Tableau Desktop to fail during publishing.",
      "Fixed sizing locks pixel boundaries, preventing container distortion, truncated text, and unexpected scrollbars across different screen resolutions.",
      "Automatic sizing converts all calculated fields into row-level measures.",
      "Fixed sizing disables all dashboard filter actions.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Tableau layout container engineering, what is the exact operational effect of selecting 'Distribute Contents Evenly' on a Horizontal Container holding 4 KPI cards?",
    [
      "All cards are converted into 3D pie charts.",
      "Each of the 4 child cards is forced to occupy exactly 25% of the total container width.",
      "Outer padding is set to zero across all worksheets.",
      "The container is locked from mobile viewing.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "When configuring a Dashboard Filter Action (Dashboard > Actions), why must the author set 'Clearing the selection will:' to 'Show all values'?",
    [
      "To permanently delete excluded records from the database.",
      "To restore target worksheets to their complete baseline state when users deselect a mark, preventing blank visual states.",
      "To automatically export the dashboard to PDF.",
      "To switch the data source from Live to Extract.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "What is the primary architectural advantage of utilizing 'Dynamic Zone Visibility' (Tableau 2022.3+) over legacy container-collapse techniques for sheet swapping?",
    [
      "It requires writing custom Python machine learning scripts inside Tableau Prep.",
      "It cleanly binds a zone's visibility to a Boolean field without title-hiding workarounds or layout shifting.",
      "It permanently deletes hidden worksheets from the underlying workbook.",
      "It converts desktop dashboards into static image files.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Tableau layout formatting, what is the difference between 'Outer Padding' and 'Inner Padding'?",
    [
      "Outer padding changes font size; inner padding changes border color.",
      "Outer padding creates transparent spacing between adjacent containers; inner padding creates breathing room between card borders and visual marks.",
      "Outer padding only works on mobile devices; inner padding works on desktop.",
      "There is no difference; both controls alter identical pixel buffers.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "When optimizing a dashboard for mobile smartphones using Device Designer, what is the recommended layout architecture?",
    [
      "Retain the exact multi-column desktop grid and enable horizontal scrolling.",
      "Author a single-column vertical flow with stacked BANs, primary charts, and thumb-friendly touch targets (40–48px).",
      "Convert all charts into text tables exclusively.",
      "Disable all user interactions on mobile devices.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "What is the primary function of the 'Item Hierarchy' tree located in the Layout Pane of Tableau Desktop?",
    [
      "It controls user role security permissions on Tableau Server.",
      "It displays the nested parent-child structure of layout containers and content, helping authors spot and remove redundant auto-nested containers.",
      "It computes mathematical variance for financial measures.",
      "It manages extract refresh schedules.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "Why is a clustered horizontal Bar Chart preferred over a vertical Column Chart when presenting 15 product subcategories?",
    [
      "Horizontal bar charts execute 50% faster in Tableau's VizQL engine.",
      "Horizontal bar charts provide natural left-to-right reading room for lengthy category text labels without diagonal tilt or truncation.",
      "Vertical column charts cannot display positive numerical values.",
      "Horizontal bars automatically convert measures into discrete dimensions.",
    ],
    1
  ),
];

const DD_PROJECT = [
  q(
    "t03-v04-q1",
    "According to eye-tracking research and the Gestalt-informed F/Z visual scanning pattern, where is the dashboard 'sweet spot' where primary executive KPIs belong?",
    [
      "The exact center of the screen surrounded by circular radial meters",
      "Across the top-left header band where digital viewers instinctively begin scanning",
      "In the lower-right corner as a final concluding operational summary note",
      "Concealed exclusively inside a secondary right-click Viz in Tooltip menu",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "What is the primary operational advantage of engineering enterprise dashboards using strict 'Tiled Layout Containers' rather than 'Floating' objects?",
    [
      "Floating objects cannot support continuous date trend line charts",
      "Tiled containers create a structured, responsive grid that scales predictably across different screen resolutions without overlapping or drifting",
      "Tiled containers execute 10 times faster in GPU memory buffers",
      "Floating objects automatically convert all calculated measures into discrete text strings",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "When configuring a Dashboard Filter Action (Dashboard > Actions > Add Action > Filter), why is setting 'Clearing the selection will:' to 'Show all values' considered an enterprise best practice?",
    [
      "It permanently deletes excluded records from the underlying SQL database",
      "It restores all connected target worksheets to their full baseline state when a mark is deselected, preventing blank visual states",
      "It automatically converts the dashboard into an Excel workbook export",
      "It forces Tableau Cloud to re-authenticate user single sign-on credentials",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "In Tableau layout engineering, what is the exact operational effect of selecting 'Distribute Contents Evenly' on a Horizontal Container holding 4 KPI cards?",
    [
      "All 4 cards are automatically converted into 3D pie charts",
      "Each of the 4 child cards is forced to occupy exactly 25% of the total container width",
      "It removes all outer and inner padding from the dashboard",
      "It disables cross-filtering across the entire workbook",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "How does 'Dynamic Zone Visibility' (introduced in Tableau 2022.3) optimize parameter-driven sheet swapping compared to legacy container-collapse workarounds?",
    [
      "It requires writing custom Python machine learning scripts inside Tableau Prep",
      "It cleanly binds a zone's visibility to a Boolean field, eliminating title-hiding workarounds and layout shifting",
      "It permanently deletes hidden worksheets from the underlying workbook file",
      "It converts desktop dashboards into static image files",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "Which built-in Tableau diagnostic utility allows developers to record and inspect exact execution durations for database query compilation, layout calculations, and visual mark rendering?",
    [
      "The Show Me Architecture Wizard",
      "The Performance Recorder (Help > Settings and Performance > Start Performance Recording)",
      "The Tableau Server License Auditor",
      "The Sync Slicers Diagnostic Palette",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "Why is configuring quick filters with 'Show Apply Button' and avoiding 'Show Only Relevant Values' recommended for optimizing dashboard load performance?",
    [
      "It prevents Tableau from running queries on the GPU buffer",
      "It batches multiple filter selections into a single query and prevents Tableau from constantly querying the database just to update dropdown menu text",
      "It automatically switches the data source from Live to Extract",
      "It restricts filter access exclusively to Tableau Server administrators",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "When optimizing an enterprise dashboard for mobile smartphones using Tableau's Device Designer, what architectural layout is recommended?",
    [
      "Retain the exact multi-column desktop grid and enable horizontal scrolling",
      "Author a single-column vertical scrolling flow with top-stacked BANs, primary charts, and touch targets sized to 40–48px",
      "Convert all visualizations into dense 50-column text cross-tabs",
      "Disable all user interactions and filters on mobile devices",
    ],
    1
  ),
];

export const TABLEAU_VISUALIZATION_MODULE3_QUIZZES = {
  "t03-v01": DD_INTRO,
  "t03-v02": DD_CORE,
  "t03-v03": DD_HANDS_ON,
  "t03-v04": DD_PROJECT,
};

const DB_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary operational difference between a Physical Database Join and Data Blending in Tableau?",
    [
      "Joins combine data from separate workbooks; Blends combine tables within a single database.",
      "Joins combine data at the row level before aggregation; Blends query sources independently, aggregate to linking grain, and combine results in the view.",
      "Joins are only supported in Tableau Public, whereas Blends require Tableau Server.",
      "There is no difference; both execute identical SQL queries against the primary database.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "How does Tableau Desktop determine which data source acts as the Primary data source on a given worksheet?",
    [
      "The data source that contains the largest file size is automatically designated as primary.",
      "The data source listed alphabetically first in the Data pane is always primary.",
      "The data source from which the very first field is dragged onto the worksheet canvas becomes the primary data source (indicated by a blue checkmark).",
      "The primary source must be explicitly declared in the Windows Registry before opening Tableau.",
    ],
    2
  ),
  q(
    "t04-v01-q3",
    "What does an unbroken orange/red chain link icon beside a dimension in the secondary Data pane signify?",
    [
      "The field is corrupted and cannot be used in calculations.",
      "The field has been permanently deleted from the source database.",
      "The field is an active linking field currently used to blend the primary and secondary data sources.",
      "The field is encrypted with SSL security certificates.",
    ],
    2
  ),
  q(
    "t04-v01-q4",
    "What does an asterisk (*) symbol indicate when displaying a dimension from a secondary data source in a blended view?",
    [
      "The underlying database connection has timed out.",
      "A single mark in the primary data source corresponds to multiple distinct dimension values in the secondary data source.",
      "The value represents a mathematical exponent.",
      "Tableau has automatically highlighted the top-performing sales record.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "What is the recommended best practice for selecting which dataset should serve as the Primary data source in a blend?",
    [
      "Always select the dataset stored in Microsoft Access.",
      "Select the dataset that has the highest (most granular) level of detail as the primary data source.",
      "Select the dataset with the fewest number of columns.",
      "Primary source selection has zero impact on visual output.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "How can an analyst resolve the error: 'Cannot blend the secondary data source because one or more fields use an unsupported aggregation' when using COUNTD?",
    [
      "Delete the secondary data source from the workbook.",
      "Convert the data sources into Tableau in-memory .hyper Extracts, which support temporary tables.",
      "Switch the font color of the measure pill to orange.",
      "Disable the VizQL query caching service.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "Which formula syntax correctly illustrates referencing a measure from a secondary blended data source named 'Sales Targets'?",
    [
      "[Sales Targets]::[Target Amount]",
      "SUM([Sales Targets].[Target Amount])",
      "GET_SECONDARY('Sales Targets', 'Target Amount')",
      "[Target Amount] (FROM 'Sales Targets')",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "Why is it impossible to publish a 'Blended Data Source' to Tableau Cloud or Tableau Server as a single unified catalog asset?",
    [
      "Tableau Server only supports Microsoft Excel files.",
      "Data blending is not a physical data source; it is an in-memory aggregation evaluated on a sheet-by-sheet basis within a specific workbook.",
      "Tableau Cloud requires all blends to be converted into Python scripts.",
      "Salesforce security policies prohibit publishing more than 10 rows.",
    ],
    1
  ),
];

const DB_CORE = [
  q(
    "t04-v02-q1",
    "What is the primary operational distinction between a Physical Join and Data Blending in Tableau regarding execution order?",
    [
      "Joins aggregate data first then join; Blends join rows first then aggregate.",
      "Joins combine data at the row level before aggregation; Blends query sources independently, aggregate to linking dimensions, and combine post-aggregation.",
      "Joins only work on Excel sheets; Blends only work on SQL Server databases.",
      "There is no operational difference; both create an identical schema in memory.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "How does Data Blending prevent Cartesian join duplication (fanout) when combining daily transaction sales with quarterly sales quotas?",
    [
      "It automatically converts quarterly quotas into row-level daily averages.",
      "It queries each source independently, aggregates daily sales to the quarter level, and matches the quarterly quota 1:1 at view Level of Detail without duplicating rows.",
      "It deletes all transactions except the first sale of each quarter.",
      "It forces the user to write an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "In a Tableau worksheet with blended data, what does an asterisk (*) indicate when a dimension from a secondary data source is placed in the view?",
    [
      "The secondary database connection has timed out.",
      "A single mark in the primary data source corresponds to multiple distinct dimension values in the secondary data source.",
      "The field has been marked as a primary key.",
      "The value represents a mathematical multiplication operator.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "When authoring a calculated field in the Primary data source that references a measure from the Secondary data source, what syntax rule is strictly mandatory?",
    [
      "The secondary field must be unaggregated and enclosed in curly braces { }.",
      "The secondary field must be explicitly aggregated (e.g. SUM, AVG) and written using dot notation: [Secondary Source].[Field].",
      "The primary field must be converted into a discrete string.",
      "The formula must be written using Custom SQL pass-through syntax.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "What happens if an analyst activates an additional linking field (e.g., Segment) in a blend when the secondary target table only contains targets by Region and Year?",
    [
      "Tableau automatically estimates segment targets using machine learning.",
      "Secondary target values turn into NULL because Tableau requires matching values on ALL active linking fields simultaneously.",
      "The primary data source is permanently deleted from the workbook.",
      "The worksheet switches automatically to a Full Outer Join.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "How can an analyst resolve the error: 'Cannot blend the secondary data source because one or more fields use an unsupported aggregation' when using COUNTD from a live connection?",
    [
      "Convert the data sources into in-memory .hyper Data Extracts, which provide temporary table support required for non-additive aggregations.",
      "Change the worksheet mark type to Gantt Bar.",
      "Drag the COUNTD measure into the Pages shelf.",
      "Remove all filters from the primary data source.",
    ],
    0
  ),
  q(
    "t04-v02-q7",
    "Why can an analyst NOT sort a primary dimension directly by a secondary blended calculated measure using the standard toolbar Sort dialog?",
    [
      "Tableau prohibits sorting whenever bar charts are used.",
      "Secondary blended measures are computed post-query at the visualization layer, making them unavailable in the primary table's native database sort dialog.",
      "Secondary sources do not contain numerical values.",
      "Sorting requires a Tableau Creator Server license.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "How can a filter on a linking field be applied across multiple worksheets that have DIFFERENT primary data sources?",
    [
      "Export the workbook as a PDF file and filter in Adobe Acrobat.",
      "Right-click the filter and select 'Apply to Worksheets > All Using Related Data Sources'.",
      "Manually duplicate the filter on every sheet and hide the card.",
      "Convert the filter into a Context Filter with an orange border.",
    ],
    1
  ),
];

const DB_HANDS_ON = [
  q(
    "t04-v03-q1",
    "When connecting to two independent Excel workbooks (Sales.xlsx and Targets.xlsx) in Tableau Desktop, what action explicitly establishes Sales.xlsx as the Primary data source on a new worksheet?",
    [
      "Selecting Sales.xlsx first in the Data Source page before opening the worksheet.",
      "Dragging the first field (dimension or measure) from Sales.xlsx onto the worksheet canvas.",
      "Renaming Sales.xlsx so that its filename begins with an alphabetical prefix 'A_'.",
      "Right-clicking Targets.xlsx and selecting 'Demote to Secondary Connection'.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In the secondary Data Pane, an analyst observes a broken gray chain icon with a diagonal slash next to the [Region] dimension. What does this visual indicator signify?",
    [
      "The Region column in the secondary source is corrupted and cannot be queried.",
      "The field is recognized as a common dimension between the data sources, but the blend relationship is currently inactive.",
      "The database connection has lost SSL encryption certificates.",
      "The field contains duplicate primary key values.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "An analyst creates a calculated field in the Primary data source to compute variance: [Sales] - [Targets].[Quota]. Tableau flags this formula with a compilation error. What is the cause of this error?",
    [
      "Square brackets cannot be used around secondary data source names.",
      "Secondary data source fields must always be aggregated (e.g. SUM), and primary fields must match that aggregation level.",
      "The minus (-) operator is unsupported between blended data connections.",
      "Tableau calculated fields cannot reference fields outside the active database schema.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "After blending a primary State table with a secondary Store Managers table, an asterisk (*) appears in the Store Manager column for several states. What is the root cause of this asterisk display?",
    [
      "The database server query timed out before retrieving the text string.",
      "There are multiple store managers associated with a single state in the secondary source, causing ATTR() to return an asterisk.",
      "The store manager names contain special characters and non-Latin unicode glyphs.",
      "Tableau automatically censors personal customer and employee information.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "What is the most effective hands-on architectural resolution to eliminate the asterisk (*) multi-value error described in Question 4?",
    [
      "Apply an UPPER() string formula to capitalize all manager names.",
      "Rebuild the view making Store Managers the primary data source, or add a finer-grain dimension (like Store ID) from the primary source.",
      "Convert the Store Manager field into a continuous measure.",
      "Change the worksheet visual mark type from Text to Treemap.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "When attempting to blend a secondary live database connection that includes a COUNTD([Customer ID]) measure, Tableau displays: 'Cannot blend the secondary data source because one or more fields use an unsupported aggregation.' How is this resolved?",
    [
      "Delete Customer ID from the primary data source.",
      "Convert the live data source into an in-memory .hyper Data Extract, which natively supports temporary tables.",
      "Replace COUNTD with a running table calculation.",
      "Drag the Customer ID field into the Pages shelf.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "How can an analyst manually define a link relationship between [State] in the primary source and [Province_Name] in the secondary source?",
    [
      "Write an initial SQL query containing a UNION ALL statement.",
      "Navigate to Data > Edit Blend Relationships..., select Custom, click Add, and map State to Province_Name.",
      "Export both files to CSV and merge them manually in Notepad.",
      "Convert both fields into geographic latitude and longitude coordinates.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "An analyst wants a Region filter placed on Sheet 1 to automatically filter Sheet 2, even though Sheet 1 uses Sales as primary and Sheet 2 uses Quotas as primary. Which filter configuration is required?",
    [
      "Select 'Apply to Worksheets > All Using This Data Source'.",
      "Select 'Apply to Worksheets > All Using Related Data Sources'.",
      "Duplicate the filter pill and paste it into Sheet 2's Marks Card.",
      "Convert the filter into a Context Filter with an orange border.",
    ],
    1
  ),
];

const DB_PROJECT = [
  q(
    "t04-v04-q1",
    "What is the fundamental architectural distinction between a Physical Join and Data Blending in Tableau regarding execution order?",
    [
      "Joins aggregate data before joining; Blends join rows at the database level before aggregating.",
      "Joins merge data at the row level before aggregation; Blends query each data source independently, aggregate to linking dimensions, and combine post-aggregation.",
      "Joins are exclusively supported in Tableau Public; Blends require dedicated Tableau Server capacity.",
      "There is zero difference; both operations compile into identical SQL queries.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "How does Data Blending prevent Cartesian join multiplication (fanout) when combining daily transaction sales with quarterly sales quotas?",
    [
      "It automatically divides the quarterly quota by 90 days in Power Query.",
      "It queries each source independently, sums daily sales to the quarter grain, and matches the quarterly quota 1:1 without repeating quota rows.",
      "It drops all sales records except the final day of each quarter.",
      "It forces the user to apply an EXCLUDE Level of Detail expression.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "In a blended worksheet, an analyst observes an asterisk (*) in a column derived from a secondary data source. What does this symbol indicate?",
    [
      "The secondary database connection timed out during execution.",
      "A single mark in the primary data source corresponds to multiple distinct dimension values in the secondary data source.",
      "The field represents an exponential mathematical calculation.",
      "The user has achieved the maximum bonus attainment tier.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "When authoring a calculated field that divides primary sales by secondary targets, which syntax pattern is strictly required?",
    [
      "Both fields must be unaggregated: [Sales] / [Targets].[Quota]",
      "The secondary field must be explicitly aggregated and referenced with dot notation: SUM([Sales]) / SUM([Targets].[Quota])",
      "The formula must be written inside an in-line custom SQL pass-through block.",
      "The primary field must be converted into a discrete string.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "What is the operational impact of activating an unnecessary linking field (e.g. Segment) when the secondary target table only contains targets by Region and Year?",
    [
      "Tableau estimates missing segment targets using linear regression.",
      "Secondary target values turn into NULL because Tableau requires matching values on ALL active linking fields simultaneously.",
      "The primary dataset is permanently deleted from the workbook.",
      "The worksheet converts automatically into a Full Outer Join.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "How can an analyst resolve the error: 'Cannot blend the secondary data source because one or more fields use an unsupported aggregation' when using COUNTD from a live connection?",
    [
      "Delete the secondary data source from the workbook.",
      "Convert the data sources into in-memory .hyper Data Extracts, which provide temporary table support required for non-additive aggregations.",
      "Change the worksheet mark type to Gantt Bar.",
      "Remove all filters from the primary data source.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "Why can a 'Blended Data Source' NOT be published to Tableau Cloud or Tableau Server as a single standalone data source?",
    [
      "Tableau Server only supports single-table CSV files.",
      "Data blending does not create a physical unified table; it is an in-memory query operation performed locally per worksheet.",
      "Tableau Cloud requires all blends to be scripted in Python.",
      "Security policies prohibit publishing more than 100 rows.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "How can a filter on a linking dimension be applied across multiple worksheets that have DIFFERENT primary data sources?",
    [
      "Export the workbook as a PDF file and filter in Adobe Acrobat.",
      "Right-click the filter and select 'Apply to Worksheets > All Using Related Data Sources'.",
      "Manually duplicate the filter on every sheet and hide the card.",
      "Convert the filter into a Context Filter with an orange border.",
    ],
    1
  ),
];

export const TABLEAU_VISUALIZATION_MODULE4_QUIZZES = {
  "t04-v01": DB_INTRO,
  "t04-v02": DB_CORE,
  "t04-v03": DB_HANDS_ON,
  "t04-v04": DB_PROJECT,
};

const ST_INTRO = [
  q(
    "t05-v01-q1",
    "What are the three essential intersecting elements that define a complete Data Story?",
    [
      "SQL Queries, Python Scripts, and Cloud Storage.",
      "Data (The What), Visuals (The How), and Narrative (The Why).",
      "Rows shelf, Columns shelf, and Marks Card.",
      "Worksheets, Dashboards, and Web Authoring Connectors.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "What is the primary operational difference between a Tableau Dashboard and a Tableau Story?",
    [
      "Dashboards are printed as PDFs; Stories can only be opened on Android tablets.",
      "A Dashboard is an interactive layout for open-ended exploration; a Story is an explanatory sequence of story points guiding viewers to conclusions.",
      "Dashboards only connect to Excel; Stories only connect to SQL databases.",
      "Dashboards support up to 50 sheets; Stories are restricted to exactly one worksheet.",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "In business intelligence storytelling, what role does 'The Climax' (The Aha Moment) play in the narrative arc?",
    [
      "It displays the opening slide containing the meeting agenda and team member names.",
      "It isolates the critical root cause or pivotal insight behind the business tension through drill-down evidence.",
      "It provides a 50-page appendix containing raw transaction logs.",
      "It restarts the presentation from the initial slide automatically.",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "Which of the seven canonical Tableau story types is BEST suited for analyzing why two business divisions differ in profitability and exploring how the lower performer can replicate the higher performer?",
    ["Intersections", "Contrast", "Outliers", "Change Over Time"],
    1
  ),
  q(
    "t05-v01-q5",
    "What is the operational purpose of clicking 'Duplicate' rather than 'Blank' when adding a new Story Point in Tableau?",
    [
      "It permanently deletes the preceding story point to save memory.",
      "It copies the exact active visual state, filters, and annotations of the current point, providing a seamless baseline for progressive drill-down.",
      "It exports the workbook directly to Microsoft PowerPoint.",
      "It converts the story point into a live SQL stored procedure.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "How should an analyst prevent unexpected horizontal/vertical scrollbars when embedding a Dashboard into a Tableau Story point?",
    [
      "Set the dashboard sizing in the Dashboard pane to 'Fit to [Story Name]'.",
      "Reduce the browser zoom level to 50%.",
      "Delete all filters and legends from the dashboard.",
      "Convert all dashboard layout containers from Tiled to Floating.",
    ],
    0
  ),
  q(
    "t05-v01-q7",
    "Which caption exemplifies the recommended executive data storytelling best practice?",
    [
      "'Monthly Sales Trend Line Chart'",
      "'Western Region Sales Rose 24% in Q2, Driven by Enterprise Subscription Expansions'",
      "'Dataset Filtered by Region = West and Date = 2024'",
      "'Tableau Worksheet 3 Showing SUM(Sales)'",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "According to data storytelling best practices, what should be the primary objective of the final Story Point in a presentation?",
    [
      "Provide a list of software version release notes.",
      "Deliver an evidence-based resolution with prioritized, concrete operational recommendations and next steps.",
      "Display a blank worksheet canvas to encourage open brainstorming.",
      "Present a dense 60-column cross-tab matrix without commentary.",
    ],
    1
  ),
];

const ST_CORE = [
  q(
    "t05-v02-q1",
    "What are the three essential, intersecting components that define a complete Data Story?",
    [
      "SQL Queries, Python Scripts, and Tableau Server permissions.",
      "Data (The What), Visuals (The How), and Narrative (The Why).",
      "Rows shelf, Columns shelf, and Marks Card.",
      "Data Sources, Relationship Noodles, and Extracts.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "How does Data Storytelling engage human cognitive neuroscience differently than traditional raw data reporting?",
    [
      "It bypasses memory storage entirely to eliminate cognitive load.",
      "It activates language comprehension (Wernicke's), emotional processing (Amygdala), and mirror neurons simultaneously, driving long-term hippocampus memory encoding.",
      "It forces the brain to process calculations using only the cerebellum.",
      "It converts all analytical processing into mathematical equations.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "In the business analytics adaptation of Freytag's classical narrative arc, what occurs during 'The Climax'?",
    [
      "The speaker introduces the agenda and team bios.",
      "The analysis reveals 'The Insight' (Aha Moment) where root-cause drill-downs expose the definitive driver behind business tension.",
      "The executive team signs off on budget allocations.",
      "All dashboard filters are reset to their default unselected state.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "Which of the seven canonical Tableau story types is BEST suited for analyzing why two business divisions differ in profitability and exploring how the lower performer can replicate the higher performer?",
    ["Change Over Time", "Contrast", "Outliers", "Intersections"],
    1
  ),
  q(
    "t05-v02-q5",
    "What does the 60-30-10 color design rule recommend for executive data storytelling dashboards?",
    [
      "60% Red, 30% Green, 10% Yellow for traffic-light alerting.",
      "60% neutral background canvases, 30% muted baseline data/grays, and 10% high-contrast accent color reserved strictly for narrative focus points.",
      "60% of the canvas should be pie charts, 30% bar charts, and 10% text tables.",
      "60% transparency, 30% saturation, and 10% brightness.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "In Tableau Story Points authoring, why is clicking 'Duplicate' preferred over clicking 'Blank' when building a drill-down narrative?",
    [
      "Duplicate permanently deletes previous worksheet versions to optimize file size.",
      "Duplicate preserves the exact visual state, camera zoom, filter settings, and annotations of the active point, providing a seamless baseline for progressive revelation.",
      "Blank story points automatically disable interactive tooltips.",
      "Duplicate converts worksheets into static PNG images.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "How should an analyst prevent unexpected scrollbars when embedding a Dashboard into a Tableau Story Point?",
    [
      "Switch all layout containers from Tiled to Floating.",
      "In the Dashboard pane under Size, configure the dashboard to 'Fit to [Story Name]'.",
      "Reduce the font size of all chart titles to 6pt.",
      "Export the dashboard as a PowerPoint file.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "Which story point caption best illustrates an executive, action-oriented headline rather than a passive chart description?",
    [
      "'Quarterly Sales Line Chart (2021-2024)'",
      "'Western Region Outperformed All Territories in Q2, Generating 44% of Total Corporate Net Margin'",
      "'Breakdown of Subcategories Filtered by Region = West'",
      "'Tableau Worksheet Displaying Sales and Profit Measures'",
    ],
    1
  ),
];

const ST_HANDS_ON = [
  q(
    "t05-v03-q1",
    "When developing a progressive drill-down narrative in Tableau Story Points, why is clicking 'Duplicate' preferred over clicking 'Blank'?",
    [
      "'Duplicate' converts the underlying worksheet into a permanent SQL stored procedure.",
      "'Duplicate' clones the exact camera view, filter states, and zoom coordinates of the active point, allowing seamless incremental drill-down without disorienting the audience.",
      "'Blank' automatically deletes all calculated fields from the active workbook.",
      "'Duplicate' is strictly required by Tableau Server to generate web authoring permissions.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "How should an analyst prevent unexpected scrollbars and container clipping when embedding an interactive Dashboard into a Tableau Story Point?",
    [
      "In the Dashboard pane under Size, configure the dashboard sizing to 'Fit to [Story Name]'.",
      "Switch all dashboard layout containers from Tiled to Floating.",
      "Reduce the font size of all chart titles to 6pt in the formatting workbook theme.",
      "Export the dashboard as an animated GIF file before inserting.",
    ],
    0
  ),
  q(
    "t05-v03-q3",
    "In the business analytics adaptation of Freytag's classical dramatic arc, what is the primary function of Story Point 3 ('The Climax / Aha Moment')?",
    [
      "To display the title slide and team member biographies.",
      "To reveal the definitive operational root-cause bottleneck behind business tension through targeted drill-down evidence.",
      "To present a 50-page appendix of raw unaggregated transaction logs.",
      "To reset all visual filters back to corporate baseline figures.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "What is the operational effect of the 'Update' button on the Tableau Story navigator toolbar?",
    [
      "It refreshes the data source connection against the live production SQL server.",
      "It permanently saves the active story point's current filter, zoom, and annotation adjustments to that specific story point.",
      "It converts the story point into a PDF presentation.",
      "It resets the story point to a blank white canvas.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "Which Tableau feature enables an analyst to display a secondary micro-chart dynamically when hovering over a mark, without adding visual clutter to the main story canvas?",
    [
      "Show Me Panel Auto-Switch",
      "Viz-in-Tooltip (Worksheet > Tooltip > Insert > Sheets)",
      "Dynamic Data Interpreter",
      "Page Shelf Animation Player",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "Which caption best exemplifies the recommended Executive Action Headline formula for a Tableau Story Point?",
    [
      "'Monthly Sales and Profit by Sub-Category Bar Chart'",
      "'Superstore Data Filtered by Category = Furniture and Region = South'",
      "'Tables Category Incurred -$17.7K in Losses Due to Uncontrolled 70% Discounting'",
      "'Worksheet Showing Profit Margin Trend Over Four Fiscal Years'",
    ],
    2
  ),
  q(
    "t05-v03-q7",
    "Which of the seven canonical Tableau story archetypes is specifically designed to isolate anomalous spikes or extreme negative departures from standard clustering?",
    ["Change Over Time", "Outliers", "Intersections", "Factors"],
    1
  ),
  q(
    "t05-v03-q8",
    "According to cognitive ergonomics and Edward Tufte's data-ink ratio, what should a presenter do with redundant legends, gridlines, and axis headers prior to executive delivery?",
    [
      "Maximize their font size and apply bold neon drop-shadows.",
      "Eliminate unnecessary chartjunk so viewer attention remains focused exclusively on the narrative data trend.",
      "Convert all text labels into non-Latin symbols.",
      "Duplicate the legend on both the top and bottom of the canvas.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "Which keyboard shortcut allows a presenter to instantly launch full-screen Presentation Mode in Tableau Desktop, hiding all application toolbars?",
    [
      "Ctrl + Z (Windows) / Cmd + Z (Mac)",
      "F7 (Windows) / Command-Option-T (Mac)",
      "Alt + F4",
      "Shift + Tab",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "When should a business analyst choose a Tableau Story over an interactive Tableau Dashboard?",
    [
      "When frontline operations teams need daily ad-hoc data filtering and slicing.",
      "When pitching strategic capital reallocation or presenting findings to executive leadership who require an explanatory, guided narrative from context to action.",
      "When building a transactional data entry portal for field workers.",
      "When the dataset contains fewer than 10 total rows.",
    ],
    1
  ),
];

const ST_PROJECT = [
  q(
    "t05-v04-q1",
    "What are the three essential intersecting components that define a complete Data Story?",
    [
      "SQL queries, Python scripts, and Tableau Server permissions.",
      "Data (The What), Visuals (The How), and Narrative (The Why).",
      "Rows shelf, Columns shelf, and Marks Card.",
      "Data Sources, Relationships, and Extracts.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "In the business analytics adaptation of Freytag's classical narrative arc, what occurs during 'The Climax'?",
    [
      "The speaker introduces the meeting agenda and team bios.",
      "The analysis reveals 'The Insight' (Aha Moment) where root-cause drill-downs isolate the key operational driver.",
      "The executive team signs off on budget allocations.",
      "All dashboard filters are reset to their default unselected state.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "Which of the seven canonical Tableau story archetypes is specifically designed to isolate anomalous spikes or extreme negative departures from standard clustering?",
    ["Change Over Time", "Outliers", "Intersections", "Factors"],
    1
  ),
  q(
    "t05-v04-q4",
    "In Tableau Story Points authoring, why is clicking 'Duplicate' preferred over clicking 'Blank' when building a progressive drill-down narrative?",
    [
      "Duplicate permanently deletes previous worksheet versions to optimize file size.",
      "Duplicate preserves the exact visual state, camera zoom, filter settings, and annotations, providing a seamless baseline for incremental revelation.",
      "Blank story points automatically disable interactive tooltips.",
      "Duplicate converts worksheets into static PNG images.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "How should an analyst prevent unexpected horizontal/vertical scrollbars when embedding a Dashboard into a Tableau Story point?",
    [
      "Switch all layout containers from Tiled to Floating.",
      "In the Dashboard pane under Size, configure the dashboard to 'Fit to [Story Name]'.",
      "Reduce the font size of all chart titles to 6pt in the formatting workbook theme.",
      "Export the dashboard as an animated GIF file before inserting.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "What does the 60-30-10 color design rule recommend for executive data storytelling dashboards?",
    [
      "60% Red, 30% Green, 10% Yellow for traffic-light alerting.",
      "60% neutral background canvas, 30% muted baseline data/grays, and 10% high-contrast accent color reserved strictly for narrative focus points.",
      "60% of the canvas should be pie charts, 30% bar charts, and 10% text tables.",
      "60% transparency, 30% saturation, and 10% brightness.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "Which Tableau feature enables an analyst to display a secondary micro-chart dynamically when hovering over a mark, without adding visual clutter to the main canvas?",
    [
      "Show Me Panel Auto-Switch",
      "Viz-in-Tooltip (Worksheet > Tooltip > Insert > Sheets)",
      "Dynamic Data Interpreter",
      "Page Shelf Animation Player",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "Which story point caption best illustrates an executive, action-oriented headline rather than a passive chart description?",
    [
      "'Quarterly Sales and Profit by Sub-Category Bar Chart'",
      "'Superstore Data Filtered by Category = Furniture and Region = South'",
      "'Tables Category Incurred -$17.7K in Losses Due to Uncontrolled 70% Discounting'",
      "'Worksheet Showing Profit Margin Trend Over Four Fiscal Years'",
    ],
    2
  ),
  q(
    "t05-v04-q9",
    "What is the operational effect of clicking 'Update' on the Tableau Story navigator toolbar?",
    [
      "It refreshes the data source connection against the live production database.",
      "It permanently saves the active story point's current filter, zoom, and annotation adjustments to that specific story point.",
      "It converts the story point into a PDF presentation.",
      "It resets the story point to a blank white canvas.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "When should a business analyst choose a Tableau Story over an interactive Tableau Dashboard?",
    [
      "When frontline operations teams need daily ad-hoc data filtering and slicing.",
      "When pitching strategic capital reallocation or presenting findings to executive leadership who require an explanatory, guided narrative from context to action.",
      "When building a transactional data entry portal for field workers.",
      "When the dataset contains fewer than 10 total rows.",
    ],
    1
  ),
];

export const TABLEAU_VISUALIZATION_MODULE5_QUIZZES = {
  "t05-v01": ST_INTRO,
  "t05-v02": ST_CORE,
  "t05-v03": ST_HANDS_ON,
  "t05-v04": ST_PROJECT,
};

export const TABLEAU_VISUALIZATION_QUIZZES = {
  ...TABLEAU_VISUALIZATION_MODULE1_QUIZZES,
  ...TABLEAU_VISUALIZATION_MODULE2_QUIZZES,
  ...TABLEAU_VISUALIZATION_MODULE3_QUIZZES,
  ...TABLEAU_VISUALIZATION_MODULE4_QUIZZES,
  ...TABLEAU_VISUALIZATION_MODULE5_QUIZZES,
};
