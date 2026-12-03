/** Authored quizzes from KYK SQL for Data Analysis module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const SQL_INTRO = [
  q(
    "t01-v01-q1",
    "What does SQL stand for, and when was it first standardized by ANSI?",
    [
      "Standard Query Logic; 1995",
      "Structured Query Language; 1986",
      "System Quality Language; 1970",
      "Sequential Query Language; 2000",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "Which SQL command category does the SELECT statement belong to?",
    [
      "DDL (Data Definition Language)",
      "DML (Data Manipulation Language)",
      "DQL (Data Query Language)",
      "TCL (Transaction Control Language)",
    ],
    2
  ),
  q(
    "t01-v01-q3",
    "What is the primary role of a Foreign Key in a relational database?",
    [
      "Uniquely identifies each row inside its own table",
      "References the Primary Key of another table to establish relational links",
      "Automatically indexes text columns for search performance",
      "Encrypts confidential passwords",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "What is the correct logical order of execution for SQL query clauses?",
    [
      "SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
      "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT",
      "WHERE -> FROM -> SELECT -> HAVING -> GROUP BY -> LIMIT",
      "FROM -> SELECT -> WHERE -> ORDER BY -> LIMIT",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "How does the WHERE clause differ from the HAVING clause?",
    [
      "WHERE filters grouped data after aggregation, while HAVING filters raw rows before grouping.",
      "WHERE filters raw rows before grouping, while HAVING filters aggregated group results after GROUP BY.",
      "WHERE is only used with numeric columns, while HAVING is used for text.",
      "There is no difference; they are interchangeable keywords.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "In a SQL LIKE query, what does the '%' wildcard character represent?",
    [
      "Exactly one single character",
      "Zero, one, or multiple characters",
      "Only numeric digits",
      "A space or tab character",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "Which SQL statement category is used to create or alter database table structures (e.g. CREATE, ALTER, DROP)?",
    [
      "DDL (Data Definition Language)",
      "DML (Data Manipulation Language)",
      "DCL (Data Control Language)",
      "TCL (Transaction Control Language)",
    ],
    0
  ),
  q(
    "t01-v01-q8",
    "What is the purpose of the LIMIT clause in a SQL query?",
    [
      "To restrict table column width",
      "To cap the maximum number of rows returned in the query result set",
      "To restrict user access rights",
      "To limit the number of database connections",
    ],
    1
  ),
];

const SQL_CORE = [
  q(
    "t01-v02-q1",
    "What rule governs non-aggregated columns in a SELECT list when using GROUP BY?",
    [
      "Non-aggregated columns must be enclosed in single quotes.",
      "Every non-aggregated column in SELECT must appear in the GROUP BY clause.",
      "Non-aggregated columns are automatically deleted from the result set.",
      "GROUP BY requires all columns to be converted into numbers.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "What is the primary operational difference between the WHERE clause and the HAVING clause?",
    [
      "HAVING filters individual rows before grouping; WHERE filters aggregated groups.",
      "WHERE filters raw individual rows before grouping; HAVING filters aggregated groups after GROUP BY.",
      "WHERE works only with text; HAVING works only with dates.",
      "There is no difference; they are interchangeable keywords.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "Which JOIN type returns all records from the left table and only matching records from the right table?",
    ["INNER JOIN", "LEFT (OUTER) JOIN", "RIGHT (OUTER) JOIN", "FULL (OUTER) JOIN"],
    1
  ),
  q(
    "t01-v02-q4",
    "Which SQL JOIN clause produces a Cartesian product by pairing every row of Table A with every row of Table B?",
    ["INNER JOIN", "SELF JOIN", "CROSS JOIN", "LEFT JOIN"],
    2
  ),
  q(
    "t01-v02-q5",
    "What SQL clause defines a Common Table Expression (CTE) to create a named temporary result set?",
    ["CASE", "WITH", "HAVING", "OVER"],
    1
  ),
  q(
    "t01-v02-q6",
    "How does the SQL aggregate function COUNT(*) differ from COUNT(column_name)?",
    [
      "COUNT(*) counts non-null rows; COUNT(col) counts all rows including NULLs.",
      "COUNT(*) counts all rows including NULLs; COUNT(col) counts only non-null values in that column.",
      "COUNT(*) works only on numeric data.",
      "COUNT(col) deletes duplicate records automatically.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "What is the primary function of the SQL CASE statement?",
    [
      "To encrypt database passwords",
      "To execute conditional IF-THEN logic and return specified values based on boolean checks",
      "To format column header text to uppercase",
      "To convert relational tables into JSON documents",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "What query technique allows pivoting row categories into distinct summary columns in a single query?",
    [
      "Combining SUM/COUNT aggregate functions with CASE statements (Conditional Aggregation)",
      "Executing multiple DELETE statements",
      "Using ORDER BY DESC on text columns",
      "Applying CROSS JOIN to entire databases",
    ],
    0
  ),
];

const SQL_HANDS_ON = [
  q(
    "t01-v03-q1",
    "Which SQL clause is used to filter individual rows before any GROUP BY aggregation takes place?",
    ["HAVING", "WHERE", "ORDER BY", "LIMIT"],
    1
  ),
  q(
    "t01-v03-q2",
    "What happens when a LEFT JOIN finds no matching key record in the right table?",
    [
      "The row from the left table is dropped",
      "An error is raised",
      "Right-table columns in the output return NULL",
      "The query defaults to a CROSS JOIN",
    ],
    2
  ),
  q(
    "t01-v03-q3",
    "Which SQL wildcard character in a LIKE clause matches any sequence of zero or more characters?",
    ["_ (underscore)", "% (percent)", "* (asterisk)", "? (question mark)"],
    1
  ),
  q(
    "t01-v03-q4",
    "If a query contains a GROUP BY clause, what rule applies to non-aggregated columns in the SELECT list?",
    [
      "They can be omitted or included freely",
      "Every non-aggregated column in SELECT must appear in GROUP BY",
      "Non-aggregated columns are automatically converted to strings",
      "They must be sorted in descending order",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "What function can be used to prevent a division-by-zero error in SQL math calculations?",
    ["COALESCE(denom, 0)", "NULLIF(denom, 0)", "ABS(denom)", "ROUND(denom)"],
    1
  ),
  q(
    "t01-v03-q6",
    "Which clause introduces a Common Table Expression (CTE) in SQL?",
    ["CREATE CTE", "WITH", "DEFINE", "CASE"],
    1
  ),
  q(
    "t01-v03-q7",
    "How does COUNT(*) differ from COUNT(column_name)?",
    [
      "COUNT(*) counts all rows including NULLs; COUNT(col) counts only non-null values in that column",
      "COUNT(*) ignores NULLs; COUNT(col) includes NULLs",
      "They perform identical operations",
      "COUNT(col) deletes duplicate records automatically",
    ],
    0
  ),
  q(
    "t01-v03-q8",
    "What SQL keyword allows introducing IF-THEN-ELSE conditional logic directly inside a SELECT query?",
    ["IFELSE", "SWITCH", "CASE", "DECODE"],
    2
  ),
];

const SQL_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary benefit of defining a Common Table Expression (CTE) using the WITH clause in a complex analysis query?",
    [
      "It permanently creates a new table in the physical database disk",
      "It breaks complex multi-stage queries into readable, modular, and maintainable temporary result sets",
      "It automatically encrypts all confidential customer columns",
      "It eliminates the need for FROM and WHERE clauses",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "Which SQL function prevents division-by-zero errors when calculating ratios in SQL queries?",
    [
      "COALESCE(denominator, 0)",
      "NULLIF(denominator, 0)",
      "ABS(denominator)",
      "ROUND(denominator)",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "Why is it recommended to filter rows early using a WHERE clause rather than performing filtering in HAVING after aggregation?",
    [
      "WHERE works only on text columns",
      "Filtering early reduces the number of rows processed by GROUP BY, significantly improving query performance",
      "HAVING cannot evaluate numeric columns",
      "WHERE automatically creates indexes on all joined tables",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "Which query technique allows pivoting categorical row values into distinct summary columns in a single SQL result?",
    [
      "Combining SUM() or COUNT() with CASE WHEN statements (Conditional Aggregation)",
      "Executing multiple DELETE statements",
      "Using ORDER BY DESC on text columns",
      "Applying a CROSS JOIN across all tables",
    ],
    0
  ),
  q(
    "t01-v04-q5",
    "What is the primary purpose of writing a clear README and documenting ER diagrams for an SQL portfolio project?",
    [
      "To pass database security audits automatically",
      "To articulate business context, table relationships, and analytical insights clearly for technical and non-technical stakeholders",
      "To increase SQL query execution speed",
      "To convert SQL code into HTML pages",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "What result does COALESCE(column, 0) return when the specified column value is NULL?",
    ["NULL", "0", "An execution error", "The total row count"],
    1
  ),
  q(
    "t01-v04-q7",
    "Which SQL JOIN approach is used to isolate records in Table A that have no matching key entry in Table B?",
    [
      "INNER JOIN Table B ON A.id = B.id",
      "LEFT JOIN Table B ON A.id = B.id WHERE B.id IS NULL",
      "CROSS JOIN Table B",
      "RIGHT JOIN Table B WHERE A.id IS NOT NULL",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "Why should SELECT * be avoided in production data analysis queries?",
    [
      "SELECT * is not supported in ANSI SQL",
      "It retrieves unnecessary data, increases network I/O overhead, and can break downstream applications if table schemas change",
      "SELECT * deletes NULL rows automatically",
      "SELECT * disables database indexing",
    ],
    1
  ),
];

export const SQL_FOR_DATA_ANALYSIS_MODULE1_QUIZZES = {
  "t01-v01": SQL_INTRO,
  "t01-v02": SQL_CORE,
  "t01-v03": SQL_HANDS_ON,
  "t01-v04": SQL_PROJECT,
};

const JA_INTRO = [
  q(
    "t02-v01-q1",
    "What is the primary difference between an INNER JOIN and a LEFT JOIN?",
    [
      "INNER JOIN works only with numbers; LEFT JOIN works with text.",
      "INNER JOIN returns only matching records from both tables; LEFT JOIN returns all records from the left table plus matching records from the right.",
      "LEFT JOIN deletes non-matching rows from the database.",
      "INNER JOIN is used only in subqueries.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "How does COUNT(*) differ from COUNT(column_name)?",
    [
      "COUNT(*) ignores NULLs; COUNT(column_name) includes NULLs.",
      "COUNT(*) counts all rows in the group including NULLs; COUNT(column_name) counts only non-NULL values in that column.",
      "COUNT(*) works only on indexed primary keys.",
      "There is no difference between them.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "Which SQL clause is used to filter aggregated group summaries after GROUP BY has executed?",
    ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    1
  ),
  q(
    "t02-v01-q4",
    "What rule applies to non-aggregated columns in a SELECT statement that contains a GROUP BY clause?",
    [
      "Non-aggregated columns are automatically converted to uppercase.",
      "Every non-aggregated column in the SELECT list must be included in the GROUP BY clause.",
      "Non-aggregated columns must be wrapped in single quotes.",
      "They must be placed after the ORDER BY clause.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "In a LEFT JOIN, what values appear in the right-table columns when no matching key is found?",
    ["0", "An empty string ''", "NULL", "False"],
    2
  ),
  q(
    "t02-v01-q6",
    "What is the logical order of query execution in SQL?",
    [
      "SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
      "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT",
      "WHERE -> FROM -> SELECT -> GROUP BY -> HAVING -> LIMIT",
      "FROM -> SELECT -> WHERE -> HAVING -> ORDER BY",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "How do aggregate functions like SUM() and AVG() handle NULL values in a column?",
    [
      "They throw a runtime division error.",
      "They treat NULL as 0.",
      "They ignore NULL values when calculating the sum or average.",
      "They convert the entire result to NULL.",
    ],
    2
  ),
  q(
    "t02-v01-q8",
    "What is a 'join fanout' error in data analytics?",
    [
      "A database crash caused by missing indexes.",
      "Unexpected multiplication/duplication of rows caused by joining on non-unique (one-to-many) keys, inflating SUM totals.",
      "Using too many columns in a GROUP BY clause.",
      "Sorting data in descending order.",
    ],
    1
  ),
];

const JA_CORE = [
  q(
    "t02-v02-q1",
    "What rule governs non-aggregated columns in a SELECT list when a GROUP BY clause is present?",
    [
      "Non-aggregated columns must be enclosed in single quotes.",
      "Every non-aggregated column in SELECT must appear in the GROUP BY clause.",
      "Non-aggregated columns are automatically converted to uppercase.",
      "GROUP BY requires all columns to be numeric types.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "How does the WHERE clause differ from the HAVING clause?",
    [
      "WHERE filters aggregated groups after GROUP BY; HAVING filters raw rows before grouping.",
      "WHERE filters raw individual rows before grouping; HAVING filters aggregated groups after GROUP BY.",
      "WHERE works only with numbers; HAVING works only with text strings.",
      "There is no difference between WHERE and HAVING.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "Which JOIN type preserves all records from the left table and returns NULL for unmatched right-table attributes?",
    ["INNER JOIN", "LEFT (OUTER) JOIN", "RIGHT (OUTER) JOIN", "CROSS JOIN"],
    1
  ),
  q(
    "t02-v02-q4",
    "What causes a 'Join Fanout' error when joining relational tables?",
    [
      "Missing indexes on primary key columns.",
      "Joining on non-unique (one-to-many) keys, which duplicates primary rows and inflates SUM/COUNT totals.",
      "Using too many columns in the SELECT clause.",
      "Sorting data in descending order using ORDER BY.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "How can you simulate a FULL OUTER JOIN in MySQL databases that do not support it natively?",
    [
      "Combine an INNER JOIN and a CROSS JOIN using INTERSECT.",
      "Combine a LEFT JOIN and a RIGHT JOIN using UNION.",
      "Use a SELF JOIN with a GROUP BY clause.",
      "Use a subquery in the HAVING clause.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "How do aggregate functions like SUM() and AVG() handle NULL values?",
    [
      "They throw a database runtime exception.",
      "They treat NULL as 0 during calculation.",
      "They ignore NULL values during calculation.",
      "They return NULL for the entire query result.",
    ],
    2
  ),
  q(
    "t02-v02-q7",
    "What is the primary difference between Window Functions and Aggregate Functions?",
    [
      "Window functions reduce rows into single summaries, while aggregate functions preserve row count.",
      "Aggregate functions collapse rows into summaries; Window functions calculate summaries while preserving all original rows.",
      "Window functions can only be used with text data.",
      "Aggregate functions require the OVER() clause.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "Which query technique isolates records in Table A that do NOT exist in Table B?",
    [
      "INNER JOIN Table B ON A.id = B.id",
      "LEFT JOIN Table B ON A.id = B.id WHERE B.id IS NULL (Anti-Join)",
      "CROSS JOIN Table B",
      "FULL JOIN Table B WHERE A.id IS NOT NULL",
    ],
    1
  ),
];

const JA_HANDS_ON = [
  q(
    "t02-v03-q1",
    "What result is produced for right-table attributes in a LEFT JOIN query when a left-table row has no matching key in the right table?",
    [
      "The left-table row is dropped from the result.",
      "The query throws a primary key violation runtime error.",
      "Right-table columns are populated with NULL values.",
      "Right-table columns are populated with 0 or empty strings.",
    ],
    2
  ),
  q(
    "t02-v03-q2",
    "How does the aggregate function COUNT(*) differ from COUNT(column_name)?",
    [
      "COUNT(*) ignores NULLs while COUNT(column_name) includes them.",
      "COUNT(*) counts all rows in the group including NULLs; COUNT(column_name) counts only non-NULL values.",
      "COUNT(*) works only on integer columns, whereas COUNT(column_name) works on text.",
      "Both functions produce identical results under all circumstances.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "Which SQL clause is specifically designed to filter aggregated group summary values after a GROUP BY clause has executed?",
    ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    1
  ),
  q(
    "t02-v03-q4",
    "What is the non-aggregated column rule when executing a SQL query containing a GROUP BY clause?",
    [
      "Non-aggregated columns may appear freely without grouping.",
      "Every non-aggregated column in the SELECT list must appear in the GROUP BY clause.",
      "Non-aggregated columns must be listed after the ORDER BY clause.",
      "Non-aggregated columns are automatically cast to floating-point numbers.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "Which query technique (Anti-Join) isolates records in Table A that do NOT exist in Table B?",
    [
      "INNER JOIN Table B ON A.id = B.id",
      "LEFT JOIN Table B ON A.id = B.id WHERE B.id IS NULL",
      "CROSS JOIN Table B ON A.id = B.id",
      "FULL JOIN Table B WHERE A.id IS NOT NULL",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "What causes a 'Join Fanout' error in SQL data analysis?",
    [
      "Missing indexes on every column.",
      "Joining on non-unique (one-to-many) keys, which duplicates primary rows and inflates SUM/COUNT aggregate totals.",
      "Using too many columns in the SELECT clause.",
      "Sorting data in descending order using ORDER BY.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "What keyword introduces a Common Table Expression (CTE) to create a named temporary result set?",
    ["CASE", "WITH", "HAVING", "OVER"],
    1
  ),
  q(
    "t02-v03-q8",
    "Why is pre-aggregating data before joining recommended when working with lower-granularity transactional tables?",
    [
      "It automatically creates permanent physical tables.",
      "It prevents row duplication/fanout and significantly improves query execution speed.",
      "It converts SQL queries into Python pandas code.",
      "It forces the database engine to use CROSS JOIN.",
    ],
    1
  ),
];

const JA_PROJECT = [
  q(
    "t02-v04-q1",
    "What is the primary benefit of pre-aggregating data in a CTE before joining it to a primary table in a capstone project?",
    [
      "It permanently creates a new table in the physical database disk",
      "It prevents join fanout and eliminates row multiplication that inflates SUM and COUNT totals",
      "It automatically encrypts all confidential customer columns",
      "It eliminates the need for FROM and WHERE clauses",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "Which SQL query pattern is specifically used as an Anti-Join to identify records in Table A that have no match in Table B?",
    [
      "INNER JOIN Table B ON A.id = B.id",
      "LEFT JOIN Table B ON A.id = B.id WHERE B.id IS NULL",
      "CROSS JOIN Table B",
      "RIGHT JOIN Table B WHERE A.id IS NOT NULL",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Why does filtering a right-table column in the WHERE clause of a LEFT JOIN convert it into an implicit INNER JOIN?",
    [
      "WHERE clauses only accept numeric comparison operators",
      "Unmatched rows generate NULL for right columns, and WHERE filters evaluate NULL as FALSE, dropping unmatched rows",
      "LEFT JOIN is not supported in ANSI SQL standards",
      "WHERE clauses automatically re-index primary key columns",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "Which SQL function prevents division-by-zero errors when calculating ratio metrics in SQL analytical queries?",
    [
      "COALESCE(denominator, 0)",
      "NULLIF(denominator, 0)",
      "ABS(denominator)",
      "ROUND(denominator)",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "What rule governs non-aggregated columns in a SELECT statement that contains a GROUP BY clause?",
    [
      "Non-aggregated columns must be enclosed in single quotes",
      "Every non-aggregated column in the SELECT list must appear in the GROUP BY clause",
      "Non-aggregated columns must be ordered in descending order",
      "Non-aggregated columns are automatically deleted from the result set",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "What is the key functional difference between Window Functions (OVER) and Aggregate Functions (GROUP BY)?",
    [
      "Window functions collapse rows into summaries; aggregate functions preserve all original rows",
      "Aggregate functions collapse rows into summary rows; Window functions compute relative metrics while preserving all original rows",
      "Window functions work only with text data",
      "Aggregate functions require the OVER() clause",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "Which query technique allows pivoting categorical row values into distinct summary columns in a single SQL result?",
    [
      "Combining SUM() or COUNT() with CASE WHEN statements (Conditional Aggregation)",
      "Executing multiple DELETE statements",
      "Using ORDER BY DESC on text columns",
      "Applying a CROSS JOIN across all tables",
    ],
    0
  ),
  q(
    "t02-v04-q8",
    "What essential component transforms a SQL data analysis project into a recruiter-ready portfolio project on GitHub?",
    [
      "Removing all comments and documentation from SQL files",
      "Clear README documentation with business problem formulation, ER diagrams, clean query logic, and key analytical findings",
      "Storing raw binary database files directly in the Git repository",
      "Omitting query execution output tables",
    ],
    1
  ),
];

export const SQL_FOR_DATA_ANALYSIS_MODULE2_QUIZZES = {
  "t02-v01": JA_INTRO,
  "t02-v02": JA_CORE,
  "t02-v03": JA_HANDS_ON,
  "t02-v04": JA_PROJECT,
};

const WF_INTRO = [
  q(
    "t03-v01-q1",
    "What is the primary fundamental difference between regular GROUP BY aggregate functions and SQL Window Functions?",
    [
      "Group BY functions run faster than window functions on all database engines.",
      "Group BY functions collapse multiple rows into single summary rows, whereas Window Functions perform calculations while retaining all original rows.",
      "Window functions can only process integer columns, while GROUP BY processes strings.",
      "Window functions delete duplicate records automatically from the database.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "Which clause is compulsory in SQL syntax to convert a standard function into a Window Function?",
    ["GROUP BY", "HAVING", "OVER()", "PARTITION BY"],
    2
  ),
  q(
    "t03-v01-q3",
    "At which stage of SQL logical query execution are Window Functions evaluated?",
    [
      "WHERE clause stage (Step 2)",
      "GROUP BY clause stage (Step 3)",
      "HAVING clause stage (Step 5)",
      "SELECT clause stage (Step 6)",
    ],
    3
  ),
  q(
    "t03-v01-q4",
    "Why will attempting to filter on a window function result directly in a WHERE clause (e.g., WHERE ROW_NUMBER() = 1) fail?",
    [
      "ROW_NUMBER() is not supported in ANSI SQL.",
      "The WHERE clause is evaluated BEFORE window functions are calculated in SQL logical execution order.",
      "Window functions can only be used in UPDATE statements.",
      "WHERE clauses only accept comparison operators on primary keys.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "What happens when the PARTITION BY clause is completely omitted from an OVER() expression?",
    [
      "The query raises a syntax error.",
      "The window function operates over the entire result set as a single partition.",
      "The database automatically partitions the data by primary key.",
      "The window function returns NULL for all rows.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "Which ranking window function assigns sequential numbers to tied rows without leaving gaps or repeating numbers for unique ordering?",
    ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "NTILE()"],
    2
  ),
  q(
    "t03-v01-q7",
    "How do RANK() and DENSE_RANK() differ when handling tied values in an ORDER BY sequence?",
    [
      "RANK() skips subsequent rank numbers after ties; DENSE_RANK() assigns contiguous rank numbers without gaps.",
      "DENSE_RANK() skips rank numbers after ties; RANK() does not.",
      "RANK() works only on text strings; DENSE_RANK() works on numbers.",
      "Both functions produce identical results under all circumstances.",
    ],
    0
  ),
  q(
    "t03-v01-q8",
    "Which navigation window function retrieves a value from a preceding row relative to the current row?",
    ["LEAD()", "LAG()", "FIRST_VALUE()", "NTH_VALUE()"],
    1
  ),
];

const WF_CORE = [
  q(
    "t03-v02-q1",
    "What is the key functional difference between GROUP BY and Window Functions?",
    [
      "GROUP BY operates only on integer data types.",
      "GROUP BY collapses multiple rows into single summary rows, whereas Window Functions compute metrics while preserving all individual rows.",
      "Window Functions automatically create indexes on primary key columns.",
      "GROUP BY permits filtering inside the SELECT clause directly.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "At which stage of SQL logical query execution are Window Functions evaluated?",
    [
      "Step 2 (WHERE clause)",
      "Step 3 (GROUP BY clause)",
      "Step 5 (HAVING clause)",
      "Step 6 (SELECT clause)",
    ],
    3
  ),
  q(
    "t03-v02-q3",
    "Why will attempting to filter directly on a Window Function in a WHERE clause (e.g. WHERE ROW_NUMBER() = 1) cause an error?",
    [
      "ROW_NUMBER() is deprecated in modern ANSI SQL.",
      "The WHERE clause is evaluated BEFORE SELECT in SQL logical execution order, so window function outputs do not exist yet when WHERE runs.",
      "WHERE clauses only accept numeric comparison operators.",
      "Window functions require full outer joins to execute.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "How do RANK() and DENSE_RANK() differ when assigning ranks to tied values?",
    [
      "RANK() leaves gaps after ties (e.g. 1, 2, 2, 4), whereas DENSE_RANK() assigns contiguous rank numbers without gaps (e.g. 1, 2, 2, 3).",
      "DENSE_RANK() leaves gaps after ties, whereas RANK() does not.",
      "RANK() works only on text strings; DENSE_RANK() works only on numbers.",
      "Both functions assign unique numbers to every row ignoring ties.",
    ],
    0
  ),
  q(
    "t03-v02-q5",
    "What is the default window frame specification when an ORDER BY clause is present inside OVER()?",
    [
      "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
      "RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
      "ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING",
      "GROUPS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "Why does LAST_VALUE(column) often return the current row's value instead of the true final partition value unless a frame is expanded?",
    [
      "LAST_VALUE() is restricted to single-row tables.",
      "The default ORDER BY frame ends at CURRENT ROW, restricting the window from looking ahead to the true end of the partition.",
      "LAST_VALUE() requires a CROSS JOIN to calculate the final row.",
      "LAST_VALUE() ignores non-null entries.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "Which navigation window function retrieves data from a preceding row relative to the current row position?",
    ["LEAD()", "LAG()", "FIRST_VALUE()", "NTILE()"],
    1
  ),
  q(
    "t03-v02-q8",
    "In SQL query optimization research, what does the 'Segmented Sort (SS)' technique accomplish when processing window functions?",
    [
      "It deletes duplicated rows from memory.",
      "It leverages pre-existing input ordering to sort smaller individual relation segments, avoiding expensive full-table sorts.",
      "It converts SQL queries into Python pandas dataframes.",
      "It enforces strict primary key constraints.",
    ],
    1
  ),
];

const WF_HANDS_ON = [
  q(
    "t03-v03-q1",
    "Which window query correctly calculates a cumulative running total of payments ordered by date?",
    [
      "SELECT SUM(payment_amount) FROM single_rental GROUP BY rental_date;",
      "SELECT SUM(payment_amount) OVER (ORDER BY rental_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM single_rental;",
      "SELECT SUM(payment_amount) OVER (PARTITION BY rental_date) FROM single_rental;",
      "SELECT AVG(payment_amount) OVER (ROWS 3 PRECEDING) FROM single_rental;",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "Why is a Common Table Expression (CTE) required when filtering for top-ranked rows (e.g., WHERE rank = 1)?",
    [
      "Window functions cannot be used with ORDER BY.",
      "Window functions are evaluated in the SELECT clause (Step 6), after WHERE (Step 2) has already executed.",
      "CTEs are mandatory for all SQL joins.",
      "WHERE rank = 1 causes an infinite loop in PostgreSQL.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "What does the 3rd argument in LEAD(users, 7, -1) specify?",
    [
      "The number of rows to look ahead.",
      "The default fallback value returned when no row exists 7 days ahead (e.g. boundary rows).",
      "The column to partition by.",
      "The maximum number of total rows.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "Which frame specification evaluates a sliding average over the 2 previous rows, current row, and 3 following rows?",
    [
      "ROWS BETWEEN 3 PRECEDING AND 2 FOLLOWING",
      "ROWS BETWEEN 2 PRECEDING AND 3 FOLLOWING",
      "RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
      "GROUPS BETWEEN 2 PRECEDING AND 3 PRECEDING",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "Which query pattern isolates and deduplicates records by keeping only the earliest instance of each unique email?",
    [
      "SELECT DISTINCT * FROM users GROUP BY email;",
      "WITH cte AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at ASC) AS rn FROM users) SELECT * FROM cte WHERE rn = 1;",
      "SELECT email, COUNT(*) FROM users HAVING COUNT(*) > 1;",
      "SELECT *, RANK() OVER (ORDER BY email) FROM users WHERE rank = 1;",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "What is the formula to compute month-over-month revenue growth percentage using LAG()?",
    [
      "ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 2)",
      "LAG(revenue) OVER (ORDER BY month) / 100",
      "SUM(revenue) OVER (PARTITION BY month)",
      "DENSE_RANK() OVER (ORDER BY revenue DESC)",
    ],
    0
  ),
];

const WF_PROJECT = [
  q(
    "t03-v04-q1",
    "What is the primary benefit of pre-aggregating or filtering data inside a CTE before applying a window function in analysis?",
    [
      "It automatically creates permanent database tables on disk.",
      "It simplifies complex query logic, improves readability, and prevents unnecessary full-table window calculations.",
      "It encrypts sensitive user data columns.",
      "It eliminates the requirement for ORDER BY clauses.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "Why is a Common Table Expression (CTE) necessary when filtering query results based on a window function output?",
    [
      "Window functions can only run inside UPDATE statements.",
      "Window functions execute during the SELECT stage (Step 6), after the WHERE clause (Step 2) has already completed.",
      "CTEs are required for all SQL aggregation queries.",
      "Direct filtering causes database deadlocks.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "Which window frame specification ensures LAST_VALUE(revenue) evaluates across the entire partition rather than stopping at the current row?",
    [
      "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
      "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
      "ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING",
      "RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "Which database indexing strategy yields the highest performance boost for queries containing PARTITION BY category and ORDER BY date?",
    [
      "Creating a composite index on (category, date).",
      "Creating a single-column index on the primary key only.",
      "Disabling all table indexes during query execution.",
      "Creating an index on the SELECT projection columns only.",
    ],
    0
  ),
  q(
    "t03-v04-q5",
    "How can an analyst calculate month-over-month revenue growth percentage cleanly in SQL?",
    [
      "SUM(revenue) OVER (PARTITION BY month)",
      "(revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) * 100.0",
      "LEAD(revenue) OVER (ORDER BY month) / 100",
      "DENSE_RANK() OVER (ORDER BY revenue DESC)",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "What is the key functional difference between ROW_NUMBER() and DENSE_RANK() when ranking tied values?",
    [
      "ROW_NUMBER() assigns contiguous unique numbers ignoring ties; DENSE_RANK() assigns identical ranks to ties without skipping numbers.",
      "DENSE_RANK() leaves gaps after ties; ROW_NUMBER() does not.",
      "ROW_NUMBER() works only on string columns.",
      "Both functions produce identical results under all circumstances.",
    ],
    0
  ),
];

export const SQL_FOR_DATA_ANALYSIS_MODULE3_QUIZZES = {
  "t03-v01": WF_INTRO,
  "t03-v02": WF_CORE,
  "t03-v03": WF_HANDS_ON,
  "t03-v04": WF_PROJECT,
};

const SP_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary definition of a Stored Procedure in SQL databases?",
    [
      "A temporary file saved on the client computer's hard drive.",
      "A precompiled group of SQL statements stored as a named object in the database server.",
      "A visual chart tool inside SQL Server Management Studio.",
      "A standard table column constraint.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "Why do stored procedures reduce network traffic compared to sending raw SQL queries?",
    [
      "They compress the database table data automatically.",
      "Only the procedure name and parameters are passed over the network instead of full multi-line SQL code.",
      "They eliminate the need for network connections.",
      "They run exclusively on local offline spreadsheets.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "How do stored procedures improve security in database architecture?",
    [
      "By converting all table names to random numbers.",
      "By allowing users to execute procedures without granting direct access to underlying tables, reducing SQL injection risks.",
      "By requiring biometric passwords for every query.",
      "By disabling network permissions.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "Which keyword is used in SQL Server (T-SQL) to run a stored procedure?",
    ["CALL", "RUN", "EXEC (or EXECUTE)", "START"],
    2
  ),
  q(
    "t04-v01-q5",
    "Which SQL keyword statement is used in MySQL to execute a stored procedure?",
    ["EXEC", "CALL", "PERFORM", "FETCH"],
    1
  ),
  q(
    "t04-v01-q6",
    "What is the function of an OUTPUT parameter in a stored procedure?",
    [
      "To pass input values into the procedure.",
      "To return a calculated value or status code back to the calling program.",
      "To print text logs to the desktop console.",
      "To delete table columns automatically.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "Which SQL statement modifies an existing stored procedure without dropping existing permissions?",
    ["UPDATE PROCEDURE", "MODIFY PROCEDURE", "ALTER PROCEDURE", "CHANGE PROCEDURE"],
    2
  ),
  q(
    "t04-v01-q8",
    "Why does a stored procedure execute faster on repeated calls after its initial execution?",
    [
      "It deletes old table records.",
      "The database engine compiles and stores its execution plan in the cache/buffer pool for instant reuse.",
      "It converts the SQL database into flat CSV files.",
      "It bypasses data type validation.",
    ],
    1
  ),
];

const SP_CORE = [
  q(
    "t04-v02-q1",
    "Why does a stored procedure execute faster on repeated calls compared to raw ad-hoc SQL queries?",
    [
      "Stored procedures bypass table security checks completely.",
      "The database engine compiles and stores its execution plan in the cache/buffer pool for instant reuse.",
      "Stored procedures convert all relational tables into flat CSV text files.",
      "Stored procedures automatically disable indexes during execution.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "What is the primary operational purpose of adding 'SET NOCOUNT ON' at the start of a T-SQL stored procedure?",
    [
      "To prevent users from viewing table column names.",
      "To suppress 'rows affected' messages, reducing network traffic and preventing parsing issues in client apps.",
      "To convert all null values into zeros automatically.",
      "To force the procedure to recompile on every execution.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "Which parameter type allows a stored procedure to return a scalar value or generated key back to the calling script?",
    ["IN parameter", "DEFAULT parameter", "OUTPUT (or OUT) parameter", "STATIC parameter"],
    2
  ),
  q(
    "t04-v02-q4",
    "In structured exception handling (TRY...CATCH), what occurs when an error is encountered inside a BEGIN TRY block?",
    [
      "The database server shuts down immediately.",
      "Execution transfers immediately to the associated BEGIN CATCH block.",
      "The query ignores the error and continues to the next line.",
      "All database tables are automatically dropped.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "Which diagnostic T-SQL system function retrieves the text description of an error inside a CATCH block?",
    ["ERROR_NUMBER()", "ERROR_MESSAGE()", "ERROR_LINE()", "ERROR_STATE()"],
    1
  ),
  q(
    "t04-v02-q6",
    "Why is using database CURSORS inside stored procedures generally discouraged for large datasets?",
    [
      "Cursors process data row-by-row, causing high CPU/memory consumption compared to set-based SQL.",
      "Cursors are unsupported in SQL Server Management Studio.",
      "Cursors automatically delete source table rows upon reading.",
      "Cursors cannot process text data types.",
    ],
    0
  ),
  q(
    "t04-v02-q7",
    "What phenomenon occurs when a stored procedure reuses an execution plan compiled for specific parameter values that may not suit later calls?",
    ["SQL Injection", "Parameter Sniffing (suboptimal plan reuse)", "Deadlocking", "Table Truncation"],
    1
  ),
  q(
    "t04-v02-q8",
    "How do parameterized stored procedures enhance database security?",
    [
      "They encrypt all database tables with AES-256.",
      "They separate SQL code from input parameters, preventing malicious input from altering query structure (SQL Injection).",
      "They prevent users from establishing database network connections.",
      "They disable user login authentication.",
    ],
    1
  ),
];

const SP_HANDS_ON = [
  q(
    "t04-v03-q1",
    "Which T-SQL statement is used to execute a stored procedure that requires an input parameter?",
    [
      "RUN sp_GetEmployee 5;",
      "EXEC sp_GetEmployee @EmpID = 5;",
      "CALL sp_GetEmployee(5);",
      "START PROCEDURE sp_GetEmployee WITH 5;",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In MySQL, which command is used to execute a stored procedure named 'ProcessOrders'?",
    ["EXEC ProcessOrders();", "CALL ProcessOrders();", "RUN ProcessOrders();", "DO ProcessOrders();"],
    1
  ),
  q(
    "t04-v03-q3",
    "What is the primary function of an OUTPUT (or OUT) parameter in a stored procedure?",
    [
      "To filter input rows in a WHERE clause.",
      "To return a calculated value or generated key back to the calling environment.",
      "To format query results into HTML.",
      "To automatically delete source table rows upon execution.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "Which function captures the most recently generated identity value after an INSERT statement within the current scope?",
    ["@@IDENTITY", "SCOPE_IDENTITY()", "IDENT_CURRENT()", "LAST_INSERT_ID()"],
    1
  ),
  q(
    "t04-v03-q5",
    "What is the operational benefit of adding 'SET NOCOUNT ON' at the beginning of a T-SQL stored procedure?",
    [
      "It prevents users from viewing table column names.",
      "It suppresses 'rows affected' messages, reducing network chatter and improving execution speed.",
      "It encrypts stored procedure code on disk.",
      "It forces the database to recompile the procedure on every run.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "Which block framing keywords enclose multiple SQL statements inside a T-SQL stored procedure?",
    ["START ... STOP", "BEGIN ... END", "OPEN ... CLOSE", "TRY ... FINALLY"],
    1
  ),
  q(
    "t04-v03-q7",
    "In structured error handling, what action occurs immediately when an error is triggered inside a BEGIN TRY block?",
    [
      "The database server restarts.",
      "Control transfers immediately to the corresponding BEGIN CATCH block.",
      "The procedure ignores the error and continues to the next line.",
      "All database tables are dropped.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "Why are set-based SQL queries preferred over database CURSORs inside stored procedures?",
    [
      "Cursors process data row-by-row, incurring high CPU and memory overhead compared to set-based operations.",
      "Cursors are unsupported in production database engines.",
      "Cursors cannot process numeric data types.",
      "Cursors automatically lock the entire database indefinitely.",
    ],
    0
  ),
];

const SP_PROJECT = [
  q(
    "t04-v04-q1",
    "What is the primary architectural advantage of executing business logic via stored procedures rather than client-side SQL?",
    [
      "Stored procedures eliminate the need for primary keys.",
      "They execute precompiled query plans from cache, reduce network traffic, and enforce centralized access security.",
      "Stored procedures convert relational tables into flat CSV files.",
      "They bypass database locking entirely.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "What is the primary role of adding SET NOCOUNT ON at the start of a T-SQL stored procedure?",
    [
      "It prevents users from viewing column names.",
      "It suppresses 'rows affected' DONE_IN_PROC network messages, reducing network traffic and parsing issues.",
      "It automatically converts NULL values into zero.",
      "It forces the engine to recompile on every call.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "How do parameterized stored procedures protect database applications against SQL Injection attacks?",
    [
      "They encrypt all database tables with AES-256.",
      "They treat user input strictly as literal parameter data rather than executable SQL commands.",
      "They prevent users from creating network connections.",
      "They disable authentication checks.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "In structured TRY...CATCH exception handling, what happens when a runtime error occurs inside a TRY block?",
    [
      "The database server reboots automatically.",
      "Execution control transfers immediately to the corresponding CATCH block.",
      "The error is ignored and execution continues.",
      "All database tables are truncated.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Why are set-based SQL queries preferred over database CURSORs inside production stored procedures?",
    [
      "Cursors process data row-by-row, incurring high CPU and memory overhead compared to set-based operations.",
      "Cursors are unsupported in relational databases.",
      "Cursors cannot process numeric data types.",
      "Cursors automatically drop indexes.",
    ],
    0
  ),
  q(
    "t04-v04-q6",
    "What is 'Parameter Sniffing' in stored procedure execution?",
    [
      "A security vulnerability that leaks passwords.",
      "When the database reuses an execution plan optimized for initial parameter values that may be suboptimal for subsequent parameters.",
      "A method for logging network IP addresses.",
      "Converting string parameters to integers.",
    ],
    1
  ),
];

export const SQL_FOR_DATA_ANALYSIS_MODULE4_QUIZZES = {
  "t04-v01": SP_INTRO,
  "t04-v02": SP_CORE,
  "t04-v03": SP_HANDS_ON,
  "t04-v04": SP_PROJECT,
};

const AP_INTRO = [
  q(
    "t05-v01-q1",
    "What is the primary operational difference between the Business Analytics Lifecycle and the Business Analytics Process?",
    [
      "The lifecycle is a continuous, repeating organizational loop, whereas the process is a sequential set of working steps to finish a single project.",
      "The process covers years of work while the lifecycle lasts two days.",
      "The lifecycle uses only Excel while the process uses Python.",
      "There is no difference; the terms are completely identical.",
    ],
    0
  ),
  q(
    "t05-v01-q2",
    "Which type of data analytics focuses on answering the question 'Why did it happen?' by investigating root causes?",
    ["Descriptive Analytics", "Diagnostic Analytics", "Predictive Analytics", "Prescriptive Analytics"],
    1
  ),
  q(
    "t05-v01-q3",
    "Which stage in the CRISP-DM Data Analytics Lifecycle usually requires the largest share of time and engineering effort?",
    [
      "Writing the executive summary",
      "Data Collection, Preparation, and Cleaning",
      "Choosing chart color palettes",
      "Publishing social media posts",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "What is the primary objective of Prescriptive Analytics?",
    [
      "Describing historical financial statements",
      "Recommending specific optimal courses of action to achieve target business metrics",
      "Formatting text strings into uppercase",
      "Deleting obsolete database rows",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "In an analyst-grade portfolio project, what is the most critical deliverable that hiring managers actually discuss during interviews?",
    [
      "A 500-page raw unformatted SQL query log",
      "A one-page executive insights memo summarizing business findings and recommendations",
      "A raw uncleaned CSV file",
      "A screenshot of the database installer",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "What common data error occurs when joining a primary table to a secondary table on a non-unique (one-to-many) key prior to aggregation?",
    [
      "Join Fanout (row duplication inflating SUM and COUNT totals)",
      "Syntax compilation error",
      "Hardware CPU overheating",
      "Automatic data encryption",
    ],
    0
  ),
  q(
    "t05-v01-q7",
    "According to five-minute presentation best practices, how should an analyst open their project presentation?",
    [
      "By giving a detailed tour of every widget on a dashboard",
      "By stating the core business decision or question being investigated",
      "By reading 1,000 lines of Python code aloud",
      "By apologizing for messy data",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "Why is the Business Analytics Lifecycle continuous rather than linear?",
    [
      "Because database servers restart daily",
      "Because changing goals, fresh data, new findings, and model drift create ongoing questions",
      "Because SQL requires infinite loops",
      "Because BI tools expire monthly",
    ],
    1
  ),
];

const AP_CORE = [
  q(
    "t05-v02-q1",
    "What distinguishes an analyst-grade SQL analytics project from a simple query exercise?",
    [
      "Exercises use 10,000 lines of code; projects use 5 lines.",
      "Projects begin with a business scenario and culminate in an executive insights memo.",
      "Exercises require cloud deployment, while projects are written on paper.",
      "Projects only use raw uncleaned text files.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "What is 'grain' in database analytics design?",
    [
      "The file compression level of a CSV file.",
      "The level of detail represented by a single row in a table (e.g., order, customer-day).",
      "The font size used in executive dashboards.",
      "The network speed of a database connection.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "What operational error occurs when joining a primary table to a secondary table on a non-unique (one-to-many) key?",
    [
      "Join Fanout (row duplication inflating SUM and COUNT totals).",
      "Syntax compilation error.",
      "Automatic table truncation.",
      "Data encryption failure.",
    ],
    0
  ),
  q(
    "t05-v02-q4",
    "Which SQL construct allows defining named temporary result sets to structure complex multi-step analytics queries?",
    ["GROUP BY", "Common Table Expressions (WITH clause CTEs)", "ORDER BY DESC", "LIMIT"],
    1
  ),
  q(
    "t05-v02-q5",
    "What is the primary purpose of writing a 1-page Executive Insights Memo for a capstone analytics project?",
    [
      "To store backup database passwords.",
      "To translate technical query findings into clear business insights and actionable recommendations.",
      "To list raw unformatted database log files.",
      "To bypass data cleaning steps.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "Why is data documentation and reproducibility essential in analytics projects?",
    [
      "It allows stakeholders and peers to audit, verify, and reproduce analytical findings accurately.",
      "It automatically increases database query speed by 10x.",
      "It prevents tables from receiving new data.",
      "It is required to run SQL in Python.",
    ],
    0
  ),
];

const AP_HANDS_ON = [
  q(
    "t05-v03-q1",
    "Which Python library and function connects a Jupyter Notebook directly to an SQLite database file?",
    [
      "pandas.read_csv()",
      "sqlite3.connect('database.db')",
      "matplotlib.pyplot.connect()",
      "os.mkdir('database')",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "Which SQL pattern enables comparing monthly sales revenue side-by-side across two distinct months in a single result set?",
    [
      "Combining SUM() with CASE WHEN conditional aggregation",
      "Executing multiple DELETE statements",
      "Using ORDER BY DESC on text columns",
      "Applying a CROSS JOIN across all database tables",
    ],
    0
  ),
  q(
    "t05-v03-q3",
    "When cleaning demographic data in Pandas, which method standardizes inconsistent category labels like 'Man' to 'Male'?",
    ["df.drop()", "df['gender'].replace({'Man': 'Male'})", "df.isna()", "df.tail()"],
    1
  ),
  q(
    "t05-v03-q4",
    "In RFM Customer Segmentation analysis, what does the 'R' metric represent?",
    [
      "Revenue - the total profit generated per customer",
      "Recency - how recently a customer completed a transaction",
      "Retention - the number of years a user remains active",
      "Rate - the interest rate applied to customer balances",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "What is the primary benefit of converting date string columns into datetime objects using pd.to_datetime() in Pandas?",
    [
      "It automatically encrypts date values for security",
      "It enables date arithmetic, time-series resampling, and component extraction (.dt.month, .dt.year)",
      "It converts text into uppercase strings",
      "It deletes duplicate rows from the dataset",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "What data error occurs when joining a primary customer table to an un-aggregated transaction table on a non-unique key?",
    [
      "Join Fanout (row duplication inflating SUM and COUNT totals)",
      "Syntax compilation error",
      "Automatic database truncation",
      "Data encryption error",
    ],
    0
  ),
  q(
    "t05-v03-q7",
    "Which lightweight Python framework allows data analysts to build interactive web application dashboards directly from scripts?",
    ["Streamlit", "NumPy", "PyTest", "SQLite"],
    0
  ),
  q(
    "t05-v03-q8",
    "Why must a Window Function calculation be wrapped inside a CTE or subquery when filtering for Top-N records?",
    [
      "Window functions run in the SELECT phase (Step 6), after the WHERE clause (Step 2) has already executed",
      "Window functions can only run inside UPDATE statements",
      "CTEs are mandatory for all SQL queries",
      "Direct filtering causes database locks",
    ],
    0
  ),
];

const AP_PROJECT = [
  q(
    "t05-v04-q1",
    "What is the primary deliverable that distinguishes an 'analyst-grade' portfolio project from a simple query exercise?",
    [
      "A 500-page unformatted SQL log file",
      "A 1-page executive insights memo summarizing business context, key findings, and recommendations",
      "A raw uncleaned CSV file",
      "A screenshot of the database installer screen",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "How does pre-aggregating child transaction tables inside a CTE before joining prevent join fanouts?",
    [
      "It converts all text columns into uppercase strings automatically.",
      "It ensures a 1-to-1 key relationship during joining, preventing row duplication that inflates SUM and COUNT metrics.",
      "It encrypts confidential customer records.",
      "It eliminates the need for WHERE clauses in SQL.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "What is the recommended opening component of a five-minute data analytics project presentation?",
    [
      "Reading 1,000 lines of Python source code aloud",
      "Explaining the core business decision or research question being investigated (30 seconds)",
      "Giving a detailed 3-minute walk-through of dashboard formatting options",
      "Apologizing for missing survey data",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "Which phase of the CRISP-DM lifecycle establishes the business success criteria and technical data mining goals?",
    ["Data Preparation", "Business Understanding", "Deployment", "Modeling"],
    1
  ),
  q(
    "t05-v04-q5",
    "In RFM (Recency, Frequency, Monetary) segmentation, which Pandas function is commonly used to assign percentile-based scores?",
    ["pd.to_datetime()", "pd.qcut()", "df.fillna()", "df.drop_duplicates()"],
    1
  ),
  q(
    "t05-v04-q6",
    "Why is it critical to define the 'grain' of a dataset prior to running analytical queries?",
    [
      "Grain determines the background color of dashboards.",
      "Grain defines what a single row represents, preventing double counting and improper aggregation.",
      "Grain controls the file extension of downloaded reports.",
      "Grain is used only when writing HTML code.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "What is the primary role of a GitHub repository README.md in an analyst portfolio?",
    [
      "To store database passwords securely",
      "To provide a skimmable overview answering what question was asked, what data/tools were used, and what key insights were found",
      "To execute Python scripts automatically upon page load",
      "To host raw binary database files",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "How does the Business Analytics Lifecycle differ from the Business Analytics Process?",
    [
      "The lifecycle is a continuous organizational loop, while the process is the sequential step-by-step workflow for a single project.",
      "The process lasts 10 years while the lifecycle lasts 1 day.",
      "The lifecycle applies only to Excel spreadsheets.",
      "There is no difference; the terms are identical.",
    ],
    0
  ),
];

export const SQL_FOR_DATA_ANALYSIS_MODULE5_QUIZZES = {
  "t05-v01": AP_INTRO,
  "t05-v02": AP_CORE,
  "t05-v03": AP_HANDS_ON,
  "t05-v04": AP_PROJECT,
};

export const SQL_FOR_DATA_ANALYSIS_QUIZZES = {
  ...SQL_FOR_DATA_ANALYSIS_MODULE1_QUIZZES,
  ...SQL_FOR_DATA_ANALYSIS_MODULE2_QUIZZES,
  ...SQL_FOR_DATA_ANALYSIS_MODULE3_QUIZZES,
  ...SQL_FOR_DATA_ANALYSIS_MODULE4_QUIZZES,
  ...SQL_FOR_DATA_ANALYSIS_MODULE5_QUIZZES,
};
