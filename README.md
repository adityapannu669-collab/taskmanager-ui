# Task Manager Frontend

## Overview

Task Manager Frontend is a React-based user interface developed to interact with the Task Manager Backend APIs.

The application allows users to register, log in, manage tasks, and securely access protected resources using JWT authentication.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Token Storage
* Logout Functionality

### Task Management

* View Tasks
* Create Tasks
* Update Tasks
* Delete Tasks

### Dashboard

* Protected Dashboard
* Displays Tasks Retrieved from Backend APIs
* Real-time Task Updates

---

## Tech Stack

* React.js
* Vite
* Axios
* React Router DOM
* JavaScript
* HTML
* CSS

---

## Project Structure

src

* pages

  * Login.jsx
  * Register.jsx
  * Dashboard.jsx

* services

  * api.js

* components

---

## Pages

### Login Page

* User Authentication
* JWT Token Storage

### Register Page

* New User Registration

### Dashboard

* View Tasks
* Create Tasks
* Update Tasks
* Delete Tasks
* Logout

---

## Backend Connection

The frontend communicates with the Spring Boot backend through Axios.

Backend Base URL:

http://localhost:8080/api/v1

---

## Running the Application

### Clone Repository

git clone https://github.com/adityapannu669-collab/taskmanager-ui.git

### Navigate to Project

cd taskmanager-ui

### Install Dependencies

npm install

### Start Application

npm run dev

Application will start on:

http://localhost:5173

---

## Required Backend

Make sure the backend server is running before starting the frontend.

Backend Repository:

https://github.com/adityapannu669-collab/taskmanager-backend

---

## Functionalities Demonstrated

* JWT Authentication
* Secure API Communication
* CRUD Operations
* Protected Dashboard Access
* Frontend and Backend Integration

---

## Author

Aditya Pannu

B.Tech CSE Student
