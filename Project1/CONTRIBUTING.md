# Contributing to Project1

Thank you for your interest in contributing to Project1. To maintain high code quality and professional standards, please follow these guidelines.

---

## Code of Conduct

By participating in this project, you agree to abide by standard professional conduct, respecting all community members and developers.

---

## Getting Started

1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/your-username/Project1.git
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a new branch for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

---

## Coding Standards & Guidelines

- **Typography & Font:** Use Inter typography across all layouts.
- **Icons:** Use Lucide React icons. Under no circumstances should emojis be added to the codebase.
- **CSS Styles:** Utilize Tailwind CSS classes for visual declarations. Adhere strictly to base component tokens:
  - Base border radius: `20px` (or `rounded-[20px]`).
  - Base padding: `28px` (or `p-7`).
  - Card background: `#FFFFFF` with border `#F0EDFF`.
- **Responsive Layouts:** Ensure all layouts have no horizontal overflow and scale cleanly from mobile devices to ultrawide desktops.

---

## Pull Request Process

1. Ensure the project builds successfully without any errors or warnings:
   ```bash
   npm run build
   ```
2. Commit your changes with clear, descriptive messages:
   ```bash
   git commit -m "Refactor: Add dynamic subject filtering in Upload Manager"
   ```
3. Push to your branch and open a Pull Request against the `master` branch.
4. Provide a detailed summary of the changes and testing performed.
