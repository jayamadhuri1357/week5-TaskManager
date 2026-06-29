# 📋 Task Manager - Angular

## 📌 Project Overview

The **Task Manager** is a simple Angular web application developed as part of the **Week 5 Angular Basics Assignment**. The application allows users to manage tasks by performing Create, Read, Update, and Delete (CRUD) operations through an intuitive user interface.

The project demonstrates the use of **Angular Standalone Components**, **Reactive Forms**, **Routing**, **Form Validation**, and **Service-based data management** while following clean coding practices.

---

## 🎯 Assignment Objective

* Develop a Task Manager frontend using Angular.
* Implement CRUD (Create, Read, Update, Delete) operations.
* Use Angular Reactive Forms.
* Add form validation.
* Configure Angular Routing.
* Follow clean coding standards and documentation.

---

# 🚀 Features

* ➕ Add New Tasks
* 📋 View All Tasks
* ✏️ Edit Existing Tasks
* 🗑️ Delete Tasks
* ✅ Reactive Form Validation
* 🔀 Angular Routing
* 📦 Standalone Components
* 🧹 Clean and Modular Project Structure

---

# 🛠️ Tech Stack

| Technology     | Version                        |
| -------------- | ------------------------------ |
| Angular        | Latest (Standalone Components) |
| TypeScript     | Latest                         |
| HTML5          | Standard                       |
| CSS3           | Standard                       |
| Angular Router | Built-in                       |
| Reactive Forms | Angular Forms Module           |

---

# 📂 Project Structure

```
week5-TaskManager
│
├── src
│   ├── app
│   │   ├── components
│   │   │   ├── home
│   │   │   ├── task-form
│   │   │   └── task-list
│   │   │
│   │   ├── models
│   │   │   └── task.ts
│   │   │
│   │   ├── services
│   │   │   └── task.service.ts
│   │   │
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   └── app.css
│   │
│   ├── assets
│   ├── styles.css
│   └── main.ts
│
├── angular.json
├── package.json
├── tsconfig.json
├── package-lock.json
└── README.md
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd week5-TaskManager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open your browser:

```
http://localhost:4200
```

---

# 📍 Application Routes

| Route            | Description           |
| ---------------- | --------------------- |
| `/`              | Home Page             |
| `/add-task`      | Add a New Task        |
| `/tasks`         | View All Tasks        |
| `/edit-task/:id` | Edit an Existing Task |

---

# 📝 Task Model

Each task contains the following properties:

| Property    | Type   |
| ----------- | ------ |
| id          | number |
| title       | string |
| description | string |
| status      | string |

---

# 🔄 CRUD Operations

## ➕ Create

* Add a new task using the Reactive Form.
* Validate required fields before submission.

---

## 📖 Read

* Display all tasks in a table.
* Show Task ID, Title, Description, Status, and Actions.

---

## ✏️ Update

* Edit an existing task.
* Automatically populate the form with existing task details.
* Save updated information.

---

## 🗑️ Delete

* Delete any task from the list.
* The task list updates immediately.

---

# ✅ Form Validation

The application validates:

* Title is required.
* Description is required.
* Status selection is required.

Validation messages are displayed for invalid inputs.

---

# 🔀 Routing

Angular Router is configured for navigation between pages.

Navigation includes:

* Home
* Add Task
* Task List
* Edit Task

---

# 🏗️ Architecture

The application follows a modular architecture.

* **Components** handle the user interface.
* **Services** manage task data.
* **Models** define the Task interface.
* **Routing** enables page navigation.

---

# 📸 Application Workflow

1. Open Home Page.
2. Click **Add Task**.
3. Fill the form.
4. Save the task.
5. View the task list.
6. Edit any task.
7. Delete completed tasks.

---

# 🧪 Testing

The following functionalities were tested:

* Home Page Navigation
* Add Task
* View Tasks
* Edit Task
* Delete Task
* Form Validation
* Angular Routing

---

# 📚 Angular Concepts Used

* Standalone Components
* Component-Based Architecture
* Reactive Forms
* Form Validation
* Angular Router
* Dependency Injection
* TypeScript Interfaces
* Services
* Event Binding
* Property Binding
* Structural Directives (`*ngFor`, `*ngIf`)

---

# 📖 Learning Outcomes

Through this project, the following Angular concepts were learned:

* Creating Angular applications.
* Building reusable standalone components.
* Implementing Reactive Forms.
* Creating CRUD applications.
* Using Angular Services.
* Managing application routing.
* Applying validation techniques.
* Organizing projects using clean architecture.

---

# 📌 Assignment Requirements Covered

✅ Develop Task Manager Frontend

✅ Angular Reactive Forms

✅ CRUD UI Operations

✅ Validation

✅ Routing

✅ Clean Coding Standards

✅ Proper Documentation

---

# 🙏 Acknowledgements

This project was developed as part of the **Week 5 Angular Basics** learning assignment to gain practical experience with Angular fundamentals, Reactive Forms, CRUD operations, routing, and component-based development.
