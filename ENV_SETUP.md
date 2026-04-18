# Portfolio Environment Setup

## 🔐 API Keys & Environment Variables

This project uses environment variables to manage sensitive API keys and configuration. This prevents accidental exposure of secrets when pushing to GitHub.

---

## 📋 Files Overview

### `config.js`
The main configuration file that contains all API keys and settings.
- **DO NOT** commit this file if it contains real API keys
- This file is referenced in `index.html` before `script.js`

### `.env.local` (Git Ignored)
Local development environment file with your actual API keys.
- **Automatically git-ignored** (see `.gitignore`)
- Used for local testing
- Should NOT be committed to GitHub

### `.env.example`
Template file showing what environment variables are needed.
- Safe to commit to GitHub
- Developers copy this to `.env.local` and fill in their own values

### `.gitignore`
Git configuration file that prevents sensitive files from being committed.
- Excludes `.env`, `.env.local`, and other sensitive files
- Prevents API keys from being exposed

---

## 🚀 Setup Instructions

### 1. For Local Development

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your actual API keys:
```
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
VITE_EMAILJS_SERVICE_ID=service_portfolio
VITE_EMAILJS_TEMPLATE_ID=template_contact
VITE_RECIPIENT_EMAIL=your-email@example.com
```

### 2. For Production / Deployment

Update `config.js` with your production API keys:
```javascript
const CONFIG = {
    EMAILJS_PUBLIC_KEY: "your_production_key",
    EMAILJS_SERVICE_ID: "service_portfolio",
    EMAILJS_TEMPLATE_ID: "template_contact",
    RECIPIENT_EMAIL: "your-email@example.com"
};
```

### 3. Verify .gitignore

Check that `.gitignore` includes:
```
.env
.env.local
.env.*.local
```

---

## 🔑 EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/)
2. Get your **Public Key** from Settings
3. Create an Email Service and get the **Service ID**
4. Create an Email Template and get the **Template ID**
5. Add these values to `.env.local` or `config.js`

---

## ✅ Checklist

- [ ] `.env.local` is in `.gitignore` (it is!)
- [ ] `.env.example` is safe to commit (it is!)
- [ ] `config.js` is updated with your keys
- [ ] `index.html` loads `config.js` before `script.js` (it does!)
- [ ] `script.js` uses `CONFIG` instead of hardcoded values (it does!)
- [ ] Never commit `.env.local` to GitHub
- [ ] Never commit `config.js` with real API keys

---

## 🛡️ Security Best Practices

✅ API keys are in `config.js` (git-ignored)  
✅ `config.js` is loaded before other scripts  
✅ `.gitignore` prevents accidental commits  
✅ `.env.example` provides safe template  
✅ Use `CONFIG` object throughout code  

---

## 📝 Current Configuration

```javascript
CONFIG = {
    EMAILJS_PUBLIC_KEY: "kvgJtGjmdf7uMpfG-",
    EMAILJS_SERVICE_ID: "service_portfolio",
    EMAILJS_TEMPLATE_ID: "template_contact",
    RECIPIENT_EMAIL: "ranganiembca2026@gmail.com"
}
```

All API calls now use `CONFIG.KEY_NAME` instead of hardcoded values!
