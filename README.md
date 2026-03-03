# Personal Password Security Auditor

A full-stack web application for auditing password strength in a mock/safe environment. No passwords are stored or logged. Users can check entropy, strength scores, and receive actionable security suggestions.

## Features

- Real-time password strength analysis using [zxcvbn](https://github.com/dropbox/zxcvbn)
- Entropy calculation (bits) via the backend API
- Character composition breakdown (uppercase, lowercase, numbers, symbols)
- Actionable security suggestions tailored to the entered password
- Security Tips sidebar with best practices
- Show / hide password toggle
- Fully client-side rendering — **no passwords are persisted anywhere**

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Backend  | Node.js, Express, Cors            |
| Frontend | React, Vite, Tailwind CSS, Lucide-React, Zxcvbn |

---

## Project Structure

```
password-auditor/
├── LICENSE
├── README.md
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── components/
            ├── PasswordInput.jsx
            ├── StrengthMeter.jsx
            ├── SecuritySuggestions.jsx
            └── SecurityTipsSidebar.jsx
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### 1. Start the Backend

```bash
cd backend
npm install
npm start
```

The API server will be available at `http://localhost:3001`.

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server will be available at `http://localhost:5173`.

---

## API Endpoints

### `POST /api/analyze`

Analyzes a password without storing it.

**Request body:**
```json
{ "password": "MyP@ssw0rd!" }
```

**Response:**
```json
{
  "entropy": 65.5,
  "suggestions": ["Use at least 12 characters"],
  "charTypes": {
    "hasLowercase": true,
    "hasUppercase": true,
    "hasNumbers": true,
    "hasSymbols": true
  },
  "length": 10
}
```

### `GET /api/health`

Returns server health status.

---

## Third-Party Modules & Licenses

### Backend (`backend/`)

| Package   | Version  | License | Repository                              |
|-----------|----------|---------|-----------------------------------------|
| express   | ^4.18.2  | MIT     | https://github.com/expressjs/express    |
| cors      | ^2.8.5   | MIT     | https://github.com/expressjs/cors       |

### Frontend (`frontend/`)

| Package          | Version   | License | Repository                                        |
|------------------|-----------|---------|--------------------------------------------------|
| react            | ^18.2.0   | MIT     | https://github.com/facebook/react                |
| react-dom        | ^18.2.0   | MIT     | https://github.com/facebook/react                |
| vite             | ^5.0.0    | MIT     | https://github.com/vitejs/vite                   |
| @vitejs/plugin-react | ^4.2.0 | MIT    | https://github.com/vitejs/vite-plugin-react      |
| tailwindcss      | ^3.4.1    | MIT     | https://github.com/tailwindlabs/tailwindcss      |
| autoprefixer     | ^10.4.16  | MIT     | https://github.com/postcss/autoprefixer          |
| postcss          | ^8.4.32   | MIT     | https://github.com/postcss/postcss               |
| lucide-react     | ^0.294.0  | ISC     | https://github.com/lucide-icons/lucide            |
| zxcvbn           | ^4.4.2    | MIT     | https://github.com/dropbox/zxcvbn                |

---

## Privacy Notice

This tool operates entirely in a **mock/demo environment**. Passwords entered into the UI are:
- Sent only to the local backend API (localhost) for analysis
- **Never logged, stored, or transmitted** to any external service
- Immediately discarded after the HTTP response is returned

---

## License

This project is licensed under the [MIT License](./LICENSE).
