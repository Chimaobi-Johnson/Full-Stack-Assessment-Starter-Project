# Task Management

## architecture, setup, API endpoints, assumptions and limitations
## Setup

1. Create a database named `task_assessment`.
2. Backend:
   cd backend
   npm install
   cp .env.example .env      # set DATABASE_URL and JWT_SECRET
   npm run dev               # http://localhost:3001
  
3. Frontend, in a second terminal:
   cd frontend
   npm install
   npm run dev               # http://127.0.0.1:3000

## Tests


cd backend
npm test

The API tests use `DATABASE_URL` but run in their own schema (`assessment_test`), which they create and drop. Development data is not touched. The database user needs permission to create schemas.

## Architecture

backend/src
  routes/         URL to controller mapping, auth middleware
  controllers/    parse the request, send the response
  services/       business rules, authorization, transactions
  queries/    parameterized SQL
  middleware/     JWT check, error handling
frontend/src
  src/          session, tasks and users state

sql/              schema, seed
```


## Assumptions

- JWT is required for writes only, as specified, so reads are public.
- Tasks may be unassigned. Any logged-in user may assign a task to any user.
- `GET /api/users` was added to fill the assignee list. It returns no emails.
- `summarizeTasksByUser` skips unassigned tasks and counts negative hours as invalid.

## Limitations

- Deleting a task also deletes its audit rows.
- Only status changes are audited, not creation or other edits.
- The dashboard has no delete or full-edit control. Both are available through the API.
- No token refresh or revocation, and no login rate limiting.
- The token is kept in `sessionStorage`, which is readable by any script on the page.
- No automated frontend tests.
