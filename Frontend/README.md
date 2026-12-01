# 🤖 AI Interview Assistant

An AI-powered interview preparation platform designed to help candidates improve their interview skills through personalized mock interviews, real-time AI interactions, and performance analysis.

The application allows users to practice interviews, receive AI-generated feedback, and identify areas for improvement.

## 🚀 Features

- **AI-Powered Interviews:** Practice interviews with an AI interviewer.
- **Real-Time Interaction:** Interactive interview experience using voice AI.
- **Authentication:** Secure user authentication and account management.
- **Interview Reports:** Get performance reports and feedback.
- **Personalized Questions:** AI-generated interview questions.
- **Responsive UI:** Clean and responsive user interface.
- **Dashboard:** Manage and access your interview sessions.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router

### Backend & AI Integration
- Node.js
- Express.js
- MongoDB
- Gemini API
- Vapi AI
- Clerk Authentication

## 📂 Project Structure

```text
AI-Interview-Assistant/
│
├── public/
├── src/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   │
│   │   └── interview/
│   │       ├── components/
│   │       └── pages/
│   │
│   ├── context/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-interview-assistant.git
```

### 2. Navigate to the Project Directory

```bash
cd ai-interview-assistant
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the required environment variables.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=your_backend_api_url
VITE_VAPI_PUBLIC_KEY=your_vapi_public_key
```

Keep your API secrets secure. Never commit private API keys or `.env` files to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📸 Application Preview

Add screenshots of your application here.

```markdown
![Home Page](./screenshots/home.png)
![Interview Page](./screenshots/interview.png)
![Dashboard](./screenshots/dashboard.png)
```

## 🎯 Project Objective

The main objective of this project is to make interview preparation more accessible and effective through artificial intelligence.

It helps candidates:
- Build confidence before real interviews.
- Improve communication skills.
- Practice technical and behavioral questions.
- Understand their strengths and weaknesses.
- Track interview performance.

## 🔮 Future Improvements

- Resume-based interview question generation.
- Advanced AI performance analytics.
- Multiple interview difficulty levels.
- Support for different job roles.
- Interview history and progress tracking.

## 👨‍💻 Author

**Manish Singh**

- GitHub: [@manishchdry08](https://github.com/manishchdry08)

---

⭐ If you find this project useful, consider giving it a star!