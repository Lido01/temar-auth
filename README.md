# Temar-Auth Web Application

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PHP](https://img.shields.io/badge/backend-PHP%208.x-777bb4.svg)
![MySQL](https://img.shields.io/badge/database-MySQL-4479a1.svg)

**Temar-Auth** is a secure, lightweight authentication system designed for student-focused platforms. It provides a clean interface for users to register, log in, and manage their session-based profiles using a PHP backend and a responsive frontend.

---

## 🚀 Features

* **User Registration:** Multi-step form with validation for name, department, and interests.
* **Secure Login:** Credential verification with password hashing (Bcrypt).
* **Responsive UI:** Mobile-first design using modern CSS Grid and Flexbox.
* **Session Management:** Secure PHP sessions to protect private routes.
* **Clean Data Handling:** Includes "Clear" functionality for forms and input sanitization.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Backend:** PHP (Procedural or OOP)
* **Database:** MySQL
* **Icons:** FontAwesome / Custom SVG

---

## 📁 Project Structure

```text
temar-auth/
├── assets/
│   ├── css/
│   │   └── style.css       # Custom styling for forms
│   ├── js/
│   │   └── script.js      # Frontend validation and UI logic
│   └── img/               # Logos and icons
├── config/
│   └── db.php             # Database connection settings
├── includes/
│   ├── header.php         # Reusable navigation/header
│   └── footer.php         # Reusable footer
├── public/
│   ├── index.php          # Login page (Landing)
│   ├── register.php       # Registration page
│   └── dashboard.php      # Protected user area
└── server/
    ├── login_handler.php  # PHP logic for authentication
    └── reg_handler.php    # PHP logic for user creation