# Project1 — K-12 Learning Management & Examination Platform

Project1 is a premium, feature-rich K-12 Learning Management System (LMS) designed to deliver a modern educational experience for students, teachers, and administrators. Built with React, Tailwind CSS, Recharts, and Lucide React icons, the platform provides role-based features to orchestrate learning paths, upload instructional content, schedule examinations, and track student growth.

---

## Key Features

### 1. Student Portal
- **Interactive Dashboard:** Tracks active courses, lessons completed, upcoming exam slots, and daily streaks.
- **Course & Lesson Player:** Fluid video content player displaying chapters, progress tracking, and key highlights.
- **Custom Question Paper Generator:** A 4-step wizard enabling students to configure and generate practice papers by grade, subject, and topic.
- **Examination Center:** Interactive quiz module with countdown timers, multiple-choice questions, and direct grading reports.
- **AI Learning Assistant:** A context-aware chat interface providing explanation assistance.
- **Payment Portal:** Secure payment checkout layouts supporting Cards, UPI, and Net Banking options.

### 2. Teacher Portal
- **Classroom Monitor:** Manages grades (3-12) with visual class metrics and student participation rates.
- **Media Upload Manager:** Dashed upload overlays with dynamic subject filtering (Maths & General Science for Grades 3-9; Maths, Physics, Chemistry for Grades 10-12).
- **Exam Slot Scheduler:** Interactive slots calendar with date/time pickers and multi-select topic checklists.
- **Performance analytics:** Student performance charts mapping average test scores.

### 3. Admin Dashboard
- **Unified Control Panel:** Real-time metrics tracking total students, teachers, active subscriptions, and pending content approvals.
- **User Moderation:** Full directory rosters for students and teachers with edit/block/unblock actions.
- **Content Moderation Queue:** Video content approval cards with rejection reason modals.
- **Global Exam Scheduler:** Central control desk for scheduling platform-wide examinations.
- **Platform Configuration:** Adjust base subscription pricing, GST rates, upload size limits, and toggle global maintenance mode.

---

## Technology Stack

- **Frontend Core:** React, Vite
- **Styling:** Tailwind CSS, Vanilla CSS
- **Icons:** Lucide React (zero emojis)
- **Data Visualizations:** Recharts (Area, Line, Bar, and Pie components)
- **Typography:** Inter Font family

---

## Installation & Setup

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Steps to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/chethankarna/Project1.git
   cd Project1
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Launch the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Generate production build:**
   ```bash
   npm run build
   ```

---

## Folder Structure

```
Project1/
├── src/
│   ├── components/
│   │   ├── auth/          # Authentication panels
│   │   ├── landing/       # Landing page sections
│   │   ├── layout/        # Sidebars, Topbars, and Layout wrappers
│   │   └── questionpaper/ # Question paper wizard components
│   ├── context/           # React contexts (AuthContext)
│   ├── pages/
│   │   ├── admin/         # 8 Admin dashboard subpages
│   │   ├── auth/          # Login and Sign up views
│   │   ├── landing/       # Landing main page
│   │   ├── student/       # Student dashboard and settings
│   │   └── teacher/       # Teacher dashboard and settings
│   ├── App.jsx            # Main Router setup
│   └── main.jsx           # App entry point
├── public/                # Static assets
├── index.html             # Application entry template
├── tailwind.config.js     # Tailwind CSS setup
└── package.json           # Project metadata and dependencies
```

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
