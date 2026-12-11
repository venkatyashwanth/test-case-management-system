# Test Case Management System (TCMS)

A beginner-friendly, enterprise-structured **Test Case Management System** designed to plan, organize, execute, and track software testing activities.

The project follows a modular architecture with separate frontend and backend applications. It aims to provide a centralized platform for managing test cases, organizing test suites, tracking test execution results, and generating testing reports.

## Project Status

**Current Progress:** Initial Frontend and Backend Setup Completed

- [x] React frontend initialized with TypeScript and Vite.
- [x] Frontend folder architecture established.
- [x] Sass and SCSS Modules support configured.
- [x] Node.js and Express backend initialized with TypeScript.
- [x] Backend health-check endpoint implemented.
- [ ] Database integration with MySQL.
- [ ] Test Case Management APIs.
- [ ] Frontend and backend API integration.
- [ ] Test Suite Management.
- [ ] Test Execution and Reporting.
- [ ] Dashboard and other application features.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- Redux Toolkit
- RTK Query
- SCSS Modules

### Backend
- Node.js
- Express.js
- TypeScript
- RESTful APIs

### Database
- MySQL

### Development Tools
- Git and GitHub
- VS Code
- Postman
- GitHub Copilot

## Planned Features

1. **Test Case Management**
   - Create, view, update, and delete test cases.
   - Maintain test case details and expected results.

2. **Test Suite Management**
   - Organize test cases into test suites.
   - Manage test suites efficiently.

3. **Test Execution**
   - Execute test cases.
   - Track execution statuses such as Pass, Fail, and Blocked.
   - Maintain execution history.

4. **Dashboard and Reporting**
   - Display test execution summaries.
   - Track testing progress.
   - Visualize test results and statistics.

5. **Authentication and User Management**
   - User authentication.
   - Role-based access control.

## Project Structure

```text
test-case-management-system/
├── client/                         # React frontend application
│   ├── public/
│   ├── src/
│   │   └── styles/                 # Global SCSS and styling
│   ├── package.json
│   └── vite.config.ts
│
├── server/                         # Node.js backend application
│   ├── src/
│   │   ├── app.ts                  # Express application configuration
│   │   └── server.ts               # Backend server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

The `client` and `server` directories are intentionally maintained as separate applications so that each can manage its own dependencies, configuration, and development workflow.

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS version recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd test-case-management-system
```

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
```

The frontend development server runs at:

```text
http://localhost:5173
```

### 3. Start the Backend

Open a separate terminal:

```bash
cd server
npm install
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

### 4. Verify Backend Health

Open the following endpoint in your browser:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "success",
  "message": "TCMS Backend is running successfully!"
}
```

## Development Approach

The project follows a modular monolithic architecture.

The backend will use a layered structure to separate responsibilities:

- **Routes:** Define API endpoints.
- **Controllers:** Handle incoming HTTP requests and responses.
- **Services:** Implement application business logic.
- **Repositories:** Handle database operations.
- **Middleware:** Manage cross-cutting concerns such as authentication and error handling.

The frontend will follow a feature-based structure to keep application modules organized, reusable, and maintainable.

## Future Enhancements

- Authentication and authorization.
- Advanced test execution workflows.
- Test result analytics and reporting.
- Search, filtering, and pagination.
- Improved accessibility and responsive design.

---

**Note:** This project is being developed incrementally, with an emphasis on understanding application architecture, writing maintainable code, and following practical software development practices.