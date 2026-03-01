# LeanBoard

LeanBoard is a full-stack project management system built to demonstrate structured backend architecture, deterministic workflow enforcement, and secure AI integration within a modern SaaS-style interface.

The primary objective of this project is to go beyond basic CRUD functionality and implement a predictable workflow engine where business rules are enforced at the service layer and cannot be bypassed by the client.

![Main Dashboard](images/img1.png)

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Backend Design](#backend-design)
- [Frontend Design](#frontend-design)
- [AI Integration](#ai-integration)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Project Structure](#project-structure)
- [Future Enhancements](#future-enhancements)

## Overview

LeanBoard allows users to:
- Create and manage projects
- Create tasks within projects
- Move tasks through a strictly enforced workflow
- Enhance or generate tasks using AI (secure backend integration)

The system enforces deterministic task transitions using a finite state machine (FSM) implemented in the backend.

## Architecture

LeanBoard follows a layered architecture model:

```text
Frontend (React)
      ↓
Flask Routes (Thin Controllers)
      ↓
Service Layer (Business Logic + FSM Enforcement)
      ↓
SQLAlchemy ORM
      ↓
SQLite Database
```

This separation ensures:
- Clear responsibility boundaries
- Improved maintainability
- Easier testing
- Reduced coupling between HTTP layer and domain logic

## Backend Design

### Service Layer Pattern

All domain logic resides inside `backend/app/services/`. Routes are intentionally thin and only:
- Validate input
- Call service functions
- Return structured responses

This design isolates business rules from HTTP concerns and improves long-term scalability.

### Deterministic Finite State Machine (FSM)

The task lifecycle is governed by an explicit FSM defined in the service layer.

**Allowed transitions:**
- `TODO` → `IN_PROGRESS`
- `IN_PROGRESS` → `DONE`
- `DONE` → (terminal state)

Invalid transitions raise domain-specific exceptions and return appropriate HTTP error responses. This guarantees workflow integrity and prevents client-side manipulation.

### Domain-Level Exceptions

Custom exceptions model application errors:
- `ProjectNotFoundError`
- `TaskNotFoundError`
- `InvalidTransitionError`

A centralized error handling layer ensures consistent API responses and prevents internal stack traces from leaking.

## Frontend Design

The frontend is built to deliver a clean, dark SaaS-style interface featuring a responsive Kanban layout. It prioritizes smooth task transition animations and optimistic UI updates.

![Kanban Board](images/img2.png)

**Design goals:**
- Clean dark SaaS-style interface
- Responsive Kanban layout
- Smooth task transition animations
- Optimistic UI updates with backend authority

*Note: Although optimistic updates improve responsiveness, the backend strictly remains the source of truth.*

## AI Integration

AI functionality is securely integrated through the backend.

![AI Features](images/img3.png)

**Architecture Flow:**
`Frontend → Flask → Gemini API → Flask → Frontend`

This approach ensures:
- API keys remain secure (never exposed to the client)
- Prompts are centrally controlled
- Output validation can be implemented
- Rate limiting can be enforced at a single boundary

**AI features include:**
- Task enhancement
- Automatic task brainstorming for projects

## Tech Stack

### Backend
- Python
- Flask
- SQLAlchemy
- SQLite

### Frontend
- React (Vite)
- TailwindCSS
- Framer Motion
- Axios

## Setup Instructions

### Backend

```bash
cd backend
pip install -r requirements.txt
python run.py
```

The backend runs on: http://127.0.0.1:5000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on: http://localhost:5173

## Project Structure

```text
leanboard/
├── backend/
│   └── app/
│       ├── core/
│       ├── models/
│       ├── routes/
│       └── services/
├── frontend/
│   └── assets/
└── README.md
```

## Future Enhancements

- Transition audit logging (event tracking)
- Role-based workflow constraints
- AI response schema validation
- PostgreSQL migration
- Cloud deployment
- Workflow analytics (cycle time, throughput)

LeanBoard demonstrates clean backend architecture, deterministic workflow enforcement, and secure AI integration within a modern full-stack application suitable for technical evaluation and portfolio submission.