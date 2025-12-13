# 🏗️ GenArchAI - AI-Powered Architectural Design Platform

An intelligent platform that automates architectural design generation, cost estimation, renovation planning, and provides AI-powered design assistance.

---

## 👥 Team Members

| Name | Role | Module |
|------|------|--------|
| **Ameen Ali** | Backend Lead | Cost Estimation & Database |
| **Farah Fahmi** | Repository Manager | Design Generation |
| **Gayathri Krishna** | QA Lead | Renovation & Style Transformation |
| **Fathima Sana** | Frontend Lead | Chatbot & UI Development |

---

## 📁 Project Structure
```
genarchai/
├── backend/              # Backend application
│   ├── app.py           # Main Flask application
│   ├── config.py        # Configuration settings
│   ├── database/        # Database models and config
│   ├── modules/         # Core feature modules
│   │   ├── cost_estimation/
│   │   ├── design_generation/
│   │   ├── renovation/
│   │   └── chatbot/
│   └── routes/          # API endpoints
├── frontend/            # React frontend
├── datasets/            # Training datasets
├── models/              # Trained ML models
├── docs/                # Documentation
└── tests/               # Test files
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL 14+
- Git

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/genarchai.git
cd genarchai
```

**2. Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your actual API keys
```

**3. Backend Setup**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**4. Frontend Setup**
```bash
cd frontend
npm install
```

**5. Database Setup**
```bash
# Create PostgreSQL database
createdb genarchai
# Run migrations (to be added)
```

---

## 📦 Module Status

- [ ] **Cost Estimation** (Ameen) - Training model
- [ ] **Design Generation** (Farah) - API integration
- [ ] **Renovation Module** (Gayathri) - Development
- [ ] **Chatbot** (Sana) - OpenAI integration-complete 
- [ ] **Frontend Integration** - Pending
- [ ] **Database Setup** - Pending
## 🧩 Module Details
### 🤖 DesignBot Module

AI-powered architectural assistant built using FastAPI and OpenAI API.

#### Features
- House planning assistance
- Low-budget design suggestions
- Material recommendations
- Space optimization ideas
- Modern architectural concepts

#### Tech Stack
- FastAPI
- Python
- OpenAI API
- Uvicorn

#### Status
✅ Phase 1 completed  
✔ Core chatbot stable and locked  
✔ API tested via Swagger UI


---

## 🔧 Development Workflow

### Branch Strategy
- `main` - Production-ready code
- `develop` - Integration branch
- `feature/module-name` - Individual features

### Working on Your Module
```bash
# Create your feature branch
git checkout -b feature/your-module-name

# Make changes and commit
git add .
git commit -m "feat: add [description]"

# Push to GitHub
git push origin feature/your-module-name

# Create Pull Request on GitHub
```

---

## 🧪 Testing
```bash
# Run backend tests
cd backend
pytest

# Run frontend tests
cd frontend
npm test
```

---

## 📚 API Documentation

Will be available at: `http://localhost:5000/api/docs`

---

## 🤝 Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Test thoroughly
4. Create a Pull Request
5. Wait for review from team members

---

## 📞 Contact

For questions, reach out to the team leads or create an issue in this repository.

---

## 📄 License

This project is developed as part of an academic project at [Your University Name].
