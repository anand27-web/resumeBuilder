# IET Resume Builder

A modern, responsive, and AI-powered Resume Builder application. This project allows users to easily craft professional resumes, choose from different templates, and leverage AI to enhance their content and check ATS (Applicant Tracking System) compatibility.

## ✨ Features

- **Dynamic Resume Generation:** Instantly see your resume update as you type.
- **Multiple Templates:** Switch between different professional resume formats (Classic, Modern IT, etc.).
- **Smart ATS Matcher:** Paste a job description to get a compatibility score and actionable feedback on missing keywords.
- **AI Summary Generation:** Automatically generate professional summaries tailored to your role and skills.
- **AI Grammar Enhancement:** Improve the tone and fix grammar mistakes in your experience and project descriptions with a single click.
- **Print to PDF:** Export your finished resume directly to a clean, well-formatted PDF.
- **Mobile Friendly:** Fully responsive design for editing on the go.
- **Demo Data:** Quick-fill dummy data to test the builder's layout.

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3
- Vanilla JavaScript
- Tailwind CSS (via CDN)
- Lucide Icons

**Backend (AI Services):**
- Python 3
- Flask & Flask-CORS
- Requests
- `python-dotenv` for environment variable management

## 🚀 Getting Started

To run this project locally and enable the AI features, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/iet-resume-builder.git
cd iet-resume-builder
```

### 2. Set up the Backend (Python)
Ensure you have Python installed on your system.

Install the required dependencies:
```bash
pip install flask flask-cors requests python-dotenv
```

### 3. Configure Environment Variables (API Keys)
The AI features require API keys to function. 

1. Rename the included `.env.example` file to `.env`.
2. Open `.env` and add your API keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   AICC_API_KEY=your_aicc_api_key_here
   ```
*(Note: Never commit your real `.env` file to a public repository!)*

### 4. Start the AI Backend Server
Run the Flask app to handle AI requests:
```bash
python app.py
```
The server should now be running on `http://localhost:3000`.

### 5. Open the Application
Simply open the `index.html` file in your preferred web browser, or use an extension like VS Code Live Server to serve the frontend.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is open-source and available under the MIT License.
