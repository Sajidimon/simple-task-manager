# TaskFlow - Premium Task Management System

A sleek, modern Kanban-style task management system built with Laravel 11, React, and Chakra UI v2. TaskFlow helps teams organize daily work, track progress, and stay organized with a premium, user-friendly interface.

## ✨ Features
- **Kanban Board**: Drag-and-drop-ready visual task tracking (Pending, In Progress, Completed).
- **Task CRUD**: Create, Update, and Delete tasks with real-time feedback.
- **Secure Authentication**: Built-in user registration and login.
- **Premium UI**: Designed with Chakra UI v2 for a professional, responsive, and accessible experience.
- **Ownership-based Authorization**: Users can only see and manage their own tasks.

## 🚀 Technologies Used
- **Backend**: Laravel 11, PHP 8.4
- **Frontend**: React JS, Inertia.js, Vite
- **UI Library**: Chakra UI v2, React Icons
- **Database**: SQLite
- **Testing**: PHPUnit (Feature Tests)

## 🛠️ Setup Instructions

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js & NPM

### Installation

1. **Clone the repository** (if applicable) or enter the project directory:
   ```bash
   cd simple-task-manager
   ```

2. **Install PHP dependencies**:
   ```bash
   composer install
   ```

3. **Install JS dependencies**:
   ```bash
   npm install
   ```

4. **Environment Configuration**:
   The `.env` file is already configured for SQLite. Ensure `database/database.sqlite` exists:
   ```bash
   # On Windows (PowerShell)
   New-Item -Path database/database.sqlite -ItemType File
   ```

5. **Run Migrations and Seed data**:
   ```bash
   php artisan migrate:fresh --seed
   ```
   *Note: This creates a demo user with email `demo@example.com` and password `password`.*

6. **Build Frontend Assets**:
   ```bash
   npm run build
   ```

7. **Start the Servers**:
   ```bash
   # Backend
   php artisan serve
   
   # Frontend (Dev mode)
   npm run dev
   ```

## 🧠 Assumptions & Decisions
- **Database Choice**: Used **Mysql** for the database to ensure zero-configuration setup for local evaluation.
- **Frontend Architecture**: Chose **Inertia.js** over a decoupled API to provide a seamless "monolith" development experience with the power of a Single Page Application (SPA).
- **UI System**: Pivoted from Vanilla CSS to **Chakra UI v2** to leverage a robust component system and provide the "premium" feel requested while ensuring accessibility.
- **Laravel 11**: Upgraded to Laravel 11 (from 10) to ensure the best compatibility with PHP 8.4 and simplified configuration.

## 🧪 Testing Approach
- **Feature Testing**: Implemented automated feature tests in `tests/Feature/TaskTest.php`.
- **Authorization Checks**: Tests verify that users cannot access or modify tasks belonging to other users.
- **Validation Logic**: Verified that task creation and updates enforce required fields and correct data types.
- **To Run Tests**:
  ```bash
  php artisan test
  ```

---
© 2026 TaskFlow Inc.
