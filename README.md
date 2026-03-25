# devin-demo-app

A small Express user-management API used as the target codebase for a **Cognition Devin** live demo.

---

## Setup

```bash
npm install
npm start          # http://localhost:3000
npm test           # run Jest suite — one test will fail (see below)
```

---

## API Endpoints

| Method | Path         | Params                          | Description              |
|--------|------------- |---------------------------------|--------------------------|
| GET    | /health      | —                               | Health check             |
| GET    | /users       | `?role=` `?active=true\|false`  | List users with filters  |
| GET    | /users/:id   | —                               | Single user by ID        |

**Valid roles:** `admin`, `developer`, `viewer`

### Examples

```bash
# Works fine
curl "http://localhost:3000/users?role=admin"
curl "http://localhost:3000/users?role=developer&active=true"
curl "http://localhost:3000/users/2"

# 💥 Triggers the bug — returns HTTP 500
curl "http://localhost:3000/users"
```

---

## The Bug

**Symptom:** `GET /users` returns `500 Internal Server Error` when the `role` query parameter is omitted.

**Location:** `routes/users.js`, line with `role.toLowerCase()`

**Root cause:** No null/undefined guard before calling `.toLowerCase()` on `role`. When `role` is absent from the query string, `req.query.role` is `undefined`, and `undefined.toLowerCase()` throws:

```
TypeError: Cannot read properties of undefined (reading 'toLowerCase')
```

**Expected behaviour:** When `role` is omitted, the endpoint should return all users (filtered only by `active` if that param is present).

---

## Failing Test

`npm test` will produce one failure:

```
● GET /users › returns all users when role param is omitted

  expect(received).toBe(expected)
  Expected: 200
  Received: 500
```

---

## Devin Demo Prompt

> The `/users` endpoint returns a 500 error when the `role` query parameter is missing. The bug is in `routes/users.js`. Fix it so that omitting `role` returns all users instead of crashing, and add a regression test that covers the case where both `role` and `active` are omitted.

---

## File Structure

```
devin-demo-app/
├── index.js              # Express app entry point
├── routes/
│   └── users.js          # ← Bug lives here
├── middleware/
│   └── logger.js         # Request logger
├── data/
│   └── users.js          # In-memory user store
├── tests/
│   └── users.test.js     # Jest + Supertest suite
└── package.json
```
