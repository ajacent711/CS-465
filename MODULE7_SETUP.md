# Module Seven Setup

1. Install Node.js 20 and MongoDB.
2. Run npm install in the travlr directory.
3. Copy .env.example to .env and set JWT_SECRET
   to a unique secret.
4. Start MongoDB and seed the trips database if needed:
   node app_api/models/seed.js
5. Run npm start in the travlr directory.
6. In a separate terminal, navigate to app_admin.
7. Run npm install and npm start.
8. Open http://localhost:4200.

Register a local test user through Postman using:
POST http://localhost:3000/api/register

Provide name, email, and password in the request body.
Use the registered credentials to log in through Angular.

The trip listing is publicly accessible. Adding, editing,
and deleting trips require a valid JWT.
