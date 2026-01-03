# Dayflow HRMS

Dayflow is a modern, comprehensive Human Resource Management System (HRMS) built with React and powered by Supabase. It provides a seamless experience for managing employees, attendance, leaves, and payroll in a unified interface.

![Dayflow Dashboard Preview](https://via.placeholder.com/800x400?text=Dayflow+Dashboard+Preview)

## 🚀 Features

### for Administrators
*   **Employee Management**: Add, view, and manage employee profiles with detailed information.
*   **Payroll Processing**: Manage salaries, view history, and generate payslips.
*   **Leave Management**: Review and approve/reject leave requests.
*   **Analytics Dashboard**: Visual overview of attendance trends, total employees, and pending requests.

### for Employees
*   **Attendance Tracking**: Easy check-in/check-out system with real-time duration tracking.
*   **Leave Requests**: Submit leave applications and track their status.
*   **Profile Management**: View and update personal information.
*   **Payroll History**: View processed salary details.

## 🛠️ Technology Stack

*   **Frontend**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Backend & Auth**: [Supabase](https://supabase.com/)
*   **Routing**: [React Router](https://reactrouter.com/)
*   **Styling**: Pure CSS with Variables (Dark Mode / Glassmorphism Design)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Charts**: [Recharts](https://recharts.org/)
*   **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)

## 📂 Project Structure

```
odoo_HRMs/
├── src/
│   ├── components/      # Reusable UI components (Sidebar, TopBar, StatCard, etc.)
│   ├── context/         # React Context (AuthContext)
│   ├── pages/           # Application pages (Dashboard, Employees, Attendance, etc.)
│   ├── supabaseClient.js # Supabase configuration
│   └── index.css        # Global styles and theme variables
├── supabase/            # SQL scripts for database setup
│   ├── schema.sql       # Database schema definition
│   └── seed_data.sql    # Sample data for testing
├── public/              # Static assets
└── package.json         # Dependencies and scripts
```

## ⚡ Getting Started

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn
*   A Supabase account

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/umang1506/odoo_HRMs.git
    cd odoo_HRMs
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    VITE_SUPABASE_URL=your_supabase_project_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Database Setup**
    *   Go to your Supabase project's SQL Editor.
    *   Run the contents of `supabase/schema.sql` to set up the tables and RLS policies.
    *   (Optional) Run `supabase/seed_data.sql` to populate with sample data.

5.  **Run the Application**
    ```bash
    npm run dev
    ```

## 🔐 Security

This project uses **Row Level Security (RLS)** in Supabase to ensure data privacy:
*   Employees can only view and edit their own data.
*   Admins have elevated privileges to view and manage all records.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
