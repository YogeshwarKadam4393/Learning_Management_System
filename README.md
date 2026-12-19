# 🎓 Learning Management System (LMS)

### A Full Stack Web Application for Managing Students, Courses and Enrollments

A Full Stack Learning Management System developed using Java, Spring Boot, Spring Data JPA, Hibernate, and MySQL. The application provides RESTful APIs and an interactive frontend to manage students, courses, and course enrollments efficiently.

---

## 📌 Project Overview

The Learning Management System (LMS) is designed to simplify educational management by providing a centralized platform for handling students, courses, and enrollments.

The application allows users to register students, manage courses, browse available courses, and enroll students in their preferred courses through an interactive frontend and backend REST APIs.

The project follows a layered architecture to maintain clean, modular, and maintainable code.

---

## ✨ Features

### 👨‍🎓 Student Management
- Register new students.
- View all registered students.
- Retrieve student details by ID.
- Update student information.
- Delete student records.
- Manage student information through frontend and REST APIs.

### 📚 Course Management
- Create new courses.
- View all available courses.
- Retrieve course details by ID.
- Update course information.
- Delete courses.
- Manage course information through frontend and REST APIs.

### 📝 Enrollment Management
- Enroll students in available courses.
- Retrieve enrollment details.
- View student course enrollments.
- Prevent duplicate enrollments.
- Manage student-course relationships.

### 🌐 Frontend Integration
- Interactive user interface.
- Student registration through UI.
- Course creation and management through UI.
- Display available courses.
- Student enrollment functionality.
- Integration with backend REST APIs.

### ⚙️ Backend Functionality
- RESTful web services.
- Layered architecture.
- DTO-based request and response handling.
- Database integration using Spring Data JPA.
- Hibernate ORM.
- Input validation.
- Centralized exception handling.
- Duplicate record handling.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend Programming |
| Spring Boot | Backend Application Development |
| Spring Data JPA | Database Operations |
| Hibernate | Object Relational Mapping |
| MySQL 8 | Relational Database |
| Maven | Build and Dependency Management |
| REST API | Backend Communication |
| HTML | Frontend Structure |
| CSS | Frontend Styling |
| JavaScript | Frontend Functionality |
| Git | Version Control |
| GitHub | Source Code Management |
| Postman | API Testing |

---

## 🏗️ Project Structure

```text
Learning_Management_System/
│
├── backend/
│   │
│   ├── src/
│   │   ├── main/
│   │   │   │
│   │   │   ├── java/
│   │   │   │   └── com/nebula/lms/
│   │   │   │       │
│   │   │   │       ├── controller/
│   │   │   │       ├── service/
│   │   │   │       ├── repository/
│   │   │   │       ├── entity/
│   │   │   │       ├── dto/
│   │   │   │       └── exception/
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
├── frontend/
│   │
│   └── Frontend Application Files
│
├── .gitignore
│
└── README.md
```

---

## 🔄 Application Architecture

The application follows a layered architecture.

```text
             USER
               |
               |
       FRONTEND APPLICATION
               |
               |
          REST APIs
               |
               |
        SPRING BOOT BACKEND
               |
       --------------------
       |         |        |
    STUDENT    COURSE  ENROLLMENT
   CONTROLLER CONTROLLER CONTROLLER
       |         |        |
       --------------------
               |
          SERVICE LAYER
               |
       REPOSITORY LAYER
               |
        SPRING DATA JPA
               |
           HIBERNATE
               |
           MYSQL DB
```

### Backend Layers

**1. Controller Layer**
- Handles incoming HTTP requests.
- Exposes REST API endpoints.
- Returns appropriate HTTP responses.

**2. Service Layer**
- Contains business logic.
- Processes application requests.
- Communicates with repository classes.

**3. Repository Layer**
- Handles database operations.
- Uses Spring Data JPA.
- Performs CRUD operations.

**4. Entity Layer**
- Defines database entities.
- Maps Java objects to database tables.

**5. DTO Layer**
- Handles request and response objects.
- Separates API data from database entities.

**6. Exception Layer**
- Handles application exceptions.
- Provides centralized exception handling.
- Returns meaningful error responses.

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools before running the application:

- Java JDK
- MySQL 8
- Apache Maven
- Git
- Swagger Documentation
- Spring Tool Suite And VS Code
- Web Browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/YogeshwarKadam4393/Learning_Management_System.git
```

### Step 2: Navigate to Project Directory

```bash
cd Learning_Management_System
```

### Step 3: Create MySQL Database

Open MySQL and execute:

```sql
CREATE DATABASE lms_db;
```

### Step 4: Configure Database Credentials

Open:

`backend/src/main/resources/application.properties`

Configure the following properties:

```properties
server.port=8080

spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
```

Set the following environment variables on your local machine:

| Environment Variable | Description |
|---|---|
| DB_URL | MySQL database connection URL |
| DB_USERNAME | Your local MySQL username |
| DB_PASSWORD | Your local MySQL password |

**Security Note:** Database credentials and sensitive configuration values must never be committed to a public GitHub repository.

### Step 5: Run Backend Application

Navigate to backend:

```bash
cd backend
```

Build the application:

```bash
mvn clean install
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend Server:

```text
http://localhost:8080
```

### Step 6: Run Frontend Application

Navigate to the frontend directory:

```bash
cd frontend
```

Run the frontend application according to its configured development environment.

Open the application in your web browser.

---

## 🔗 Application Modules

| Module | Functionalities |
|---|---|
| Student | Student Registration and Management |
| Course | Course Creation and Management |
| Enrollment | Student Course Enrollment |

---

## 🧪 API Testing

Backend REST APIs can be tested using Postman.

Testing includes:

- GET – Retrieve student, course and enrollment details.
- POST – Register students, create courses and enroll students.
- PUT – Update existing records.
- DELETE – Delete existing records.

---

## 🔐 Security and Best Practices

- Database credentials are maintained outside the public source code.
- Sensitive configuration values are managed using environment variables.
- DTOs are used for request and response handling.
- Centralized exception handling is implemented.
- Business logic is separated from controller classes.
- Git is used for version control and project management.

---

## 🎯 Learning Objectives

This project demonstrates practical implementation of:

- Java and Object-Oriented Programming.
- Spring Boot application development.
- RESTful API development.
- Spring Data JPA and Hibernate.
- MySQL database integration.
- Entity relationships.
- DTO-based architecture.
- Exception handling and validation.
- Frontend and backend integration.
- Git and GitHub workflows.

---

## 🚀 Future Enhancements

- User authentication and authorization.
- Role-based access control.
- Admin dashboard.
- Course search and filtering.
- Student progress tracking.
- Course completion certificates.
- Pagination and sorting.
- Deployment using cloud platforms.

---

## 👨‍💻 Developer

### Yogeshwar Kadam

**Java Full Stack Developer**

Technical Skills:
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- MySQL
- JavaScript
- HTML & CSS

**GitHub:** YogeshwarKadam4393

**LinkedIn:** Yogeshwar Kadam

---

## ⭐ Support

If you find this project useful, don't forget to give it a ⭐ on GitHub!

Contributions, suggestions, and feedback are always welcome.
