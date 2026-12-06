# SahayakAI – AI-Powered Government Scheme Assistance Platform

**Making government schemes easier to discover, understand and access.**

SahayakAI is an AI-powered web application designed to help citizens discover government welfare schemes, understand eligibility requirements, prepare required documents and track their applications.

The platform aims to make government scheme information more accessible through intelligent scheme matching, multilingual AI assistance and application management.

## Key Features

### 1. AI-Based Eligibility Checker
- Collects user profile information.
- Evaluates profile details against available scheme criteria.
- Displays schemes matching the recorded eligibility requirements.

### 2. Government Scheme Explorer
- Explore central and state government schemes.
- Search and filter schemes.
- View scheme benefits, eligibility conditions and required documents.
- Access official scheme websites.

### 3. AI Scheme Finder
- Helps users discover potentially relevant government schemes.
- Provides AI-powered scheme recommendations.

### 4. Multilingual AI Assistant
- Interactive AI-powered chat assistant.
- Supports English, Telugu and Hindi.
- Voice input and text-to-speech support.
- Helps users understand government schemes.

### 5. Document Checklist
- View documents required for different schemes.
- Organize document preparation before applying.

### 6. Application Tracker
- Add and manage scheme applications.
- Update application statuses.
- Track deadlines and reminders.
- Monitor document checklist progress.
- View application history.
- Export application information to Excel and PDF.

### 7. Notifications
- Receive application-related notifications and deadline reminders.

### 8. User Authentication
- User registration and login.
- Protected application features.

## Technology Stack

**Frontend**
- React.js
- Vite
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- Neon PostgreSQL

**AI Integration**
- Google Gemini API

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## Project Structure

```text
SahayakAI/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Local Installation

### Prerequisites
- Node.js
- npm
- Git
- Neon PostgreSQL database
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/nandinirathlavath224/SahayakAI.git
```

### 2. Navigate to the project

```bash
cd SahayakAI
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

Configure the required backend environment variables using a local `.env` file. These include your database connection string, Gemini API key and JWT secret.

### 4. Start the backend

Use the start script configured in `backend/package.json`.

### 5. Install frontend dependencies

Open another terminal:

```bash
cd SahayakAI/frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security

- Database credentials and API keys must be stored in environment variables.
- Never commit `.env` files or private credentials.
- Use secure authentication and protected API endpoints.

## Important Note

SahayakAI provides informational eligibility guidance based on the scheme criteria and user information available in its database. Final eligibility and application approval are determined by the respective government departments.

## Future Enhancements

- Online deployment and public access.
- Additional government scheme integrations.
- Improved AI-powered recommendations.
- More regional language support.
- Enhanced application status integrations.

## Author

**Nandini Rathlavath**

Computer Science and Engineering Student

## Repository

GitHub: https://github.com/nandinirathlavath224/SahayakAI

---

**SahayakAI – Every Eligible Citizen Deserves Access to Opportunities.**