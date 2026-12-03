/** Authored quizzes from KYK MERN Stack Development module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const RF_INTRO = [
  q(
    "t01-v01-q1",
    "What is React fundamentally classified as in web development?",
    [
      "A full-stack backend framework that replaces Node.js",
      "A front-end JavaScript library for building user interfaces with a declarative, component-based paradigm",
      "A relational database engine for storing UI state",
      "A CSS preprocessor that compiles stylesheets",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "How does the Virtual DOM improve front-end rendering performance in React?",
    [
      "It replaces the browser with a native mobile runtime",
      "It diffs in-memory trees and batch-updates only modified real DOM nodes, minimizing expensive reflows",
      "It disables JavaScript execution for all components",
      "It stores every HTML page as a separate SQL table",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "What tool transpiles JSX syntax into standard JavaScript React.createElement() calls during application build?",
    ["Webpack Dev Server", "Babel", "ESLint", "PostCSS"],
    1
  ),
  q(
    "t01-v01-q4",
    "Which attribute must be used in JSX instead of the traditional HTML 'class' attribute to avoid JavaScript keyword conflicts?",
    ["class", "className", "cssClass", "styleClass"],
    1
  ),
  q(
    "t01-v01-q5",
    "What is the primary difference between props and state in React components?",
    [
      "Props are mutable internal data; state is read-only configuration from parents",
      "Props are read-only inputs from parents; state is internal component data that triggers re-renders when updated",
      "Props and state are identical and interchangeable",
      "State can only be used in class components; props only in hooks",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "How is JavaScript dynamic expression embedding accomplished inside JSX elements?",
    [
      "Using double square brackets [[ expression ]]",
      "Using single curly braces { expression }",
      "Using percent signs % expression %",
      "Using XML CDATA sections only",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "Which structural rule MUST be observed when returning JSX from a React component?",
    [
      "JSX may return multiple sibling roots without a wrapper",
      "Components must return a single root node or Fragment (<>...</>)",
      "JSX cannot include nested elements",
      "Every element must use inline styles exclusively",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "In React's unidirectional data flow model, how does data propagate through component hierarchies?",
    [
      "Data flows upwards from children to parents by default",
      "Data flows downwards from parent to child components via props",
      "Data is shared globally through window variables only",
      "Data flows sideways between sibling components without a parent",
    ],
    1
  ),
];

const RF_CORE = [
  q(
    "t01-v02-q1",
    "Which React Hook is used to add local component state to functional components?",
    ["useEffect()", "useState()", "useContext()", "useReducer()"],
    1
  ),
  q(
    "t01-v02-q2",
    "What happens when a state updater function (e.g., setScore) is called in a React component?",
    [
      "The browser reloads the entire HTML page",
      "React schedules a re-render of the component with the new state value",
      "The state variable is printed to the server console without UI changes",
      "The component is permanently unmounted from the DOM",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "When does a useEffect hook execute if its dependency array is empty ([])?",
    [
      "After every single re-render of the component",
      "Only once after the initial component mounting",
      "Whenever any state in the entire application changes",
      "Never; an empty dependency array disables the hook",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "What purpose does returning a function inside useEffect serve?",
    [
      "It renders child JSX components",
      "It performs cleanup operations (e.g., unsubscribing or clearing timers) before unmounting or re-running",
      "It automatically converts strings into numerical values",
      "It exports the component to external files",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "How are DOM event handlers named in React JSX markup?",
    [
      "lowercase (e.g., onclick, onchange)",
      "camelCase (e.g., onClick, onChange)",
      "UPPERCASE (e.g., ONCLICK, ONCHANGE)",
      "kebab-case (e.g., on-click, on-change)",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "Why is a unique 'key' prop required when rendering dynamic lists using array.map() in React?",
    [
      "To automatically apply CSS styling to list items",
      "To help React identify which items have changed, been added, or been removed during reconciliation",
      "To convert array items into JSON strings",
      "To enforce TypeScript data type validation",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "In React architecture, what does 'Lifting State Up' mean?",
    [
      "Storing state in browser cookies",
      "Moving shared state to the closest common ancestor component when siblings need to share data",
      "Exporting state variables into backend MongoDB databases",
      "Converting functional components into class components",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "How do child components trigger state updates in parent components?",
    [
      "By directly mutating the parent's props",
      "By calling callback functions passed down from the parent via props",
      "By reloading the window location",
      "Child components cannot trigger parent updates under any circumstances",
    ],
    1
  ),
];

const RF_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In a stateful counter component, what is the correct functional state update syntax to increment count?",
    [
      "count = count + 1",
      "setCount(count + 1) [Note: May cause race conditions during batched updates]",
      "setCount(prevCount => prevCount + 1)",
      "count.increment()",
    ],
    2
  ),
  q(
    "t01-v03-q2",
    "What defines a Controlled Component in React form handling?",
    [
      "A form component managed directly by browser DOM querySelectors",
      "An input element whose value is bound to React state and updated via an onChange handler",
      "A form that disables submission buttons until validated",
      "A component styled using external CSS frameworks",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "Which method call is required inside a form submission handler (onSubmit) to prevent default browser page navigation?",
    ["e.stopPropagation()", "e.preventDefault()", "e.stopSubmit()", "e.clearDefault()"],
    1
  ),
  q(
    "t01-v03-q4",
    "In a unified form input handler handleChange, how do you dynamically target which state key to update?",
    [
      "Using e.target.id with if-else statements",
      "Using computed property name syntax: [e.target.name]: e.target.value",
      "Calling dynamic_set(e.target.value)",
      "Hardcoding the field name as a string parameter",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "When fetching external API data inside useEffect, where should the fetch() request be executed?",
    [
      "Inside a useEffect callback with an empty dependency array [] to run on mount",
      "Directly in the component body outside any hook",
      "Inside the JSX return statement",
      "Inside the useState initial value parameter",
    ],
    0
  ),
  q(
    "t01-v03-q6",
    "How should conditional loading UI (e.g. 'Loading...') be handled while fetching asynchronous data?",
    [
      "By blocking JavaScript thread execution with while loops",
      "By maintaining a boolean isLoading state and returning a loading element when isLoading === true",
      "By delaying component mounting via CSS animations",
      "React handles loading screens automatically without developer code",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "When multiple instances of the same component (e.g., <Counter />) are rendered side-by-side, how does React manage state?",
    [
      "All instances share a single global state object and update simultaneously",
      "Each component instance maintains its own completely isolated local state",
      "State is shared only between odd-numbered instances",
      "Only the first mounted instance retains state",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "What is the recommended approach for handling component network request errors during fetch() API calls?",
    [
      "Ignoring errors because fetch() throws exceptions for HTTP 404/500 automatically",
      "Checking response.ok === false and wrapping the async call in try...catch blocks to update an error state",
      "Alerting the user via browser popup alerts and terminating the app",
      "Reloading the browser automatically on error",
    ],
    1
  ),
];

const RF_PROJECT = [
  q(
    "t01-v04-q1",
    "In React Router v6, which component wrapper contains all individual <Route> path definitions?",
    ["<RouterGroup>", "<Routes>", "<Switch>", "<RouteMap>"],
    1
  ),
  q(
    "t01-v04-q2",
    "Which React Router hook extracts dynamic URL segment parameters (e.g. '123' from '/users/:userId')?",
    ["useLocation()", "useParams()", "useNavigate()", "useRouteMatch()"],
    1
  ),
  q(
    "t01-v04-q3",
    "What is the primary naming requirement for custom React Hooks?",
    [
      "Must end with 'Hook' (e.g., fetchHook)",
      "Must begin with lowercase 'use' (e.g., useFetchData)",
      "Must be written in ALL-CAPS",
      "Must be declared inside a class component",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "Which React Router hook allows triggering programmatic page navigation after event actions (such as form submit)?",
    ["useHistory()", "useNavigate()", "useRedirect()", "useLink()"],
    1
  ),
  q(
    "t01-v04-q5",
    "What major problem does the React Context API solve in deep component hierarchies?",
    [
      "Automatically optimizing CSS animations",
      "Preventing 'Prop Drilling' by allowing global state access without passing props through intermediate parents",
      "Replacing REST APIs with GraphQL automatically",
      "Compiling React code into C executables",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "In a standard React application directory layout, what is stored inside the /src/components folder?",
    [
      "Backend SQL database connection scripts",
      "Reusable presentational and container UI elements (e.g., Button, Navbar, Card)",
      "Node.js server routing modules",
      "Compiled production HTML distribution files",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "Which CLI script command compiles a React project into static minified production assets for deployment?",
    ["npm start", "npm run build", "npm test", "npm compile"],
    1
  ),
  q(
    "t01-v04-q8",
    "Why is client-side fallback route configuration (e.g. index.html rewrite) required when hosting React Single Page Applications?",
    [
      "To decrease image download latency",
      "To allow the browser to serve index.html for deep URL paths so React Router handles client-side routing on page refresh",
      "To encrypt local storage variables",
      "To convert JSX syntax into SQL queries",
    ],
    1
  ),
];

export const MERN_STACK_MODULE1_QUIZZES = {
  "t01-v01": RF_INTRO,
  "t01-v02": RF_CORE,
  "t01-v03": RF_HANDS_ON,
  "t01-v04": RF_PROJECT,
};

const NE_INTRO = [
  q(
    "t02-v01-q1",
    "What is Node.js fundamentally classified as in backend web development?",
    [
      "A full-stack frontend UI library that replaces React",
      "An open-source, cross-platform JavaScript runtime built on Chrome's V8 engine",
      "A relational SQL database management system",
      "A CSS styling preprocessor",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "Which architectural model allows Node.js to handle high numbers of concurrent requests efficiently?",
    [
      "Multi-threaded blocking request-per-thread model",
      "Single-threaded event-driven non-blocking I/O model",
      "Synchronous batch queue processing",
      "Distributed compiled C++ thread pool",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "What is the primary role of the package.json file in a Node.js project?",
    [
      "To store compiled production HTML distribution files",
      "To act as a project manifest tracking metadata, operational scripts, and npm dependencies",
      "To configure browser CSS rendering options",
      "To store encrypted database user credentials",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "What is Express.js in the context of Node.js web development?",
    [
      "A desktop GUI toolkit for Electron only",
      "A fast, unopinionated, minimalist web framework for Node.js",
      "A unit testing framework for React components",
      "A module bundler that replaces Webpack and Babel",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Which Express application method registers an HTTP GET route handler for a specified URL path?",
    ["app.post()", "app.get()", "app.listen()", "app.use()"],
    1
  ),
  q(
    "t02-v01-q6",
    "Which command initializes a new Node.js project and generates a default package.json file?",
    ["npm install express", "npm init -y", "node server.js", "express create"],
    1
  ),
  q(
    "t02-v01-q7",
    "In an Express route handler (req, res) => { ... }, what does the 'res' argument represent?",
    [
      "The incoming HTTP request object from the client",
      "The outgoing HTTP response object sent back to the client",
      "The MongoDB database connection pool",
      "The underlying Node.js V8 engine instance",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "Which Express application method binds and listens for incoming HTTP connections on a specified port?",
    ["app.get()", "app.listen()", "app.connect()", "app.start()"],
    1
  ),
];

const NE_CORE = [
  q(
    "t02-v02-q1",
    "Which library powers Node.js's asynchronous non-blocking I/O and worker thread pool under the hood?",
    ["V8 Engine", "libuv", "Express.js", "Webpack"],
    1
  ),
  q(
    "t02-v02-q2",
    "What unique parameter signature distinguishes Express error-handling middleware from standard middleware?",
    ["(req, res)", "(req, res, next)", "(err, req, res, next)", "(err, req, res)"],
    2
  ),
  q(
    "t02-v02-q3",
    "In the Node.js Event Loop, which phase is responsible for executing setImmediate() callbacks?",
    ["Timers Phase", "Poll Phase", "Check Phase", "Pending Callbacks Phase"],
    2
  ),
  q(
    "t02-v02-q4",
    "What mechanism in Express middleware moves execution to the next middleware function in the request-response cycle?",
    ["res.send()", "next()", "app.forward()", "return true"],
    1
  ),
  q(
    "t02-v02-q5",
    "What is the primary operational advantage of Streams over loading full files into memory via fs.readFile()?",
    [
      "Streams automatically encrypt file data",
      "Streams process data sequentially in small chunks, lowering memory usage",
      "Streams run on multi-core threads",
      "Streams eliminate the need for error handling",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "Which Node.js class handles raw binary data allocations outside the V8 JavaScript heap?",
    ["Array", "Stream", "Buffer", "Process"],
    2
  ),
  q(
    "t02-v02-q7",
    "How should asynchronous errors in Express route handlers be passed to the centralized error middleware?",
    [
      "throwing a string error inside async function",
      "passing the error to next(err)",
      "logging error to console.log() only",
      "closing the server process",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "What core Node.js module enables scaling a single-threaded server across multi-core CPUs by spawning child processes?",
    ["HTTP Module", "Cluster Module", "FS Module", "Path Module"],
    1
  ),
];

const NE_HANDS_ON = [
  q(
    "t02-v03-q1",
    "Which Express middleware function MUST be enabled to parse incoming JSON request bodies into req.body?",
    [
      "app.use(express.static('public'))",
      "app.use(express.json())",
      "app.use(express.urlencoded())",
      "app.use(express.router())",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "How do you extract a dynamic URL route parameter named 'id' in an Express route handler (e.g. GET /api/users/:id)?",
    ["req.query.id", "req.body.id", "req.params.id", "req.headers.id"],
    2
  ),
  q(
    "t02-v03-q3",
    "Which asynchronous Mongoose method updates a document by its ID and returns the updated document when { new: true } is set?",
    [
      "Model.updateOne()",
      "Model.findByIdAndUpdate(id, updateData, { new: true })",
      "Model.save()",
      "Model.replaceOne()",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "Which npm library is standard for loading environment variables from a .env file into Node.js process.env?",
    ["bcrypt", "dotenv", "jsonwebtoken", "nodemon"],
    1
  ),
  q(
    "t02-v03-q5",
    "What Express router method is used to define modular, mountable route handlers in separate files?",
    [
      "const router = express.Router()",
      "const router = new ExpressApp()",
      "const router = express.createRoute()",
      "const router = express.Server()",
    ],
    0
  ),
  q(
    "t02-v03-q6",
    "Which method in the bcrypt package securely hashes user passwords prior to saving them to MongoDB?",
    [
      "bcrypt.encrypt(password)",
      "bcrypt.hash(password, saltRounds)",
      "bcrypt.sign(password)",
      "bcrypt.encode(password)",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "When writing integration tests with Supertest and Jest, how do you simulate a GET request to an Express app?",
    [
      "supertest.fetch('http://localhost:3000/api/items')",
      "request(app).get('/api/items')",
      "jest.get(app, '/api/items')",
      "axios.get(app, '/api/items')",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "Which HTTP response status code should be returned by an Express REST API when a new resource is created successfully?",
    ["200 OK", "201 Created", "204 No Content", "302 Found"],
    1
  ),
];

const NE_PROJECT = [
  q(
    "t02-v04-q1",
    "In the Model-View-Controller (MVC) pattern for Express applications, what is the primary role of the Controller?",
    [
      "Defining raw database table schemas and indexes",
      "Handling HTTP request/response logic and coordinating business execution",
      "Compiling CSS and bundling frontend JavaScript assets",
      "Executing SQL query joins directly inside HTML templates",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "What problem does the Service Layer pattern solve in large-scale Express applications?",
    [
      "It replaces Express with React for server-side rendering",
      "It decouples database and complex domain logic from route controllers for better testability and reusability",
      "It encrypts database passwords stored in git repositories",
      "It automatically converts REST APIs into GraphQL schemas",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Which Express middleware library sets security-focused HTTP headers to protect against XSS and clickjacking?",
    ["morgan", "helmet", "dotenv", "cors"],
    1
  ),
  q(
    "t02-v04-q4",
    "Why is express-rate-limit recommended for production Express REST APIs?",
    [
      "It compresses outgoing JSON response payloads",
      "It protects server endpoints against brute-force attacks and denial-of-service by limiting request frequency",
      "It converts HTTP requests into WebSocket streams",
      "It automatically generates Swagger documentation",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "How should custom application errors pass HTTP status codes (e.g. 404, 401) to Express centralized error handling?",
    [
      "By creating custom Error classes (e.g. AppError) with a statusCode property and calling next(err)",
      "By restarting the Node.js process using process.exit(1)",
      "By printing the error with console.error() without returning a response",
      "By deleting database tables",
    ],
    0
  ),
  q(
    "t02-v04-q6",
    "Which tool or process manager is widely used in production to keep Node.js applications running continuously?",
    ["Nodemon", "PM2", "Babel", "Webpack"],
    1
  ),
  q(
    "t02-v04-q7",
    "Where should sensitive environment variables (such as JWT secrets and database connection strings) be stored?",
    [
      "Hardcoded directly inside controller source files committed to Git",
      "In environment variables (.env files) loaded securely via dotenv and excluded from version control",
      "Inside client-side React component props",
      "In public HTML meta tags",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "What purpose does a /health endpoint serve in a deployed Express production web application?",
    [
      "It allows users to update their profile passwords",
      "It enables load balancers and monitoring services to verify server status and uptime continuously",
      "It automatically clears browser cookies",
      "It compiles TypeScript files into JavaScript",
    ],
    1
  ),
];

export const MERN_STACK_MODULE2_QUIZZES = {
  "t02-v01": NE_INTRO,
  "t02-v02": NE_CORE,
  "t02-v03": NE_HANDS_ON,
  "t02-v04": NE_PROJECT,
};

const MG_INTRO = [
  q(
    "t03-v01-q1",
    "What binary data format does MongoDB use natively under the hood to store documents?",
    ["XML (Extensible Markup Language)", "BSON (Binary JSON)", "Plain CSV strings", "Protocol Buffers"],
    1
  ),
  q(
    "t03-v01-q2",
    "Which MongoDB field is automatically assigned a unique 12-byte ObjectId if omitted during document insertion?",
    ["_id", "id", "uuid", "key"],
    0
  ),
  q(
    "t03-v01-q3",
    "Which MongoDB update operator is used to modify specific field values without overwriting the entire document?",
    ["$replace", "$set", "$change", "$update"],
    1
  ),
  q(
    "t03-v01-q4",
    "In MongoDB Compass GUI, what visual feature allows developers to inspect and filter collection records interactively?",
    [
      "Terminal Command Line",
      "Documents tab with Query Bar filter inputs",
      "SQL Compiler Panel",
      "Git Commit Log",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "Which Mongoose schema method compiles a model for executing asynchronous database queries in Express?",
    [
      "mongoose.compile()",
      "mongoose.model('ModelName', Schema)",
      "mongoose.createModel()",
      "mongoose.build()",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "Which Mongoose method finds a single document by its _id and removes it from the database?",
    ["Model.removeById()", "Model.findByIdAndDelete()", "Model.delete()", "Model.dropOne()"],
    1
  ),
  q(
    "t03-v01-q7",
    "What primary query performance advantage do MongoDB indexes provide?",
    [
      "They automatically encrypt document fields on disk",
      "They eliminate full collection scans by storing an ordered tree structure of indexed fields",
      "They prevent duplicate IP addresses from connecting",
      "They convert BSON documents into HTML files",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "What performance trade-off occurs when creating multiple compound indexes on a frequently updated collection?",
    [
      "Read query latency increases significantly",
      "Write operations (inserts, updates, deletes) incur overhead because indexes must be updated continuously",
      "MongoDB disables Mongoose connections",
      "All string fields are converted into integers",
    ],
    1
  ),
];

const MG_CORE = [
  q(
    "t03-v02-q1",
    "What binary data format does MongoDB use natively to store documents?",
    ["XML", "BSON (Binary JSON)", "Plain CSV", "YAML"],
    1
  ),
  q(
    "t03-v02-q2",
    "Which field serves as the mandatory primary key in every MongoDB document?",
    ["_id", "id", "uuid", "primary_key"],
    0
  ),
  q(
    "t03-v02-q3",
    "Which update operator is used to modify specific field values without replacing the entire document?",
    ["$replace", "$set", "$change", "$update"],
    1
  ),
  q(
    "t03-v02-q4",
    "What parameter setting in updateOne() creates a new document if no matching document satisfies the filter?",
    ["{ create: true }", "{ upsert: true }", "{ insert: true }", "{ new: true }"],
    1
  ),
  q(
    "t03-v02-q5",
    "Which query operator matches documents where a field's value is greater than or equal to a specified limit?",
    ["$gt", "$gte", "$max", "$above"],
    1
  ),
  q(
    "t03-v02-q6",
    "What method converts a MongoDB query find() cursor into an array in Node.js?",
    [".toList()", ".toArray()", ".getArray()", ".fetch()"],
    1
  ),
  q(
    "t03-v02-q7",
    "Which Mongoose method retrieves a single document by its _id and updates it in one call?",
    ["Model.updateById()", "Model.findByIdAndUpdate()", "Model.save()", "Model.replaceOne()"],
    1
  ),
  q(
    "t03-v02-q8",
    "What primary performance benefit do database indexes provide in MongoDB?",
    [
      "Automatically encrypting all document fields",
      "Transforming O(N) collection scans into O(log N) index lookups",
      "Eliminating duplicate IP connections",
      "Automatic HTML rendering",
    ],
    1
  ),
];

const MG_HANDS_ON = [
  q(
    "t03-v03-q1",
    "Which Mongoose method creates and saves a new document in a single asynchronous call?",
    ["Model.insert()", "Model.create(req.body)", "Model.add()", "Model.post()"],
    1
  ),
  q(
    "t03-v03-q2",
    "Which option must be passed to Model.findByIdAndUpdate() to ensure the updated document is returned rather than the original?",
    ["{ return: true }", "{ new: true }", "{ updated: true }", "{ overwrite: true }"],
    1
  ),
  q(
    "t03-v03-q3",
    "How do you extract a dynamic route parameter 'id' in an Express route defined as '/api/blogs/:id'?",
    ["req.query.id", "req.body.id", "req.params.id", "req.headers.id"],
    2
  ),
  q(
    "t03-v03-q4",
    "Which status code should be sent when a client requests a document with an ID that does not exist in the database?",
    ["200 OK", "400 Bad Request", "404 Not Found", "500 Server Error"],
    2
  ),
  q(
    "t03-v03-q5",
    "What Express middleware is required to parse JSON payloads sent in HTTP POST/PUT request bodies?",
    ["express.static()", "express.json()", "express.urlencoded()", "cors()"],
    1
  ),
  q(
    "t03-v03-q6",
    "Which Mongoose query method deletes a document matching a specific _id parameter?",
    ["Model.removeId()", "Model.findByIdAndDelete()", "Model.drop()", "Model.clear()"],
    1
  ),
  q(
    "t03-v03-q7",
    "How do you validate whether a string is a valid 24-character hexadecimal MongoDB ObjectId in Mongoose?",
    [
      "ObjectId.check()",
      "mongoose.Types.ObjectId.isValid(id)",
      "String.isObjectId()",
      "Model.validateId()",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "Why should asynchronous route handler code be wrapped in try-catch blocks or async handlers?",
    [
      "To automatically convert responses into GraphQL",
      "To catch unhandled database promises and pass errors to Express error middleware",
      "To convert JSON into XML",
      "To prevent CORS errors",
    ],
    1
  ),
];

const MG_PROJECT = [
  q(
    "t03-v04-q1",
    "In a MERN stack application architecture, what format is used to pass data across all tiers (React, Express, MongoDB)?",
    [
      "XML exclusively",
      "JSON / BSON (JavaScript Object Notation / Binary JSON)",
      "CSV comma-separated values",
      "Protocol Buffers",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "Why is it important to store database connection strings (MONGO_URI) in .env files rather than hardcoding them?",
    [
      "To enable browser CSS hot reload",
      "To prevent sensitive database credentials from leaking into version control repositories (Git)",
      ".env files compile JavaScript into C++ code",
      "Hardcoded strings trigger syntax errors in Express",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "Which Express middleware package enables Cross-Origin Resource Sharing, allowing a React frontend (port 3000) to query an Express backend (port 5000)?",
    ["dotenv", "cors", "nodemon", "mongoose"],
    1
  ),
  q(
    "t03-v04-q4",
    "Which HTTP status code should an Express REST API return when a new resource is created successfully in MongoDB?",
    ["200 OK", "201 Created", "204 No Content", "302 Found"],
    1
  ),
  q(
    "t03-v04-q5",
    "In MongoDB Atlas cloud deployment, what network configuration step is required before client applications can connect to a cluster?",
    [
      "Disabling TLS encryption permanently",
      "Adding the client IP address (or 0.0.0.0/0) to the Network Access IP Access List",
      "Converting all collections to SQL tables",
      "Upgrading React to the latest version",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "Which Mongoose method updates an existing document in MongoDB by its ID and returns the updated document when { new: true } is specified?",
    [
      "Model.updateById()",
      "Model.findByIdAndUpdate(id, updates, { new: true })",
      "Model.save()",
      "Model.replaceOne()",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "What tool simulates HTTP requests against an Express application server for automated integration testing?",
    ["nodemon", "supertest", "dotenv", "bcrypt"],
    1
  ),
  q(
    "t03-v04-q8",
    "How should asynchronous database query errors in Express route handlers be managed to prevent server crashes?",
    [
      "Ignoring all promise rejections",
      "Wrapping operations in try-catch blocks or forwarding caught errors to Express error middleware via next(err)",
      "Calling process.exit(0) on error",
      "Deleting database collections",
    ],
    1
  ),
];

export const MERN_STACK_MODULE3_QUIZZES = {
  "t03-v01": MG_INTRO,
  "t03-v02": MG_CORE,
  "t03-v03": MG_HANDS_ON,
  "t03-v04": MG_PROJECT,
};

const AUTH_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary difference between Authentication and Authorization in software security?",
    [
      "Authentication and Authorization are identical processes",
      "Authentication verifies WHO the user is; Authorization determines WHAT resources the user can access.",
      "Authentication works only in SQL databases; Authorization works only in MongoDB.",
      "Authentication is handled on the client; Authorization cannot be implemented on the backend.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "Which three distinct parts separated by dots (.) make up a JSON Web Token (JWT)?",
    [
      "Username, Password, Timestamp",
      "Header, Payload, Signature",
      "Issuer, Audience, Expiration",
      "Cookie, Session, DatabaseId",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "Which part of a JWT allows the backend server to verify that the token has not been altered or tampered with by a malicious party?",
    ["The Header", "The Payload", "The Signature", "The Cookie Domain"],
    2
  ),
  q(
    "t04-v01-q4",
    "What is a major scalability benefit of stateless JWT authentication compared to traditional session-based authentication?",
    [
      "JWTs automatically encrypt MongoDB collections",
      "The server does not need to store or look up session state in a database/memory for every incoming request.",
      "JWTs eliminate the need for HTTPS connections.",
      "JWTs compress image files sent over API calls.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "Why is it dangerous to store sensitive user credentials (such as plain-text passwords or secret keys) inside a JWT payload?",
    [
      "The payload cannot contain string values",
      "The JWT payload is only Base64URL-encoded, NOT encrypted, making it easily readable by anyone who inspects the token.",
      "Passwords break the JSON formatting rules.",
      "Express routers reject payloads larger than 10 bytes.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "Which storage mechanism provides the strongest defense against Cross-Site Scripting (XSS) token theft in browser applications?",
    ["window.localStorage", "window.sessionStorage", "HttpOnly Cookies", "Global JavaScript variables"],
    2
  ),
  q(
    "t04-v01-q7",
    "What does the standard exp claim represent inside a JWT payload?",
    [
      "The Expected Password Hash",
      "The Expiration Time timestamp after which the token must be rejected",
      "The Expected User ID",
      "The External Public Key",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "When sending a JWT via HTTP headers in a REST API request, what is the standard header format?",
    [
      "Access-Token: <token>",
      "Authorization: Bearer <token>",
      "Token: Secret <token>",
      "X-Access-Token: Key <token>",
    ],
    1
  ),
];

const AUTH_CORE = [
  q(
    "t04-v02-q1",
    "Why is it recommended to give Access Tokens a short lifespan (e.g. 15 minutes) while using Refresh Tokens for longer sessions?",
    [
      "Short tokens cannot be verified by jwt.verify()",
      "Short lifespan minimizes the window of opportunity for an attacker if an access token is compromised.",
      "Long-lived access tokens crash Express server routers.",
      "Refresh tokens are required for rendering React JSX.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "Where should Refresh Tokens be stored on the client side to protect them from Cross-Site Scripting (XSS) attacks?",
    [
      "localStorage",
      "sessionStorage",
      "HttpOnly, Secure, SameSite Cookies",
      "URL query parameters",
    ],
    2
  ),
  q(
    "t04-v02-q3",
    "What is the core operational principle of Refresh Token Rotation?",
    [
      "Rotating MongoDB ObjectIds on every login",
      "Issuing a new refresh token whenever a new access token is requested and invalidating the old refresh token.",
      "Changing user passwords automatically on every request.",
      "Encrypting database collections with AES-256.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "How does bcrypt defend against precomputed Rainbow Table attacks when hashing passwords?",
    [
      "By storing passwords in alphabetical order",
      "By generating a unique random salt for every password before hashing.",
      "By compressing passwords into JSON arrays.",
      "By storing passwords in plain text in memory.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "What does the salt rounds (work factor) parameter in bcrypt.hash(password, saltRounds) control?",
    [
      "The length of the JWT header",
      "The exponential computational effort required to hash the password, protecting against brute-force attacks.",
      "The expiration time of the JWT payload.",
      "The port number of the Express server.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In an Express JWT authentication middleware, what HTTP status code should be returned if no token is provided?",
    ["200 OK", "401 Unauthorized", "404 Not Found", "500 Internal Server Error"],
    1
  ),
  q(
    "t04-v02-q7",
    "How does a custom Role-Based Access Control (RBAC) middleware verify if a user can access a route?",
    [
      "By checking the user's IP address only",
      "By checking decoded req.user.role attached by authMiddleware against allowed route roles.",
      "By restarting the Node.js process.",
      "By modifying the client IP address.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "Which jsonwebtoken method is used in Express middleware to verify token signatures statelessly?",
    ["jwt.sign()", "jwt.decode()", "jwt.verify(token, secret)", "jwt.encrypt()"],
    2
  ),
];

const AUTH_HANDS_ON = [
  q(
    "t04-v03-q1",
    "Which bcrypt method is used during user login to safely compare a submitted plain-text password against a stored database hash?",
    [
      "bcrypt.hashSync(password, hash)",
      "bcrypt.compare(password, user.passwordHash)",
      "bcrypt.verify(password, hash)",
      "bcrypt.validatePassword(password)",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "Which parameter option in express res.cookie() ensures that the client-side JavaScript engine (document.cookie) CANNOT access or read the cookie?",
    ["secure: true", "sameSite: 'strict'", "httpOnly: true", "domain: 'localhost'"],
    2
  ),
  q(
    "t04-v03-q3",
    "How does an Express authentication middleware extract a Bearer token from the standard Authorization request header?",
    [
      "req.headers.authorization.split(' ')[1]",
      "req.headers.token.get()",
      "req.body.authorizationToken",
      "req.params.bearer",
    ],
    0
  ),
  q(
    "t04-v03-q4",
    "What method from the jsonwebtoken package verifies token signatures and returns the decoded payload if valid?",
    ["jwt.sign(token, secret)", "jwt.decode(token)", "jwt.verify(token, secret)", "jwt.parse(token)"],
    2
  ),
  q(
    "t04-v03-q5",
    "In a MERN stack application using Axios, what feature allows automatically intercepting 401 Unauthorized responses to fetch a new access token seamlessly?",
    [
      "Axios Redux Reducer",
      "Axios Response Interceptor (axios.interceptors.response.use)",
      "React useState Hook",
      "Express Body Parser",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "When setting up an Express cookie-parser middleware, how are HttpOnly cookies parsed into the req object?",
    ["req.body.cookies", "req.cookies.cookieName", "req.headers.cookieName", "req.params.cookies"],
    1
  ),
  q(
    "t04-v03-q7",
    "What HTTP status code should be returned by authMiddleware when a submitted JWT signature fails verification or is expired?",
    ["200 OK", "401 Unauthorized or 403 Forbidden", "404 Not Found", "500 Internal Server Error"],
    1
  ),
  q(
    "t04-v03-q8",
    "Why is it important to pass next() inside an Express middleware function after validating a JWT?",
    [
      "To terminate the Node.js process",
      "To pass execution control to the next route controller handler in the Express pipeline",
      "To clear browser local storage",
      "To trigger a database backup",
    ],
    1
  ),
];

const AUTH_PROJECT = [
  q(
    "t04-v04-q1",
    "What is the primary security advantage of using HttpOnly cookies for storing Refresh Tokens?",
    [
      "It speeds up database query times.",
      "It prevents client-side JavaScript from reading the token, mitigating XSS theft.",
      "It encrypts the user's password in MongoDB.",
      "It automatically bypasses CORS checks.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "What happens when Refresh Token Reuse Detection is triggered in a Node.js JWT system?",
    [
      "The server grants a new access token anyway.",
      "The server detects token theft, invalidates the compromised token family, and revokes all active user sessions.",
      "The database deletes the user's account.",
      "The server restarts automatically.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "Why should password hashes be excluded from Mongoose query responses (e.g., select('-password'))?",
    [
      "Password hashes break React component JSX rendering.",
      "Excluding hashes prevents accidental exposure of password data in HTTP response payloads.",
      "Password hashes increase JSON size by 500%.",
      "It is required by Express route syntax.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "In a MERN stack application, what role do Axios Response Interceptors play during token expiry?",
    [
      "They generate new bcrypt salt rounds.",
      "They catch 401 errors, invoke the refresh endpoint, update Authorization headers, and retry failed API requests transparently.",
      "They compile CSS files.",
      "They manage MongoDB collection indexes.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Which HTTP status code should an Express REST API return when a refresh token request fails due to invalid or revoked tokens?",
    ["200 OK", "401 Unauthorized or 403 Forbidden", "404 Not Found", "500 Internal Server Error"],
    1
  ),
  q(
    "t04-v04-q6",
    "How does a React <ProtectedRoute /> component protect private client-side routes?",
    [
      "It encrypts the user's browser local storage.",
      "It checks authentication state and renders child routes if authorized, or redirects unauthenticated users to /login.",
      "It deletes invalid cookies.",
      "It restarts the Node.js server.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "What property setting in res.cookie() ensures cookies are only transmitted over encrypted HTTPS connections?",
    ["httpOnly: true", "secure: true", "sameSite: 'strict'", "maxAge: 3600"],
    1
  ),
  q(
    "t04-v04-q8",
    "Why is short token lifespan (e.g. 15 minutes) recommended for JWT Access Tokens?",
    [
      "To decrease network bandwidth.",
      "To minimize the risk and vulnerability duration if an access token is intercepted or compromised.",
      "Long access tokens crash MongoDB Atlas.",
      "Access tokens cannot exceed 100 characters.",
    ],
    1
  ),
];

export const MERN_STACK_MODULE4_QUIZZES = {
  "t04-v01": AUTH_INTRO,
  "t04-v02": AUTH_CORE,
  "t04-v03": AUTH_HANDS_ON,
  "t04-v04": AUTH_PROJECT,
};

const FS_INTRO = [
  q(
    "t05-v01-q1",
    "What three tiers comprise the MERN technology stack architecture?",
    [
      "Angular, Django, and MySQL",
      "React (Presentation), Express/Node (Application), and MongoDB (Database)",
      "Vue, Python, and PostgreSQL",
      "HTML, CSS, and PHP",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "What is the recommended root folder structure for a full-stack MERN project?",
    [
      "Storing everything inside a single index.html file",
      "Separating the project into /client (React) and /server (Node/Express) directories",
      "Putting React components inside Node's node_modules directory",
      "Storing database tables inside /public",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "Which middleware package enables cross-origin requests from a React client (e.g. port 5173) to an Express server (port 5000)?",
    ["dotenv", "cors", "nodemon", "mongoose"],
    1
  ),
  q(
    "t05-v01-q4",
    "Where should sensitive database URI connection strings and secret keys be stored in a Node.js project?",
    [
      "Hardcoded in controller source files committed to Git",
      "Inside .env files loaded securely via dotenv and excluded from Git",
      "In public README documentation files",
      "Inside package.json script tags",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "Which Express middleware is required to automatically parse JSON payloads in incoming request bodies?",
    [
      "app.use(express.static())",
      "app.use(express.json())",
      "app.use(express.router())",
      "app.use(express.fetch())",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "What tool continuously monitors Node.js application files and automatically restarts the server upon file changes during development?",
    ["Webpack", "Nodemon", "Babel", "Vite"],
    1
  ),
  q(
    "t05-v01-q7",
    "Which Mongoose method establishes a connection between a Node.js server and a MongoDB database instance?",
    ["mongoose.model()", "mongoose.connect()", "mongoose.start()", "mongoose.bind()"],
    1
  ),
  q(
    "t05-v01-q8",
    "In a React component, where are asynchronous HTTP API requests typically executed upon component mounting?",
    [
      "Inside the JSX return statement",
      "Inside a useEffect() hook with an empty dependency array []",
      "Inside the CSS style tag",
      "Inside the package.json config",
    ],
    1
  ),
];

const FS_CORE = [
  q(
    "t05-v02-q1",
    "What is the primary role of a Mongoose Schema in a MERN stack backend?",
    [
      "Compiling React components into static HTML",
      "Defining the structural shape, default values, and validation rules for documents in a MongoDB collection",
      "Configuring client-side page routing in React Router",
      "Managing local storage cookies inside client browsers",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "Which Express method is used to define modular, mountable route handlers in separate files?",
    ["express.Router()", "express.static()", "express.json()", "express.Server()"],
    0
  ),
  q(
    "t05-v02-q3",
    "What problem does client-side global state management (e.g. React Context API or Redux) solve?",
    [
      "Preventing CSS specificity conflicts",
      "Preventing 'Prop Drilling' by allowing deeply nested components to access shared application state directly",
      "Compiling Sass files into CSS stylesheets",
      "Automatically generating REST API documentation",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "How does an Express authentication middleware extract a Bearer token from the incoming HTTP request?",
    [
      "From req.body.token exclusively",
      "From req.headers.authorization by splitting the 'Bearer <token>' string",
      "From req.params.bearerToken",
      "From req.query.jwt",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "Which Mongoose option in findByIdAndUpdate() ensures that the updated document is returned rather than the original?",
    ["{ returnOld: true }", "{ new: true }", "{ updated: true }", "{ overwrite: false }"],
    1
  ),
  q(
    "t05-v02-q6",
    "Why is Cross-Origin Resource Sharing (CORS) middleware required in a MERN application during local development?",
    [
      "To encrypt MongoDB indexes",
      "To allow the React client running on port 5173/3000 to make HTTP requests to the Express server running on port 5000",
      "To hash passwords using bcrypt",
      "To manage MongoDB replica sets",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "What parameter signature distinguishes Express centralized error-handling middleware from standard middleware?",
    ["(req, res)", "(req, res, next)", "(err, req, res, next)", "(err, res)"],
    2
  ),
  q(
    "t05-v02-q8",
    "What is the recommended storage mechanism for Refresh Tokens to protect them from client-side JavaScript XSS theft?",
    [
      "window.localStorage",
      "window.sessionStorage",
      "HttpOnly, Secure, SameSite Cookies",
      "URL query strings",
    ],
    2
  ),
];

const FS_HANDS_ON = [
  q(
    "t05-v03-q1",
    "Which command initializes a new Node.js server project with a default package.json file?",
    ["npm start", "npm init -y", "express create", "node init"],
    1
  ),
  q(
    "t05-v03-q2",
    "In a Mongoose Schema definition, what option automatically adds createdAt and updatedAt Date fields?",
    ["{ autoTime: true }", "{ timestamps: true }", "{ dateTracker: true }", "{ history: true }"],
    1
  ),
  q(
    "t05-v03-q3",
    "Which Express router method is used to mount modular route handlers (e.g. /api/users) into the main application?",
    ["app.get()", "app.use()", "app.listen()", "app.bind()"],
    1
  ),
  q(
    "t05-v03-q4",
    "What option must be passed to findByIdAndUpdate() to ensure the modified document is returned in the response?",
    ["{ returnNew: true }", "{ new: true }", "{ updated: true }", "{ overwrite: false }"],
    1
  ),
  q(
    "t05-v03-q5",
    "How do you safely compare a plain-text candidate password against a stored bcrypt password hash during login?",
    [
      "password == user.password",
      "await bcrypt.compare(password, user.password)",
      "bcrypt.encrypt(password)",
      "jwt.verify(password, user.password)",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "Which middleware package permits cross-origin requests from a React client (port 5173) to an Express server?",
    ["dotenv", "cors()", "cookie-parser", "helmet()"],
    1
  ),
  q(
    "t05-v03-q7",
    "How does a custom JWT authMiddleware extract the token string from a standard HTTP Authorization header?",
    [
      "req.body.token",
      "req.headers.authorization.split(' ')[1]",
      "req.params.token",
      "req.query.token",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "What React Hook is commonly used to fetch data from an Express REST API backend when a page component mounts?",
    ["useState()", "useEffect()", "useReducer()", "useCallback()"],
    1
  ),
];

const FS_PROJECT = [
  q(
    "t05-v04-q1",
    "In a full-stack MERN application, what is the primary purpose of client-server directory separation (/client and /server)?",
    [
      "It prevents React from using CSS styles",
      "It decouples frontend UI logic from backend API logic for independent testing and deployment",
      "It replaces MongoDB with SQLite automatically",
      "It eliminates the need for Node.js",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "Where should Refresh Tokens be stored on the client side to prevent Cross-Site Scripting (XSS) token theft?",
    [
      "localStorage",
      "sessionStorage",
      "HttpOnly, Secure, SameSite Cookies",
      "Global window variables",
    ],
    2
  ),
  q(
    "t05-v04-q3",
    "What happens when an invalidated or previously used Refresh Token is presented during token rotation?",
    [
      "The server grants a new access token anyway",
      "The server detects token reuse, invalidates the token family, and revokes active sessions",
      "The database deletes all user collections",
      "The server restarts",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "Why should password hashes be excluded from Mongoose query responses (e.g., select('-password'))?",
    [
      "Password hashes cause React rendering crashes",
      "To prevent accidental leakage of password data in HTTP response payloads",
      "Hashes increase payload size by 100x",
      "Mongoose does not allow returning strings",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "What mechanism in Axios allows automatically catching 401 Unauthorized responses to fetch new access tokens?",
    [
      "Axios Redux Reducer",
      "Axios Response Interceptors (axios.interceptors.response.use)",
      "React useState Hook",
      "Express Body Parser",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "Which Express middleware is used to set security-focused HTTP response headers against XSS and clickjacking?",
    ["cors()", "helmet()", "dotenv", "nodemon"],
    1
  ),
  q(
    "t05-v04-q7",
    "What parameter signature identifies Express centralized error-handling middleware?",
    ["(req, res)", "(req, res, next)", "(err, req, res, next)", "(err, res)"],
    2
  ),
  q(
    "t05-v04-q8",
    "In a CI/CD pipeline (e.g. Jenkins or GitHub Actions), what is the primary role of automated job stages?",
    [
      "To manually write React components",
      "To automatically lint, test, build, and deploy software updates reliably upon git pushes",
      "To format SQL databases",
      "To replace web servers with static HTML",
    ],
    1
  ),
];

export const MERN_STACK_MODULE5_QUIZZES = {
  "t05-v01": FS_INTRO,
  "t05-v02": FS_CORE,
  "t05-v03": FS_HANDS_ON,
  "t05-v04": FS_PROJECT,
};

export const MERN_STACK_QUIZZES = {
  ...MERN_STACK_MODULE1_QUIZZES,
  ...MERN_STACK_MODULE2_QUIZZES,
  ...MERN_STACK_MODULE3_QUIZZES,
  ...MERN_STACK_MODULE4_QUIZZES,
  ...MERN_STACK_MODULE5_QUIZZES,
};
