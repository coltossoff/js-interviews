// Persona:
// 1. Platform Administrators

// 2. Hospital Staff [Each staff can access patients across multiple hospital locations]

// 3. Patients

// API:

// How would you design RESTful or GraphQL APIs to handle authentication for three distinct user personas (Platform Admins, Hospital Staff Members, and Patients)?

// What are the endpoints you would create, and how would they differ for each persona?
// (Follow-up: How would you ensure scalability and security of these APIs?)


const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json()); // Middleware to parse JSON requests

// Mock Database
// Simulating user data for the three personas: Admin, Staff, and Patient.
// Passwords are securely hashed using bcrypt.
const users = [
    { id: 1, username: 'adminUser', password: bcrypt.hashSync('adminPass', 10), role: ['admin', 'staff'], defaultRole: 'admin' },
    { id: 2, username: 'staffUser', password: bcrypt.hashSync('staffPass', 10), role: ['staff'], hospitalId: 101 },
    { id: 3, username: 'patientUser', password: bcrypt.hashSync('patientPass', 10), role: ['patient'], patientDetails: { age: 45 } }
];

// Secret key for signing JWT tokens. Replace with an environment variable in production.
const SECRET_KEY = 'your-secret-key';

/**
 * Middleware: Token Authentication
 * This middleware verifies the JWT token provided in the request headers.
 * It ensures the user is authenticated before allowing access to protected routes.
 */
const authenticateToken = (req, res, next) => { 
  Let body = JSOn.parse(req);
  let token = body.headers.authorization;
  if (jwt.verify(token, SECRET_KEY)) {
    let t = jwt.parse(token)
    req.user = t.username
    req.roles = t.roles
    next()
  }
  res.status(401)
}

  
/**
 * POST /api/auth/login
 * Login Endpoint: Handles authentication for all three personas.
 * - Validates username, password, and role.
 * - Generates a JWT token upon successful login.
 */
app.post('/api/auth/login', async (req, res) => {
  Let body = JSOn.parse(req);
  users.foreach(e => {
    if (e.username === body.username) {
      if (bcrypt.hashSync(body.password, 10) === e.password) {
        let token = jwt.sign({
          username: e.username,
          roles: e.roles,
          key: SECRET_KEY
        })
        res.status(200).headers({authorization: token}).json({})
      }
    }
  })
  res.status(401)
});

/**
 * GET /api/admin/dashboard
 * Protected Endpoint: Admin Dashboard
 * - Only accessible to users with the 'admin' role.
 *
 */
  
app.get('/api/admin/dashboard', authenticateToken, (req, res) => {
  if (req.roles.contains('admin')) {
    res.status(200).json({body: 'Hello'})
  }
  
});

/**
 * GET /api/staff/dashboard
 * Protected Endpoint: Staff Dashboard
 * - Only accessible to users with the 'staff' role.
 * - Example: Staff members can only view hospital-specific data.
 */
app.get('/api/staff/dashboard', authenticateToken, (req, res) => {

});

/**
 * GET /api/patient/portal
 * Protected Endpoint: Patient Portal
 * - Only accessible to users with the 'patient' role.
 * - Example: Patients can view their own data securely.
 */
app.get('/api/patient/portal', authenticateToken, (req, res) => {

});

// Start the Express Server
const PORT = 3000; // Port on which the server will run
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
