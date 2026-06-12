# Project 4 – Form Design & Validation

A professional signup form built with pure HTML, CSS, and JavaScript.
No frameworks, no libraries — just clean vanilla code.

## 📁 Project Structure

project4/

├── index.html   → Form structure (semantic HTML)

├── style.css    → Styling and dark theme

├── script.js    → Validation logic

└── README.md    → Project documentation


## 🚀 How to Run

1. Download or clone this project folder
2. Open the folder in **VS Code**
3. Install the **Live Server** extension (if not already installed)
4. Right-click on `index.html` → click **"Open with Live Server"**
5. The form will open in your browser automatically

> You can also just double-click `index.html` to open it directly in your browser.


## ✅ Features

- First Name & Last Name validation
- Email format validation using Regex
- Password strength meter (Very Weak → Strong)
- Password & Confirm Password match check
- Show / Hide password toggle
- Terms & Conditions checkbox validation
- Real-time error and success messages
- JSON payload display on successful submission
- Fully responsive (works on mobile too)
- Accessible with ARIA attributes


## 🧠 Key Concepts Used

| Concept | Description |
|---|---|
| Semantic HTML | Proper use of `<form>`, `<label>`, `<input>` tags |
| `event.preventDefault()` | Stops page refresh on form submit |
| Regex Validation | Pattern matching for email and password |
| DOM Manipulation | Dynamic error/success messages injected via JS |
| ARIA Attributes | `aria-invalid`, `aria-describedby`, `aria-live` for accessibility |
| Password Strength | 5-level strength meter using regex scoring |


## 🛡️ Validation Rules

**Name**
- Required field
- Only letters, spaces, hyphens, or apostrophes allowed

**Email**
- Required field
- Must follow standard email format (e.g. `ali@example.com`)

**Password**
- Minimum 8 characters
- Must contain at least one uppercase letter (A–Z)
- Must contain at least one lowercase letter (a–z)
- Must contain at least one number (0–9)
- Must contain at least one special character (`#?!@$%^&*-`)

**Confirm Password**
- Must exactly match the password field


**Terms & Conditions**
- Checkbox must be checked before submitting


## 🎓 Course Info

- **Program:** Frontend Development
- **Project:** 4 – Optional Mastery Phase
- **Topic:** Form Design & Validation
- **Batch:** 2026

