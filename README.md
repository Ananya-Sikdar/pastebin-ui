# Pastebin Lite – Full Stack Application

Pastebin Lite is a simplified Pastebin-like web application that allows users to quickly store and share text content using a generated shareable link. Each paste may optionally expire based on time (TTL) or number of views.

This project was implemented as part of a **Full Stack Developer take-home assignment**, focusing on backend correctness, clean API design, and real-world deployment.

---

## 🚀 Live Deployment

- **Frontend (Vercel)**  
  https://pastebin-ui-eta.vercel.app/

- **Backend (Render)**  
  https://pastebin-backend-2gjv.onrender.com

- **Health Check**  
  https://pastebin-backend-2gjv.onrender.com/api/healthz

  ---

## 📌 Project Description

The application allows users to:
- Create text pastes without authentication
- Generate a unique, shareable URL for each paste
- Optionally expire pastes:
  - After a fixed duration (TTL in seconds)
  - After a fixed number of views
- Prevent access to expired or exhausted pastes
- Access a simple UI backed by robust APIs

The system is fully deployed using free-tier cloud services and is suitable for automated evaluation.

---

## 🧱 Architecture Overview

- The **frontend** is a thin React UI responsible for input and display
- The **backend** handles all business logic, validation, expiry rules, and persistence
- The **database** stores paste content and metadata
- The frontend is stateless; the backend is the single source of truth

Backen Repo -- https://github.com/Ananya-Sikdar/pastebin-backend

---

## 🛠 Tech Stack

### Frontend
- React.js (Create React App)
- JavaScript (ES6+)
- HTML & CSS
- Hosted on **Vercel**

### Backend
- Java 17
- Spring Boot
- Spring Web, Spring Data JPA
- Docker
- Hosted on **Render**

### Database
- PostgreSQL
- Hosted on **Neon (serverless PostgreSQL)**

---

---

## ✨ Features

- Create and share text pastes
- Optional expiry by time (TTL)
- Optional expiry by view count
- Shareable public URLs
- HTML-safe rendering (prevents XSS)
- Clean API responses
- Health check endpoint
- Fully Dockerized backend
- Production-ready deployment

---
