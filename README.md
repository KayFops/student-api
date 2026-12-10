# Student API

A Node.js REST API for managing students, built with Express. Data is stored in memory (a JavaScript array), so it resets when the server restarts.

## Run it

```
npm install
node index.js
```

The server starts on http://localhost:3000 (set `PORT` to change it).

## Endpoints

| Method | URL | What it does |
|---|---|---|
| POST | /students | Add a new student (`name` required; `age`, `course` optional) |
| GET | /students | Get all students |
| GET | /students/:id | Get a student by ID |
| PUT | /students/:id | Update a student's information |
| DELETE | /students/:id | Delete a student |

Unknown IDs return `404 Student not found`; adding a student without a name returns `400`.
