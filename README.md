# SahayakAI – AI-Powered Government Scheme Assistance Platform

**Making government schemes easier to discover, understand and access.**

SahayakAI is an AI-powered web application designed to help citizens discover government welfare schemes, understand eligibility requirements, prepare required documents and track their applications.

The platform aims to make government scheme information more accessible through intelligent scheme matching, multilingual AI assistance and application management.

## Live Application

**Live Demo:** https://sahayak-ai-frontend-j1fh.onrender.com

**Backend API:** https://sahayak-ai-backend-p18l.onrender.com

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

### 9. Leadership & Government Schemes
- Explore schemes associated with different governments.
- Includes Revanth Reddy Government, KCR Government and Narendra Modi Government.
- Search and filter schemes by government.
- View scheme details, benefits, eligibility and application information.
- Access available official information sources.

## Application Screenshots

### 1. Home Page

![SahayakAI Home Page](screenshots/home.png)

### 2. Government Scheme Explorer

![Government Scheme Explorer](screenshots/scheme-explorer.png)

### 3. Leadership & Government Schemes

![Leadership and Government Schemes](screenshots/leadership-schemes.png)

### 4. Scheme Details

![Scheme Details](screenshots/scheme-details.png)

### 5. Application Tracker

![Application Tracker](screenshots/application-tracker.png)

### 6. AI Assistant

![AI Assistant](screenshots/ai-assistant.png)

## Technology Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- Neon PostgreSQL

### AI Integration
- Google Gemini API

### Development Tools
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
├── screenshots/
│   ├── home.png
│   ├── scheme-explorer.png
│   ├── leadership-schemes.png
│   ├── scheme-details.png
│   ├── application-tracker.png
│   └── ai-assistant.png
│
├── .gitignore
├── package.json
└── README.md
```

## Local Installation

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Git
- Neon PostgreSQL database
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/nandinirathlavath224/SahayakAI.git
```

### 2. Navigate to the Project

```bash
cd SahayakAI
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

Configure the required backend environment variables in a local `.env` file. These include:

- Database connection string
- Gemini API key
- JWT secret

Never share or commit your private credentials.

### 4. Start the Backend

```bash
npm start
```

### 5. Install Frontend Dependencies

Open another terminal in the project directory and run:

```bash
cd SahayakAI/frontend
npm install
```

Configure the frontend API URL in the appropriate environment file if required.

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security

- Database credentials and API keys must be stored in environment variables.
- Never commit `.env` files or private credentials.
- Use secure authentication and protected API endpoints.
- Do not expose private database credentials in frontend code.

## Important Note

SahayakAI provides informational eligibility guidance based on the scheme criteria and user information available in its database.

Final eligibility decisions and application approvals are determined by the respective government departments. Users should verify scheme details and application requirements through official government sources.

## Future Enhancements

- Integration with additional government scheme databases.
- Improved AI-powered recommendations.
- Support for more regional languages.
- Enhanced application status integrations.
- Additional accessibility features.

## Author

**Nandini Rathlavath**

Computer Science and Engineering Student

## Repository

**GitHub:** https://github.com/nandinirathlavath224/SahayakAI

**Live Application:** https://sahayak-ai-frontend-j1fh.onrender.com

---

**SahayakAI – Every Eligible Citizen Deserves Access to Opportunities.**