# MUET Safety — Integrated Campus Safety Platform

A campus anti-harassment reporting and case-tracking system built for
Mehran University of Engineering & Technology (MUET) as the final project
of a 6-month web development training. Built mainly with **JavaScript**.

> **Portfolio / demo version.** This repository contains **dummy sample
> data only** — no real database, no credentials, no personal data.
> The backend runs on an in-memory dummy store so anyone can clone and
> try it without setting up a database.

## The problem

Campus harassment reports usually move through scattered channels —
a student tells someone, paperwork moves slowly, and nobody can see
where a case is stuck. MUET Safety puts the whole flow in one tracked
system with a status history and notifications at every step.

## Roles & workflow

| Role | What they do |
|---|---|
| **Student** | Files a report (named or anonymous), tracks case status, gets notifications, accesses support resources |
| **Anti-Harassment Committee** | Reviews new reports, decides routing: internal, police, or rescue center |
| **Police** | Receives forwarded cases, investigates, updates status |
| **Rescue Center** | Receives referred cases, provides care/support, updates status |

**Status flow:** `New → Under Review → Forwarded to Police / Referred to
Rescue Center → Under Investigation / Under Care → Resolved`

Every status change is appended to the case history (audit trail) and
pushes a notification to the student and/or the police/rescue queues.
Each report gets an auto-generated case ID (e.g. `AH-1001`).

## Features

- Role-based dashboards for student, committee, police, and rescue center
- Anonymous or named report filing with category, location, priority
- Case routing decisions with full status history
- Notification system for students and staff queues
- Student support pages and a safety toolkit (policy, rules, handbook PDFs)
- REST API: auth, reports (create/list/filter by status, queue, student), notifications

## Tech

- **Frontend:** HTML, CSS, vanilla JavaScript (multi-page, role panels)
- **Backend:** Node.js + Express REST API
- **Database design:** MongoDB with Mongoose schemas (`backend/src/models/`
  — User, Report, Notification). This demo version replaces the database
  with an in-memory dummy store (`backend/src/config/dummyData.json`) so it
  runs with zero setup and contains no real data.

## Screenshots

| Landing | Student dashboard |
|---|---|
| ![Landing](docs/screenshots/01-landing.png) | ![Student dashboard](docs/screenshots/02-student-dashboard.png) |

| Report form | Police dashboard |
|---|---|
| ![Report form](docs/screenshots/03-report-form.png) | ![Police dashboard](docs/screenshots/04-police-dashboard.png) |

## Run the demo

```bash
cd backend
npm install
npm start
# open http://localhost:5000/index.html
```

The server serves both the API and the frontend pages. Dummy accounts
(committee / police / rescue / student at `@example.edu`) have no password
set in demo mode — enter any password to explore the panels. Data resets
on restart because it lives in memory.

## Project structure

```
index.html, about.html, contact.html, how-it-works.html   Public pages
student/            Student portal (dashboard, report, my cases, support)
anti-harassment/    Committee panel
police/             Police panel
rescue-center/      Rescue center panel
toolkit/            Safety policy / rules / handbook PDFs
api.js              Shared frontend <-> backend helper
backend/            Express API (routes, controllers, models, dummy data)
docs/screenshots/   Screenshots used in this README
```

## Notes

- No `.env`, credentials, or personal data are included; `.gitignore`
  blocks them. `.env.example` shows the variables a real deployment needs.
- Production hardening (bcrypt password hashing, JWT auth, real MongoDB
  via your own `MONGO_URI`) is intentionally left to the deployer.
