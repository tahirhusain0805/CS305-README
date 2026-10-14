# NotesWorthy
A lightweight notes app designed for those seeking fast creation and quick updates of their important thoughts.

It seems that everyday, text editors appear to get bulkier and more complicated to use. **NotesWorthy** attempts to solve this by stripping back all of the clutter and unnecessary features and focusing on the notes themselves. It features a simple, easy to navigate UI where there's no need for the user to sit and learn what each button does. Alongside a simple user experience, the application also features all CRUD (create, read, update, and delete) functionality as well. Plus, with debounced saving, your notes will save and persist in a database as soon as you stop typing . The application is built using a React frontend, a Spring Boot backend, and a PostgreSQL database. In order to use, the user should have a PostgreSQL database set up in the format mentioned later in this document. 



## API Reference
All requests use the base URL: "http://localhost:8080"

### GET methods
1. Retrieve All Notes
   * **URL:** "/notes"
   * Retrieves all stored notes currently in the database.
   * Returns JSON of all notes as:
     ```json
     [
      {
        "id": 20,
        "name": "Test1",
        "textBody": "This has some text",
        "createdAt": "2026-10-11"
      },
      {
        "id": 21,
        "name": "Test2",
        "textBody": "This has more text!",
        "createdAt": "2026-10-11"
      }
     ]
     ```
2. Retrieve a Single Note
   * **URL:** "/notes/:id"
   * Retrieves a single note using its ID.
   * Returns JSON of selected note as:
     ```json
     {
      "id": 20,
      "name": "Test1",
      "textBody": "This has some text",
      "createdAt": "2026-10-11"
     }
     ```

### POST Method
1. Create a New Note
   * **URL:** "/notes"
   * Creates a new note given a name for the note. Accepts JSON format as:
     ```json
     {
      "name": "Test3"
     }
     ```
   * Returns JSON of new note as:
     ```json
     {
      "id": 22,
      "name": "Test3",
      "textBody": null,
      "createdAt": "2026-10-11"
      }
     ```
### PUT Method
  1. Update an Existing Note
     * **URL:** "/notes/:id"
     * Given a note's ID, it updates the name and/or text body of the note. Accepts JSON format as:
       ```json
       {
        "name": "TestUpdate",
        "textBody": "Here's our updated text"
       }
       ```
     * Returns updated note JSON as:
       ```json
       {
        "id": 20,
        "name": "TestUpdate",
        "textBody": "Here's our updated text",
        "createdAt": "2026-10-11"
       }
       ```
### DELETE Method
1. Delete an Existing Note
   * **URL:** "/notes/:id"
   * Given a note's ID, delete it from the database. No JSON is required, simply supply the ID to the URL.
   * Does not return JSON, but should return a 204 response code.


## Installation
Follow these steps to set up the application locally on your machine

### Prerequisites
Ensure you have the following downloaded:
* Java 21+
* Node.js 22.x+
* npm 10.x+
* PostgreSQL 18+
* Maven 3.9+

### Step-by-Step Instructions
1. Clone the repository and navigate to the project by doing:
   ```bash
   git clone https://github.com/tahirhusain0805/CS305-README.git
   cd CS305-README
   ```
2. Configure the backend through the following steps:
   ```bash
   cd backend/src/resources
   ```
   And open the applications.properties file. You should see:
   ```
    spring.application.name=backend
    spring.datasource.url=${DB_URL}
    spring.datasource.username=${DB_USERNAME}
    spring.datasource.password=${DB_PASSWORD}
    spring.jpa.hibernate.ddl-auto=update
    spring.jpa.show-sql=true
    spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
   ```
   Change the URL, username, and password variables to match the credentials of the database you're using through export statements in the terminal. For example:
   ```bash
   #Mac/Linux
   export DB_URL="yourdatabaseurl.com"
   #Windows Powershell
   $env:DB_URL="yourdatabaseurl.com"
   #Windows CMD
   set DB_URL="yourdatabaseurl.com"
   ```
   **Note:** These commands will only last during your current terminal session. To avoid repetition, you can add them to your local environment or directly configure them in your IDE's Run Configuration.
3. Create a new terminal, navigate to the project root, and set up the frontend by navigating to:
   ```bash
   cd CS305-README/frontend
   ```
   And running:
   ```bash
   npm install
   ```
## Usage
To start up the backend, ensure you're currently in the project root and navigate by running:
```bash
cd CS305-README/backend
```
Then run:
```bash
mvn spring-boot:run
```
Next, to run the front end, navigate to the project root and then:
```bash
cd CS305-README/frontend
```
Followed by:
```bash
npm run dev
```
The frontend should run on "http://localhost:5173" unless configured differently. Navigate to this site to view the application and get started!









     
   
   


