🚀 CareerPilot – AI-Powered Job Application Management Platform

CareerPilot is a full-stack job application management platform designed to help job seekers organize, manage, and track their job applications throughout the recruitment process.

It provides a centralized dashboard to manage applications, monitor hiring progress, and gain insights into job search performance through analytics.

The platform is built using React, Node.js, Express.js, and PostgreSQL, with AI integration planned to enhance the job application and resume-matching experience.

✨ Features

🔐 Authentication & Authorization

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes using authentication middleware.
- User-specific data access and application management.

💼 Job Application Management

- Create and manage job applications.
- Update application details.
- Delete existing applications.
- Track applications across different recruitment stages:
  - Saved
  - Applied
  - Online Assessment
  - Interview
  - Offer
  - Rejected
- Maintain application information in a centralized platform.

📊 Dashboard & Analytics

- Centralized dashboard providing an overview of job search activity.
- Track total job applications.
- Monitor applications across different hiring stages.
- View application statistics, including:
  - Total applications
  - Saved applications
  - Applied applications
  - Online assessments
  - Interviews
  - Offers
  - Rejected applications
- Calculate application response rate.
- Calculate offer conversion rate.
- Visualize job application statistics using interactive charts.

🤖 AI Integration

- Designed to incorporate Google Gemini AI for intelligent resume and job description analysis.
- Intended to help candidates evaluate their suitability for different job opportunities.

🛠️ Tech Stack

Category| Technologies
Frontend| React.js, React Router DOM
Styling| Tailwind CSS
Backend| Node.js, Express.js
Database| PostgreSQL
Authentication| JWT, bcrypt
AI Integration| Google Gemini API
HTTP Client| Axios
Data Visualization| Recharts

🏗️ Project Architecture

CareerPilot follows a modular client-server architecture with a layered backend structure to maintain separation of concerns and improve code maintainability.

Backend Architecture

The backend follows the flow:

Routes → Middleware → Controllers → Services → Repository → Database

- Routes: Define API endpoints and HTTP methods.
- Middleware: Handle authentication, JWT verification, and request validation.
- Controllers: Handle incoming requests and generate appropriate responses.
- Services: Contain application business logic.
- Repository: Manage database operations and queries.
- Database: PostgreSQL stores user and job application information.

Frontend Architecture

- React components for reusable UI elements.
- React Router DOM for client-side navigation.
- Axios for communication with backend REST APIs.
- Tailwind CSS for styling and responsive layouts.
- Recharts for dashboard analytics and data visualization.

📁 Project Structure

CareerPilot/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── prisma/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
└── README.md

⚙️ Getting Started

Prerequisites

- Node.js
- PostgreSQL
- npm

1. Clone the Repository

git clone <YOUR_REPOSITORY_URL>
cd CareerPilot

2. Backend Setup

cd backend
npm install

Create a ".env" file in the backend directory:

PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key

Start the backend development server:

npm run dev

3. Frontend Setup

cd frontend
npm install

Create a ".env" file in the frontend directory:

VITE_API_URL=http://localhost:5000

Start the frontend development server:

npm run dev

🔮 Future Enhancements

- AI-powered resume and job description matching.
- Resume analysis and optimization suggestions.
- AI-powered job recommendations.
- Interview preparation assistance.
- Automated job discovery.
- Email notifications for application updates.
- Advanced job search analytics.

👨‍💻 Author

Tanish Rangnani

Computer Engineering Student | Full-Stack Developer | AI Enthusiast

---

⭐ If you find CareerPilot useful, consider giving the repository a star!
