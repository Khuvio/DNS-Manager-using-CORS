const cors = require('cors');

// ─────────────────────────────────────────────────────────
// ALLOWED ORIGINS LIST
// Add any URL here that is allowed to talk to this backend.
// ─────────────────────────────────────────────────────────
const allowedOrigins = [
  'http://localhost:3000',   // React dev server (create-react-app)
  'http://localhost:5173',   // Vite dev server
  'http://localhost:5000',   // Same server (Express serving React build)
  'http://127.0.0.1:5000',  // Same server (alternate localhost)
];

// Also allow any extra origins defined in .env
// Example in .env: ALLOWED_ORIGINS=https://myapp.com,https://admin.myapp.com
if (process.env.ALLOWED_ORIGINS) {
  const extra = process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim());
  allowedOrigins.push(...extra);
}

// ─────────────────────────────────────────────────────────
// CORS OPTIONS OBJECT
// This tells Express exactly what to allow and block.
// ─────────────────────────────────────────────────────────
const corsOptions = {

  // STEP 1: Check if the request origin is in our allowed list
  origin: function (origin, callback) {

    // Allow requests with no origin (Postman, mobile apps, curl, same-origin)
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      // Origin is allowed → proceed
      callback(null, true);
    } else {
      // Origin is NOT allowed → reject with an error
      console.warn(`🚫 CORS blocked request from: ${origin}`);
      callback(new Error(`CORS Policy: Origin "${origin}" is not allowed.`));
    }
  },

  // STEP 2: Which HTTP methods are allowed?
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

  // STEP 3: Which request headers is the client allowed to send?
  allowedHeaders: [
    'Content-Type',       // tells server the body is JSON
    'Authorization',      // carries the JWT token
    'X-Requested-With',   // used by some AJAX libraries
    'Accept',             // what response format client wants
  ],

  // STEP 4: Which response headers should the browser expose to JS?
  exposedHeaders: [
    'X-Total-Count',      // useful for pagination (total record count)
    'X-Page',             // current page number
  ],

  // STEP 5: Allow cookies and Authorization headers to be sent cross-origin
  // Required if you ever use HTTP-only cookies for auth
  credentials: true,

  // STEP 6: How long (in seconds) the browser can cache the preflight response
  // 600 seconds = 10 minutes. Reduces OPTIONS preflight requests.
  maxAge: 600,

  // STEP 7: Automatically respond to OPTIONS preflight requests
  // Browser sends OPTIONS before POST/PUT/DELETE to "check" CORS first
  optionsSuccessStatus: 204,
};

// ─────────────────────────────────────────────────────────
// EXPORT
// Use this in server.js as: app.use(corsMiddleware)
// ─────────────────────────────────────────────────────────
const corsMiddleware = cors(corsOptions);

module.exports = { corsMiddleware, allowedOrigins };
