# Notes App
A simple notes app that lets you create, edit, and save your notes.
## Features
- Full CRUD functionality for notes
- Autosaving
- Persistent note storage with PostgreSQL
- Simple and easy-to-use interface
## Technologies
- React
- Spring Boot
- PostgreSQL
## Prerequisites
Before running the application make sure you have the following installed:
- Java 21
- Maven 3.9+
- Node.js 22+
- npm 10+
- PostgreSQL
## Environment Variables
Before running the backend, ensure that you configure the following environment variables:
```text
DB_URL=your_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
```
These variables can be found in backend/src/main/resources/application.properties file

## How to Run
### Backend
1. Navigate to the backend folder:
```bash
cd backend
```
2. Start the Spring Boot application:
```bash
 mvn spring-boot:run
```
### Frontend
1. Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
```
2. Install the dependencies:
```bash
npm install
```
3. Start the React development server:
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`.


  

