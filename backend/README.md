# MUET Safety — Backend API (demo version)

Express REST API. This portfolio version runs on **in-memory dummy data**
(`src/config/dummyData.json`) — no database or credentials needed.

```bash
npm install
npm start        # http://localhost:5000
```

## Endpoints

- `GET  /api/health`
- `POST /api/auth/register` `{ name, email, password, role, studentId }`
- `POST /api/auth/login` `{ email, password }` — dummy seeded users have
  no password set (demo mode accepts any); registered users are checked
  against a SHA-256 hash.
- `PUT  /api/auth/me` — update profile / password
- `GET  /api/reports?status=&queue=police|rescue&student=`
- `POST /api/reports` — creates a report with auto case ID `AH-####`
- `GET  /api/reports/:caseId`
- `PATCH /api/reports/:caseId` `{ status, decision, note, by }` — appends
  history and notifies student/queues
- `GET  /api/notifications/:recipient`
- `POST /api/notifications/:recipient` `{ title, message }`
- `PATCH /api/notifications/:recipient/:id` `{ read: true }`

The MongoDB/Mongoose schemas from the original design are kept in
`src/models/` for reference. To use a real database, supply your own
`MONGO_URI` via the environment — never commit it.
