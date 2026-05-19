# CareBridge Taiwan  
## AI-Powered Multilingual Healthcare Navigation & Communication Platform

CareBridge Taiwan is an AI-powered multilingual healthcare assistant designed to help foreigners, international students, travelers, and migrant workers in Taiwan communicate with hospitals, understand medical situations, detect emergencies, and access healthcare services safely.

The system integrates multilingual medical translation, healthcare NLP, emergency severity detection, hospital recommendation, evidence-based healthcare retrieval, safety monitoring, and real-time analytics into a unified healthcare AI platform.

---

# Project Motivation

Foreign residents in Taiwan often face language barriers while:

- Explaining symptoms to doctors
- Finding nearby hospitals
- Handling emergency situations
- Understanding medical instructions
- Navigating Taiwan healthcare systems

This project aims to reduce healthcare communication barriers using AI and multilingual healthcare technologies.

---

# Core Features

## Multilingual Healthcare Assistant
- Symptom understanding
- Healthcare department recommendation
- Emergency severity detection
- Doctor communication generation

## Medical Translation System
Supports:
- English
- Chinese
- Tamil
- Indonesian
- Vietnamese
- Japanese
- Korean

Features:
- Verified medical translation memory
- AI fallback translation
- Multilingual healthcare phrase translation

## Smart Hospital Recommendation
- Nearby hospital recommendation
- Emergency hospital prioritization
- Google Maps integration
- Department-based ranking
- Location-aware recommendation

## Evidence-Based Healthcare Guidance
- Dataset-backed healthcare responses
- Retrieval-based medical guidance
- Healthcare knowledge integration

## Admin Dashboard
- Hospital CRUD management
- Safety monitoring
- Emergency logs
- Real-time analytics
- Translation monitoring

## Real-Time Analytics
Tracks:
- Healthcare queries
- Emergency cases
- Translation usage
- Department recommendations
- Translation sources

---

# AI & Technologies Used

## Frontend
- Next.js
- TypeScript
- Tailwind CSS

## Backend
- FastAPI
- Python

## AI / NLP
- NLLB Translation Model
- Healthcare NLP
- Vector Retrieval
- ChromaDB
- Translation Memory System

## Data Processing
- Pandas
- JSON Logging
- CSV Datasets

---

# Datasets Used

## MedQuAD
Healthcare question-answering dataset used for evidence-based healthcare responses.

## MediQA
Medical NLP and healthcare reasoning dataset.

## OPUS / WikiMatrix
Multilingual translation datasets supporting multiple healthcare language pairs.

## Taiwan Hospital Dataset
Hospital information including:
- hospital names
- emergency levels
- addresses
- locations
- websites

## Verified Medical Translation Dataset
Custom multilingual healthcare translation records.

---

# System Architecture

User Query
↓
Multilingual Translation Layer
↓
Healthcare NLP Processing
↓
Emergency Severity Detection
↓
Department Recommendation
↓
Evidence Retrieval
↓
Hospital Recommendation
↓
Safety Monitoring & Analytics

---

# Project Modules

## User Modules
- Assistant
- Translation
- Hospital Finder
- Emergency Help
- Healthcare Guidance

## Admin Modules
- Hospital Management
- Safety Dashboard
- Analytics Dashboard

---

# Authentication System

## User Login
Normal users can:
- access assistant
- use translation
- search hospitals

## Admin Login
Admins can:
- manage hospitals
- monitor safety logs
- view analytics

### Default Admin Credentials

Email:
admin@carebridge.com

Password:
admin123

---

# Installation Guide

# 1. Clone Project

```bash
git clone https://github.com/YOUR_USERNAME/healthcare_ai_platform.git
cd healthcare_ai_platform
```

---

# 2. Backend Setup

## Create Virtual Environment

```bash
python -m venv .venv
```

## Activate Virtual Environment

### Windows

```bash
.venv\Scripts\activate
```

### Linux/Mac

```bash
source .venv/bin/activate
```

---

## Install Backend Dependencies

```bash
pip install -r requirements.txt
```

---

## Run Backend

```bash
uvicorn backend.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger API Docs:

```text
http://127.0.0.1:8000/docs
```

---

# 3. Frontend Setup

Go to frontend folder:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Install lucide-react:

```bash
npm install lucide-react
```

Run frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

---

# Demo Workflow

## User Demo
1. Register account
2. Login
3. Use healthcare assistant
4. Translate medical messages
5. Search hospitals
6. Test emergency detection

## Admin Demo
1. Login as admin
2. Open analytics dashboard
3. Open safety monitoring
4. Add/edit/delete hospitals
5. Monitor real-time logs

---

# Example Healthcare Queries

- I have chest pain and breathing difficulty
- I fell down and my ankle is swollen
- I have severe stomach pain
- I need to see a doctor
- Where is the nearest emergency hospital?

---

# Research Contribution

This project demonstrates:

- AI-powered multilingual healthcare communication
- Emergency healthcare prioritization
- Healthcare NLP integration
- Evidence-based healthcare retrieval
- Taiwan healthcare accessibility for foreigners
- Real-time healthcare analytics
- Healthcare AI safety monitoring

---

# Future Work

- Speech-to-speech healthcare communication
- Mobile application deployment
- Real hospital API integration
- AI voice assistant
- Wearable healthcare integration
- Clinical deployment in Taiwan hospitals

---

# Screenshots

## Homepage
[Add Screenshot]

## Healthcare Assistant
[Add Screenshot]

## Translation System
[Add Screenshot]

## Hospital Recommendation
[Add Screenshot]

## Admin Dashboard
[Add Screenshot]

## Analytics Dashboard
[Add Screenshot]

---

# Author

Developed as a Master's AI Healthcare Research Project.

National Taipei University of Technology (NTUT)
Department of Electrical Engineering & Computer Science

---

# License

This project is developed for academic and research purposes.