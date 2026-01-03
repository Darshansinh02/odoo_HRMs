<<<<<<< HEAD

# Dayflow HRMS

Dayflow is a premium Human Resource Management System built with React, Vite, and Supabase.

## Features
- **Role-based Access Control**: Admin and Employee dashboards.
- **Attendance Tracking**: Monitor check-ins and monthly stats.
- **Leave Management**: Request and approve leaves.
- **Payroll Visibility**: View salary history.
- **Employee Management**: Admin tools to manage staff.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Supabase**
   - Create a project on [Supabase](https://supabase.com).
   - Go to the SQL Editor and run the script found in `supabase/schema.sql`.
   - Copy your Project URL and Anon Key.
   - Create a `.env.user` or update `.env` (not committed) with:
     ```
     VITE_SUPABASE_URL=your_project_url
     VITE_SUPABASE_ANON_KEY=your_anon_key
     ```
   - *Note*: The app works in **Mock Mode** if no keys are provided, allowing you to view the UI.

3. **Run Locally**
   ```bash
   npm run dev
   ```

## Design System
- **Theme**: Dark Premium (Slate & Cyan)
- **Styling**: Vanilla CSS with simple utility classes (Glassmorphism).
- **Icons**: Lucide React.
=======
# odoo_HRMs
odoo hackathone project of Human Resource Management Syatem
>>>>>>> 068dc72f830bc09b9ef060a1cb0bc9f39a4a9a80
