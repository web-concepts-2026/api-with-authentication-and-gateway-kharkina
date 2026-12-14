# api-with-authentication-and-gateway-kharkina

GadgetHub page served by Fastify server. The server works as API gateway for external API and protects it with JWT login.

## How to run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and fill in the values:
   ```
   PORT=3000
   JWT_SECRET=<your secret>
   LOGIN=<your login>
   PASSWORD=<your password>
   API_URL=https://http-api-1.zavhorodnii.org
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open http://localhost:3000/ and log in.

## Tests

```bash
npm test
```

Note: Claude helped with README design.
