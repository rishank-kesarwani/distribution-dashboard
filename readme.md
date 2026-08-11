# Lead Distribution Portal

A full-stack Lead Distribution Portal built using **React, TypeScript, Node.js, Express, SQLite, and Material UI**.

The application allows prospective clients to submit lead information through a public-facing form while providing an internal dashboard for monitoring leads, analytics, and HubSpot synchronization status.

---

# Features

## Lead Submission

- Public Lead Form
- First Name
- Last Name
- Corporate Email
- Company Name
- Estimated Annual Budget

---

## Dashboard

The dashboard is displayed on the same page below the lead form and updates immediately after a successful lead submission.

It includes:

- Total Leads
- Estimated Pipeline Value
- HubSpot Router Status
- Lead Feed Table

---

## HubSpot Integration Layer

The application contains a dedicated HubSpot service layer.

Current Status:

- HubSpot API integration code structure is implemented.
- Authentication is intentionally mocked because the provided HubSpot Developer Sandbox OAuth token has expired.
- Once a valid OAuth Access Token is provided, only the `hubspotService.ts` implementation needs to be enabled.

Current Router Status

```
Pending Authentication
```

---

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Material UI
- Axios

## Backend

- Node.js
- Express
- TypeScript
- SQLite (better-sqlite3)

---

# Project Structure

```
lead-distribution-portal
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
└── server
    ├── src
    │   ├── database
    │   ├── routes
    │   ├── services
    │   ├── app.ts
    │   └── server.ts
    │
    └── package.json
```

---

# Running the Application

## Client

```bash
cd client

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

## Server

```bash
cd server

npm install

npm run dev
```

Runs on

```
http://localhost:5010
```

---

# REST APIs

## Health Check

### GET

```
/health
```

---

## Create Lead

### POST

```
/api/leads
```

Sample Request

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@company.com",
  "company": "OpenAI",
  "budget": "$10k-$50k"
}
```

---

## Get Leads

### GET

```
/api/leads
```

Returns all submitted leads sorted by newest first.

---

# Lead Processing Flow

```
User

        │

        ▼

React Lead Form

        │

        ▼

Express API

        │

        ▼

SQLite Database

        │

        ▼

HubSpot Service Layer

        │

        ▼

Dashboard Refresh
```

---

# HubSpot CRM Integration

A dedicated service (`hubspotService.ts`) has been implemented to isolate CRM synchronization logic.

Current implementation includes:

- HubSpot service abstraction
- OAuth token placeholder
- Production-ready API request structure
- Mock response for expired sandbox credentials

Expected CRM Endpoint

```
POST https://api.hubapi.com/crm/v3/objects/contacts
```

Required Authorization

```
Bearer <HubSpot OAuth Access Token>
```

Current Response

```json
{
  "success": false,
  "status": "Pending Authentication",
  "message": "Developer Sandbox token expired"
}
```

Once valid credentials are available, uncomment the API request inside `hubspotService.ts` and configure the access token through environment variables.

---

# Dashboard

The dashboard displays:

- Total Leads
- Estimated Pipeline Value
- HubSpot Router Status
- Submitted Lead Feed

After every successful lead submission, the dashboard refreshes automatically without requiring a manual page refresh.

---

# Database

SQLite is used as the local datastore.

Each lead contains:

- First Name
- Last Name
- Email
- Company
- Budget
- Pipeline Value
- Local Status
- HubSpot Status
- Created Timestamp

---

# Assumptions

- HubSpot Developer Sandbox credentials were unavailable because the OAuth access token had expired.
- Therefore, the CRM integration is implemented as a mock while preserving the production-ready integration layer.
- Pipeline values are estimated based on the selected budget range.

---

# Future Enhancements

- Real-time updates using Socket.IO/WebSockets
- HubSpot OAuth Refresh Token flow
- User Authentication
- Docker support
- Unit & Integration Tests
- CI/CD pipeline
- Cloud deployment (Render/Railway/Vercel)

---

# Author

Rishank Kesarwani