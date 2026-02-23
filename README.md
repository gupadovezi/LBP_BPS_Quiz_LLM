# 🧠 LBP BPS Quiz LLM

An interactive **Low Back Pain (LBP) quiz application** powered by **LLMs (Gemini API)**, designed to assess and reinforce knowledge aligned with the **Biopsychosocial (BPS) model**.

This project supports clinicians, students, and health professionals by promoting evidence-based understanding of low back pain.

🔗 **Live App (AI Studio):**  
https://ai.studio/apps/a99b31e2-36a5-402f-8537-b297099121cb

---

## 📌 Project Purpose

Low back pain is one of the leading causes of disability worldwide.  
Despite strong guideline recommendations supporting the biopsychosocial model, misconceptions remain common.

This app:

- 📝 Generates or evaluates quiz responses using LLMs  
- 🧩 Reinforces BPS-aligned reasoning  
- 📚 Encourages evidence-based thinking  
- 🤖 Uses Google Gemini API for intelligent feedback  

---

## 🛠️ Tech Stack

- **Frontend:** Vite + TypeScript  
- **LLM Integration:** Google Gemini API  
- **Runtime:** Node.js  
- **Environment Variables:** `.env.local` configuration  

---

## 🚀 Run Locally

### ✅ Prerequisites

- Node.js (latest LTS recommended)
- A valid Gemini API key

---

### 1️⃣ Clone the repository

```bash
git clone https://github.com/gupadovezi/LBP_BPS_Quiz_LLM.git
cd LBP_BPS_Quiz_LLM
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Configure environment variables

Create a file named:

```
.env.local
```

Add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

---

### 4️⃣ Start the development server

```bash
npm run dev
```

Open your browser and go to:

```
http://localhost:3000
```

---

## 🔑 Environment Variables

| Variable | Description |
|----------|------------|
| `GEMINI_API_KEY` | Google Gemini API authentication key |

---

## 🌐 Deployment

You can deploy this app using:

- Vercel
- Netlify
- Railway
- Render

⚠️ Make sure to configure the `GEMINI_API_KEY` in your hosting provider’s environment variables.

---

## 📚 Educational Context

This application supports:

- Evidence-based practice
- Guideline-consistent LBP management
- Biopsychosocial model integration
- Clinical reasoning development

---

## 👨‍💻 Author

**Gustavo J. Padovezi Neves Cruz**  
GitHub: https://github.com/gupadovezi  

---

## 📄 License

This project is open-source.  
You may add a license (e.g., MIT) depending on your intended use.
