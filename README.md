# CampusVue - College ERP System

CampusVue is a full-stack college ERP for students, faculty, and administrators. It brings academic records, attendance, marks, subjects, profiles, notices, and real-time chat into one role-based web application with a modern glass-style interface.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20CampusVue-2563eb?style=for-the-badge)](https://erp-campusvue.vercel.app/)
[![Portfolio](https://img.shields.io/badge/Portfolio-krishatiitp.vercel.app-0ea5e9?style=for-the-badge)](https://krishatiitp.vercel.app)

## Live Demo

- **Application:** https://erp-campusvue.vercel.app/
- **Backend API:** https://erp-backend-13gm.onrender.com/
- **Register:** https://erp-campusvue.vercel.app/register
- **Admin login:** https://erp-campusvue.vercel.app/admin/login

Use the **Demo Login** button on the login page, or sign in with one of the seeded demo accounts:

| Role | Registration ID | Password |
| --- | --- | --- |
| Admin | `ADM2026DEMO1` | `Demo@123` |
| Student | `STU2026DEMO1` | `Demo@123` |
| Faculty | `FAC2026DEMO1` | `Demo@123` |

> The backend runs on Render, so the first request after a period of inactivity may take a little longer while the service wakes up.

## Screenshots

| Login | Student Dashboard | Admin Dashboard |
| --- | --- | --- |
| _Screenshot coming soon_ | _Screenshot coming soon_ | _Screenshot coming soon_ |

<!-- Add screenshots under docs/screenshots/ and replace the placeholders above. -->

## Features

### Authentication and roles

- Separate student, faculty, and admin experiences
- Registration UI for student, faculty, and admin accounts
- JWT-based authentication with protected routes
- One-click demo login with seeded demo accounts
- Forgot-password OTP flow and password update screens

### Student

- Profile dashboard with academic details
- Subject list and attendance tracking
- Marks and performance view
- Student search and profile lookup
- Real-time chat with other users

### Faculty

- Profile dashboard and profile updates
- Student and subject lookup
- Attendance marking
- Marks upload for students

### Admin

- Admin dashboard for students, faculty, and subjects
- Add and manage student, faculty, and subject records
- Role-based access control for administrative actions
- Admin password update

### Platform

- Responsive dark glass UI for desktop and mobile
- REST API with role-specific route groups
- Real-time messaging with Socket.io
- MongoDB persistence with Mongoose models
- Cloudinary-backed media upload support
- Email support through Nodemailer for account flows

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 17, React Router, Redux, Redux Thunk, Material-UI, styled-components, Axios |
| Backend | Node.js, Express, Passport JWT, bcryptjs, validator |
| Database | MongoDB, Mongoose |
| Real-time | Socket.io |
| Media and email | Cloudinary, Multer, express-fileupload, Nodemailer |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

## Architecture

```mermaid
flowchart LR
    U[Student / Faculty / Admin] --> F[React Frontend on Vercel]
    F -->|REST API + JWT| B[Express Backend on Render]
    F <-->|Socket.io| B
    B --> DB[(MongoDB Atlas)]
    B --> C[Cloudinary]
    B --> E[Email Service]
```

The frontend is a Create React App single-page application. API calls use `REACT_APP_API_URL` when configured, with a Vercel rewrite for `/api/*` requests to the Render backend as a fallback. The backend exposes role-based route groups under `/api/student`, `/api/faculty`, and `/api/admin`, and uses Socket.io for chat.

## Project Structure

```text
CampusVue-College-ERP-System/
|-- client/                 # React frontend
|   |-- public/
|   |-- src/
|   |   |-- components/     # Shared UI components
|   |   |-- pages/          # Student, faculty, admin, auth, and chat pages
|   |   |-- redux/          # Actions, reducers, and store
|   |   `-- utils/          # Frontend helpers
|   |-- package.json
|   `-- vercel.json         # API rewrite configuration
|-- server/                 # Express backend
|   |-- config/             # Database, auth, and service configuration
|   |-- controllers/        # Student, faculty, and admin controllers
|   |-- models/             # Mongoose models
|   |-- routes/             # Role-based API routes
|   |-- utils/              # Backend helpers
|   |-- validation/         # Request validation
|   |-- package.json
|   `-- server.js           # API and Socket.io entry point
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 24.x
- npm
- MongoDB Atlas cluster or a local MongoDB instance
- Cloudinary account for media uploads
- Email account credentials for OTP and account emails

### 1. Clone the repository

```bash
git clone https://github.com/krishna6431/CampusVue-College-ERP-System.git
cd CampusVue-College-ERP-System
```

### 2. Configure environment variables

Create the backend environment file locally and add your own values. Never commit real secrets to Git.

Backend variables:

| Variable | Purpose |
| --- | --- |
| `PORT` | Backend server port |
| `DB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `CLOUDINARY_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `EMAIL_USERNAME` | Email account used for OTP and account emails |
| `EMAIL_PASSWORD` | Email account password or app password |

Frontend variable:

| Variable | Purpose |
| --- | --- |
| `REACT_APP_API_URL` | Backend API base URL, for example `https://erp-backend-13gm.onrender.com` |

Example shape only:

```env
PORT=5000
DB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-long-random-secret>
CLOUDINARY_NAME=<your-cloudinary-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
EMAIL_USERNAME=<your-email-username>
EMAIL_PASSWORD=<your-email-password>
REACT_APP_API_URL=http://localhost:5000
```

### 3. Install dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### 4. Run locally

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a second terminal:

```bash
cd client
npm start
```

The frontend runs on the Create React App development server and talks to the backend through `REACT_APP_API_URL` or the configured proxy.

### 5. Production build

```bash
cd client
CI=true npm run build
```

## API Overview

Base URL in production: `https://erp-backend-13gm.onrender.com`

Most protected endpoints expect a JWT in the `Authorization` header.

### Admin API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/admin/login` | Admin login |
| `POST` | `/api/admin/register` | Register an admin |
| `POST` | `/api/admin/addAdmin` | Add an admin account |
| `POST` | `/api/admin/demo` | Seed or return demo accounts |
| `POST` | `/api/admin/addStudent` | Add a student |
| `POST` | `/api/admin/addFaculty` | Add a faculty member |
| `POST` | `/api/admin/addSubject` | Add a subject |
| `POST` | `/api/admin/getAllStudent` | List students |
| `POST` | `/api/admin/getAllFaculty` | List faculty |
| `POST` | `/api/admin/getAllSubject` | List subjects |
| `POST` | `/api/admin/updatePassword` | Update admin password |

### Student API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/student/login` | Student login |
| `POST` | `/api/student/register` | Register a student |
| `POST` | `/api/student/forgotPassword` | Start forgot-password flow |
| `POST` | `/api/student/postOTP` | Verify OTP |
| `PUT` | `/api/student/updateProfile` | Update student profile |
| `POST` | `/api/student/updatePassword` | Update student password |
| `GET` | `/api/student/getAllSubjects` | List subjects |
| `GET` | `/api/student/checkAttendance` | Check attendance |
| `GET` | `/api/student/getMarks` | View marks |
| `POST` | `/api/student/getAllStudents` | List students |
| `GET` | `/api/student/chat/:roomId` | Load chat messages |
| `POST` | `/api/student/chat/:roomId` | Send a chat message |

### Faculty API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/faculty/login` | Faculty login |
| `POST` | `/api/faculty/register` | Register a faculty member |
| `POST` | `/api/faculty/forgotPassword` | Start forgot-password flow |
| `POST` | `/api/faculty/postOTP` | Verify OTP |
| `PUT` | `/api/faculty/updateProfile` | Update faculty profile |
| `POST` | `/api/faculty/updatePassword` | Update faculty password |
| `POST` | `/api/faculty/fetchStudents` | Fetch students |
| `POST` | `/api/faculty/fetchAllSubjects` | Fetch subjects |
| `POST` | `/api/faculty/markAttendance` | Mark attendance |
| `POST` | `/api/faculty/uploadMarks` | Upload marks |

## Deployment

- **Frontend:** Vercel serves the React build and rewrites `/api/*` requests to the backend.
- **Backend:** Render runs `node server.js` with environment variables configured in the Render dashboard.
- **Database:** MongoDB Atlas stores users, subjects, attendance, marks, and chat data.

Deployment checklist:

1. Set backend environment variables in Render.
2. Allow the backend to reach MongoDB Atlas through Atlas Network Access.
3. Set `REACT_APP_API_URL` for the frontend when using a custom backend URL.
4. Deploy the backend, then deploy the frontend.
5. Verify demo login from the live application.

## Security Notes

- Keep all secrets in hosting-provider environment variables, never in Git.
- Rotate any credential that has ever been committed or shared.
- Use a long random `JWT_SECRET` in production.
- Restrict MongoDB Atlas Network Access to the smallest practical range for your deployment.

## Roadmap

- Add production screenshots and a short demo walkthrough
- Add automated backend and frontend tests
- Add role-based analytics for attendance and performance
- Add notice board and timetable modules
- Improve audit logs for administrative actions

## Author

**Krishna Kant Verma**  
Software Engineer at Amazon, IIT Patna  
Portfolio: https://krishatiitp.vercel.app  
GitHub: https://github.com/krishna6431

## License

This project is available for learning and portfolio review. Add a license file before reuse in production or redistribution.
