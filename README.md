<div align="center">

<img src="https://img.shields.io/badge/KisaanSaathi-🌾_AgriTech_Platform-16a34a?style=for-the-badge&labelColor=14532d" alt="KisaanSaathi" />

<br/><br/>

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/Python_3-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)

<br/>

> **AI-powered agritech platform empowering Indian farmers with ML crop intelligence, expert consultations, and smart farm management.**

<br/>

[🌐 Live Demo](https://kisaan-saathi-one.vercel.app) · [🐛 Report Bug](https://github.com/iamDevRajput/KisaanSaathi/issues) · [✨ Request Feature](https://github.com/iamDevRajput/KisaanSaathi/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Analytics Extension](#-analytics-extension)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🌾 Overview

**KisaanSaathi** (Farmer's Companion) is a production-grade, full-stack agritech web application designed to bridge the gap between India's farming community and modern agricultural intelligence.

The platform implements a **three-tier role-based architecture** — Farmer, Expert, and Admin — each with a dedicated, feature-rich dashboard. It combines a React 19 SPA frontend, an Express 5 REST API backend, and a standalone Python Flask ML microservice to deliver an end-to-end smart farming experience.

### What makes it different?
- 🤖 **On-device ML** — A Random Forest model trained on real agricultural datasets predicts optimal crops from soil & climate inputs
- 🧠 **Gemini AI** — Google Generative AI integration for conversational farming guidance
- 👨‍⚕️ **Expert Network** — Live video consultations via Jitsi with verified agricultural experts
- 🛡️ **Role-based Access** — Hard-separated user journeys for Farmers, Experts, and Admins
- 🔐 **Dual Auth** — Email/password (bcrypt) + Google OAuth 2.0

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Client["🖥️ Client (React 19 + Vite)"]
        A[Farmer Dashboard]
        B[Expert Dashboard]
        C[Admin Dashboard]
        D[Auth / Public Pages]
    end

    subgraph Backend["⚙️ Backend (Express 5 + Node.js)"]
        E[Auth API\n/api/auth]
        F[Experts API\n/api/experts]
        G[Bookings API\n/api/bookings]
        H[Schemes API\n/api/schemes]
        I[Crop API\n/api/crop]
    end

    subgraph ML["🐍 ML Service (Flask + scikit-learn)"]
        J[/predict\nRandom Forest Classifier]
        K[/health]
    end

    subgraph DB["🗄️ Database"]
        L[(MongoDB)]
    end

    subgraph Auth["🔐 Auth Providers"]
        M[Google OAuth 2.0]
    end

    subgraph AI["🧠 AI"]
        N[Google Gemini API]
    end

    Client -->|REST API| Backend
    Backend -->|Internal HTTP| ML
    Backend --> DB
    Backend --> M
    A --> N
```

---

## ✨ Features

### 🌾 Farmer Dashboard
| Feature | Description |
|---|---|
| **AI Crop Recommendation** | Enter N, P, K, temperature, humidity, pH, rainfall → get ML-predicted crop + confidence score |
| **Gemini AI Assistant** | Real-time conversational AI assistant for farming queries powered by Google Gemini |
| **Expert Connect** | Browse verified experts by specialization, view profiles, and book video consultations |
| **Jitsi Video Call** | In-browser video consultation with booked agricultural experts |
| **Weather Dashboard** | Real-time weather data and farm-relevant alerts |
| **Pest & Disease Detection** | UI for pest and disease identification workflow |
| **Government Schemes** | Discover and explore relevant central and state government schemes |
| **Notifications** | In-app notification centre for bookings and updates |
| **Settings** | Profile and account management |

### 👨‍🔬 Expert Dashboard
| Feature | Description |
|---|---|
| **Pending Queries** | View and manage farmer consultation requests |
| **Respond to Farmers** | Direct messaging and response workflow |
| **Case History** | Full history of past consultations |
| **Profile Management** | Update specialization, bio, and avatar (image upload) |
| **Password Management** | Secure password change with strength validation |
| **Notifications** | Real-time updates on new bookings |

### 🛡️ Admin Dashboard
| Feature | Description |
|---|---|
| **User Management** | View, manage, and moderate all registered farmers |
| **Expert Management** | Approve, manage, and monitor expert accounts |
| **Notifications** | Platform-wide notification management |
| **Settings** | Platform configuration and admin account settings |

### 🔐 Authentication
| Feature | Description |
|---|---|
| **Email/Password Auth** | bcrypt-hashed password storage with role validation |
| **Google OAuth 2.0** | One-click sign-in via `google-auth-library` with account linking |
| **Role-based Routing** | Hard-separated dashboard access per role (Farmer/Expert/Admin) |
| **Session Persistence** | User session stored in localStorage |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI framework |
| Vite | 7.x | Build tool & dev server |
| React Router | 7.x | Client-side routing |
| TailwindCSS | 4.x | Utility-first styling |
| Framer Motion | 12.x | Animations |
| `@react-oauth/google` | 0.13.x | Google OAuth button |
| `@google/generative-ai` | 0.24.x | Gemini AI integration |
| `docx` | 9.x | DOCX document export |
| `xlsx` | 0.18.x | Excel export |
| Lucide React | 0.574.x | Icon library |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 20+ | Runtime |
| Express | 5.x | REST API framework |
| Mongoose | 9.x | MongoDB ODM |
| bcrypt | 5.x | Password hashing |
| `google-auth-library` | 10.x | Google token verification |
| Multer | 2.x | File/avatar uploads |
| Nodemailer | 8.x | SMTP email notifications |
| dotenv | 17.x | Environment configuration |

### ML Service
| Technology | Purpose |
|---|---|
| Python 3 | Runtime |
| Flask | REST microservice framework |
| scikit-learn | Random Forest classifier |
| pandas | Data loading & preprocessing |
| numpy | Numerical computation |
| pickle | Model serialization & caching |

### Database
| Technology | Purpose |
|---|---|
| MongoDB | Primary database (Users, Experts, Bookings, Schemes) |

---

## 📊 Analytics Extension

KisaanSaathi includes an optional analytics extension for exploring the crop recommendation training dataset. It adds a reproducible Python/Pandas analysis workflow, a PostgreSQL analytics schema, reusable SQL queries, and a Power BI dashboard specification.

- **Python analytics:** data-quality checks, duplicate/missing-value handling, crop-wise summaries, and a numeric correlation matrix.
- **SQL analytics:** dataset KPIs, crop-label distribution, crop-wise soil/climate profiles, ranking, and range analysis.
- **Power BI / Tableau:** documented data model, suggested report pages, visuals, and DAX measures.

See the [Analytics Module Guide](analytics/README.md) for setup and usage.

> **Data scope:** These analytics describe the repository's labelled crop recommendation training dataset. They are not live farmer activity, actual farm outcomes, or production business KPIs. The Power BI guide is a build specification; a `.pbix` / Tableau workbook is not included.

---

## 📁 Folder Structure

```
KisaanSaathi/
├── frontend/                    # React 19 SPA (Vite)
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Admindashboard/  # AdminOverview, ManageUsers, ManageExperts, Settings, Notifications
│   │   │   ├── Expertdashboard/ # Overview, PendingQueries, RespondtoFarmers, CaseHistory, Settings
│   │   │   ├── Farmerdashboard/ # AIAssistant, CropRecommendation, Weather, PestDetection, GovtSchemes...
│   │   │   ├── ExpertConnect/   # ExpertList, ExpertProfile, ExpertBooking, JitsiCall
│   │   │   ├── Navbar/
│   │   │   ├── Hero/
│   │   │   ├── Features/
│   │   │   ├── Footer/
│   │   │   └── Layout/
│   │   ├── Pages/
│   │   │   ├── Auth/            # Login + Signup (all roles)
│   │   │   ├── Mainpage/
│   │   │   ├── AboutUs/
│   │   │   ├── Contactus/
│   │   │   ├── Solutions/
│   │   │   ├── Blogs/
│   │   │   ├── Farmerdash/
│   │   │   ├── Expertdash/
│   │   │   └── Admindash/
│   │   ├── Utils/               # expertApi.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Express 5 REST API
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Signup, signin, Google OAuth
│   │   ├── expertsController.js # CRUD, avatar upload, password change
│   │   ├── bookingsController.js
│   │   ├── cropController.js    # Proxies to ML service
│   │   └── schemesController.js
│   ├── models/
│   │   ├── usersModel.js        # User schema + bcrypt helpers
│   │   ├── expertsModel.js
│   │   ├── bookingsModel.js
│   │   └── schemesModel.js
│   ├── routes/
│   │   ├── index.js
│   │   ├── auth.js
│   │   ├── experts.js
│   │   ├── bookings.js
│   │   ├── cropPrediction.js
│   │   └── schemes.js
│   ├── uploads/                 # Expert avatar uploads (auto-created)
│   ├── seed.js                  # Database seeder
│   ├── server.js
│   └── package.json
│
└── ml-service/                  # Python Flask ML microservice
    ├── app.py                   # Flask app + Random Forest endpoint
    ├── Crop_recommendation.csv  # Training dataset
    ├── crop_model.pkl           # Cached trained model (auto-generated)
    ├── label_encoder.pkl        # Cached encoder (auto-generated)
    └── requirements.txt
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v20+`
- Python `3.8+`
- MongoDB (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/iamDevRajput/KisaanSaathi.git
cd KisaanSaathi
```

### 2. Start the ML Service

```bash
cd ml-service

# Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install flask pandas numpy scikit-learn

# Start the service (runs on port 5003)
python app.py
```

> The model will auto-train on first launch and cache itself as `crop_model.pkl`.

### 3. Start the Backend

```bash
cd backend
npm install
# Configure .env (see Environment Variables section below)
npm run dev
```

> The backend starts on `http://localhost:5002`

### 4. Start the Frontend

```bash
cd frontend
npm install
# Configure .env (see Environment Variables section below)
npm run dev
```

> The frontend starts on `http://localhost:5173`

---

## 🔑 Environment Variables

### `frontend/.env`

```env
# Backend API base URL (no trailing slash)
VITE_API_URL=http://localhost:5002

# Google OAuth Client ID (from Google Cloud Console)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here

# Google Gemini API Key (from https://aistudio.google.com)
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### `backend/.env`

```env
# MongoDB connection string
MONGO_URI=mongodb://localhost:27017/kisansathi

# Express server port
PORT=5002

# Google OAuth Client ID (same as frontend)
GOOGLE_CLIENT_ID=your_google_client_id_here

# Internal ML service URL
FLASK_URL=http://127.0.0.1:5003

# SMTP settings for Nodemailer (consultation email notifications)
SMTP_USER=your-email@gmail.com
SMTP_PASS=your_16_char_app_password
SMTP_FROM=KisaanSaathi <your-email@gmail.com>
```

### ML Service
The ML service has no `.env` — it runs entirely on `127.0.0.1:5003` (internal only) and auto-configures itself using the CSV dataset.

---

## 📡 API Reference

### Auth — `/api/auth`

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | `{name, email, password, role, ...}` | Register a new user |
| `POST` | `/api/auth/signin` | `{email, password, role}` | Login with credentials |
| `POST` | `/api/auth/google` | `{token, role}` | Google OAuth login |

### Experts — `/api/experts`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/experts` | List all experts (with query filters) |
| `GET` | `/api/experts/:id` | Get expert profile |
| `PUT` | `/api/experts/:id` | Update expert profile |
| `PUT` | `/api/experts/:id/password` | Change expert password |
| `POST` | `/api/experts/:id/avatar` | Upload expert avatar (multipart) |
| `GET` | `/api/experts/:id/validate` | Validate expert session |

### Bookings — `/api/bookings`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/bookings` | Create a new booking |
| `GET` | `/api/bookings` | List all bookings |
| `GET` | `/api/bookings/:id` | Get booking by ID |

### Crop Prediction — `/api/crop`

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/api/crop/predict` | `{N, P, K, temperature, humidity, ph, rainfall}` | Get ML crop recommendation |

### Schemes — `/api/schemes`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/schemes` | List government agricultural schemes |

### ML Service (Internal)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service health check |
| `POST` | `/predict` | Predict crop from soil + climate inputs |

---

## 🌐 Deployment

### Frontend (Vercel)
1. Import the repository on [Vercel](https://vercel.com)
2. Set **Root Directory** → `frontend`
3. Add Environment Variables in Vercel Project Settings:
   - `VITE_API_URL` → Your deployed backend URL
   - `VITE_GOOGLE_CLIENT_ID` → Your Google Client ID
   - `VITE_GEMINI_API_KEY` → Your Gemini API key
4. Deploy — Vercel auto-detects Vite and configures SPA routing

### Backend (Vercel / Railway / Render)
1. Import the same repository as a **separate** Vercel project
2. Set **Root Directory** → `backend`
3. Add Environment Variables (see above)
4. Set **Build Command** → _(none)_ and **Output** → `server.js`

> ⚠️ **Note:** `MONGO_URI` should point to MongoDB Atlas (not localhost) in production.

### ML Service
> The ML service is designed as an **internal microservice** and is not currently exposed publicly. For production, deploy it on a Python-capable server (e.g., [Railway](https://railway.app), [Render](https://render.com)) and update `FLASK_URL` in your backend's environment variables.

---

## 📸 Screenshots

![KisaanSaathi Platform](docs/screenshot.png)

| Page | Description |
|---|---|
| 🏠 Landing Page | Hero section, feature highlights, testimonials |
| 🔐 Auth Page | Role selector, login/signup with Google OAuth |
| 🌾 Farmer Dashboard | AI assistant, crop recommendation, expert connect |
| 👨‍🔬 Expert Dashboard | Pending queries, respond-to-farmer, case history |
| 🛡️ Admin Dashboard | User management, expert moderation, settings |

---

## 🧪 Testing & Limitations

### Verification
- **API & Role Flows**: Manually verified signup/signin, Google OAuth, Farmer/Expert/Admin role routes, booking creation, and Flask `/predict` crop recommendation locally and against the live deployment ([kisaan-saathi-one.vercel.app](https://kisaan-saathi-one.vercel.app)).
- **Automated Tests**: No automated Jest or Pytest suite is currently included in this repository (tracked for future addition).

### Known Limitations
- **Internal ML Microservice**: The Python Flask Random Forest microservice runs independently (`127.0.0.1:5003` locally) and must be deployed separately with `FLASK_URL` configured for live ML crop predictions.
- **Third-Party Keys**: Conversational advisory and email notifications require valid `GEMINI_API_KEY` and SMTP credentials in environment variables.

---

## 🗺️ Roadmap (Planned)

- [ ] JWT-based stateless authentication
- [ ] Push notifications (Web Push API)
- [ ] Mobile-responsive Progressive Web App (PWA)
- [ ] Real-time chat between farmer and expert (Socket.io)
- [ ] Pest & disease image-based detection (CNN model)
- [ ] Multi-language support (Hindi, Marathi, Punjabi)
- [ ] Marketplace module (seeds, fertilizers)
- [ ] ML model retraining pipeline with new data

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a **Pull Request**

Please ensure your code follows the existing project structure and does not break existing functionality.

---

## 📄 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute this project with attribution.

---

## 👨‍💻 Author

<div align="center">

**Dev Rajput**

[![GitHub](https://img.shields.io/badge/GitHub-iamDevRajput-181717?style=for-the-badge&logo=github)](https://github.com/iamDevRajput)

*Built with ❤️ for India's farmers*

</div>

---

<div align="center">

⭐ **If you found this project useful, please consider giving it a star!** ⭐

</div>
