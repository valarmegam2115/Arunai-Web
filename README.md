# Arunai Engineering College Web Portal

A high-performance, secure, and production-ready web application for Arunai Engineering College. Built with a React + Vite frontend and a hardened Node.js + Express backend with SQLite persistence.

---

## 📖 Table of Contents
1. [Project Architecture](#-project-architecture)
2. [Prerequisites](#-prerequisites)
3. [Environment Configuration](#-environment-configuration)
4. [Getting Started](#-getting-started)
   - [Backend Setup](#backend-setup)
   - [Frontend Setup](#frontend-setup)
5. [Project Directory Structure](#-project-directory-structure)
6. [Key Features & Implemented Systems](#-key-features--implemented-systems)
   - [Dynamic Gallery Management](#dynamic-gallery-management)
   - [Security & Production Hardening](#security--production-hardening)
   - [Component & Routing Optimization](#component--routing-optimization)
7. [API Endpoint Documentation](#-api-endpoint-documentation)
8. [Production Deployment Checklist](#-production-deployment-checklist)
9. [Advanced: Migrating Media to AWS S3](#-advanced-migrating-media-to-aws-s3)

---

## 🏗️ Project Architecture

```mermaid
graph TD
    Client[React Frontend / Vite] -->|API Requests| Express[Node.js / Express Server]
    Express -->|Hardened Security| Helmet[Helmet Headers]
    Express -->|Rate Limiter| Limiters[Global & Auth Limiters]
    Express -->|ORM / Queries| DB[(SQLite Database)]
    Express -->|Local Media Storage| Disk[uploads/ Directory]
```

* **Frontend**: React.js with Vite for fast client builds, TailwindCSS (via Vanilla CSS utilities) for styling, and custom lightweight client-side routing.
* **Backend**: Express.js server providing secure REST APIs.
* **Database**: SQLite3 with automatic migrations (`initDb.js`) for reliable structure versioning.
* **Security**: Multi-tier rate limiters, security-header hardening via Helmet, strict payload limits, and API request validation.

---

## ⚙️ Prerequisites

Before launching the project, ensure you have the following installed:
* **Node.js**: `v18.x` or higher
* **npm**: `v9.x` or higher
* **SQLite3**: Local system binaries (usually included with Node packages)

---

## 🔒 Environment Configuration

Create `.env` configuration files in both directories.

### Backend Config (`Backend/.env`)
```ini
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-production-domain.com
JWT_SECRET=YOUR_SUPER_SECRET_JWT_KEY_CHANGE_THIS
ADMIN_PASSWORD=YOUR_SECURE_ADMIN_DASHBOARD_PASSWORD
```

### Frontend Config (`FrontEnd/.env`)
```ini
VITE_API_URL=https://api.your-production-domain.com
```

---

## 🚀 Getting Started

### Backend Setup
1. Navigate into the backend directory:
   ```bash
   cd Backend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Initialize the database and tables:
   ```bash
   node models/initDb.js
   ```
4. Run in development mode:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate into the frontend directory:
   ```bash
   cd FrontEnd
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```

---

## 📂 Project Directory Structure

```text
Arunai-Web/
├── Backend/
│   ├── config/              # Server configuration helpers
│   ├── controllers/         # REST API controller functions
│   ├── middlewares/         # Auth verification, Helmet security & Rate limits
│   ├── models/              # SQLite database initializers and schemas
│   ├── routes/              # Express API route endpoints
│   ├── uploads/             # Server storage directory for dynamic media
│   ├── server.js            # Node server core entrypoint
│   └── package.json
├── FrontEnd/
│   ├── public/              # Static assets (logos, course documents, pdfs)
│   │   └── logos/           # Praxire & Accreditation logos
│   ├── src/
│   │   ├── components/      # Global layout items (Navbar, PageEnd)
│   │   ├── pages/           # Base pages (Home, ContactUs, IQAC, AdminDashboard)
│   │   ├── utils/           # Custom API handlers and routing navigation
│   │   ├── App.jsx          # Application wrapper
│   │   ├── Routing.jsx      # Route-to-page registry
│   │   └── main.jsx         # Vite core React bootstrapper
│   └── package.json
└── README.md
```

---

## 🛡️ Key Features & Implemented Systems

### Dynamic Gallery Management
* Admin dashboards feature a drag-and-drop file upload utility linked to the `/api/upload` endpoint.
* Replaced hardcoded static image paths with database-driven queries, allowing admins to add/delete gallery content instantly.

### Security & Production Hardening
* **Helmet.js Integration**: Configured secure HTTP headers including strict Content Security Policy (CSP), HSTS protection, and frameguard configurations to prevent clickjacking.
* **3-Tier Rate Limiting**:
  * *Global Limiter*: Prevents DDoS attacks by restricting general client traffic.
  * *Auth Limiter*: Hardens login endpoints against brute-force attacks.
  * *Upload Limiter*: Rate-limits file uploads to prevent server disk overflow.
* **Reverse Proxy Trust**: Enabled Express `trust proxy` configuration to ensure rate limiters resolve real client IPs when hosted behind Nginx or Cloudflare.

### Component & Routing Optimization
* **PageEnd Component**: Refactored the old footer component into a fully dynamic `PageEnd` component, utilizing client-side `navigateTo` events to prevent hard browser refreshes.
* **Developer Credit**: Styled a separate `Designed & Developed by Praxire` bar with a white background and high-visibility typography matching academic branding.

---

## 📡 API Endpoint Documentation

All endpoints (except Authentication) are prefixed with `/api`.

| HTTP Method | Route | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | Authenticates Admin & returns JWT token | No |
| **GET** | `/api/gallery` | Retrieves all active gallery photos | No |
| **POST** | `/api/gallery` | Adds a new photo to the gallery | Yes |
| **DELETE** | `/api/gallery/:id` | Deletes a photo from the gallery | Yes |
| **POST** | `/api/upload` | Uploads raw image/pdf and returns public URL | Yes |
| **GET** | `/api/iqac/settings` | Gets dynamic IQAC page title configurations | No |
| **PUT** | `/api/iqac/settings` | Updates dynamic IQAC page title configs | Yes |

---

## 📋 Production Deployment Checklist

1. **Configure Environment Variables**:
   Ensure `NODE_ENV=production` is set, and generate high-entropy strings for `JWT_SECRET` and `ADMIN_PASSWORD`.
2. **Reverse Proxy & Domain Lock**:
   Set `CORS_ORIGIN` to match your actual frontend website domain to prevent cross-origin resource hijacking.
3. **Build Frontend**:
   Run `npm run build` in the `FrontEnd` directory and configure your web server (Nginx/Apache) to serve the static contents of the generated `FrontEnd/dist` directory.
4. **Process Manager**:
   Serve the backend using a process manager like **PM2** to guarantee auto-restarts upon crash:
   ```bash
   pm2 start server.js --name "arunai-backend"
   ```

---

## ☁️ Advanced: Migrating Media to AWS S3

If hosting the backend on serverless or ephemeral hosting (e.g. AWS Fargate, Render, Heroku), local file uploads in `uploads/` will be deleted whenever the server restarts. To prevent this, configure AWS S3 storage:

1. **Install dependencies**:
   ```bash
   npm install @aws-sdk/client-s3 multer-s3
   ```
2. **Add Environment Variables**:
   Add `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, and `AWS_BUCKET_NAME` to your backend `.env` file.
3. **Update `Backend/routes/upload.js`**:
   Replace the local disk storage setup with `multer-s3`:

   ```javascript
   const { S3Client } = require('@aws-sdk/client-s3');
   const multerS3 = require('multer-s3');

   const s3 = new S3Client({
       credentials: {
           accessKeyId: process.env.AWS_ACCESS_KEY_ID,
           secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
       },
       region: process.env.AWS_REGION
   });

   const storage = multerS3({
       s3: s3,
       bucket: process.env.AWS_BUCKET_NAME,
       acl: 'public-read',
       contentType: multerS3.AUTO_CONTENT_TYPE,
       key: function (req, file, cb) {
           const ext = path.extname(file.originalname).toLowerCase();
           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
           cb(null, `${uniqueSuffix}${ext}`);
       }
   });
   ```
4. **Update Response Handler**:
   Update `upload.js` router post response to return S3 URL:
   ```javascript
   // Change:
   // const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;
   
   // To:
   const fileUrl = req.file.location;
   ```
