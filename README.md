# NotesWorthy
A lightweight notes app designed for those seeking fast creation and quick updates of their important thoughts.

It seems that everyday, text editors appear to get bulkier and more complicated to use. **NotesWorthy** attempts to solve this by stripping back all of the clutter and unnecessary features and focusing on the notes themselves. It features a simple, easy to navigate UI where there's no need for the user to sit and learn what each button does. Alongside a simple user experience, the application also features all CRUD (create, read, update, and delete) functionality as well. Plus, with debounced saving, your notes will save and persist in a database as soon as you stop typing . The application is built using a React frontend, a Spring Boot backend, and a PostgreSQL database. In order to use, the user should have a PostgreSQL database set up in the format mentioned later in this document. 


## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Maintainers](#maintainers)
- [Credits](#credits)


## Installation
Follow these steps to set up the application locally on your machine

### Dependencies
Ensure you have the following downloaded:
* Java 21+. Download instructions can be found [here](https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html). To check your version, open your terminal and type `java -version`
  
* Node.js 22.x+. Download instructions can be found [here](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm#using-a-node-installer-to-install-nodejs-and-npm). To check your version, open your terminal and type `node -v`
  
* npm 10.x+. If you don't have npm, it should come bundled with the download of Node.js, so you can use the instructions above. To check your version, open your terminal and type `npm -v`
  
* Maven 3.9+. Download instructions can be found [here](https://maven.apache.org/install.html). To check your version, open your terminal and type `mvn -version`
  
* PostgreSQL 18+. You can find and download the correct version [here](https://www.postgresql.org/download/). To check your version, open your terminal and type `psql --version`. **IMPORTANT:** The application uses PostgreSQL to store notes, so before moving on to the next steps, create a PostgreSQL database and ensure you have the URL, username, and password associated with it. The schema is handled by Hibernate which uses the backend entity class, so you do not need to create some specific database or table. The backend will attempt to create or update the necessary tables automatically when it starts given your database credentials, so you just need those to continue. To create a database the steps are:
  * Open your terminal and login as the default ```postgres``` user:
    ```psql -U postgres```
  * Enter your password when prompted. Note that characters won't be shown as you type.
  * Once you see the ```postgres=#``` prompt run:
    ```CREATE DATABASE your_database_name```
  * To verify, you can type ```\l``` to list the databases and ensure it's there. Then, you can type ```\q``` to exit.
    
The username and password you used above will be what you need to set in the steps below. The URL you will need should follow the format: ```jdbc:postgresql://localhost:5432/your_database_name```



### Step-by-Step Instructions
1. Clone the repository by typing in your terminal:
   ```bash
   git clone https://github.com/tahirhusain0805/CS305-README.git
   ```
2. Move the file to your desktop by using the following commands depending on your system:
   ```bash
   #Linux, Mac, and Windows Powershell
   mv CS305-README ~/Desktop/
   #Windows Command Prompt
   move CS305-README %USERPROFILE%\Desktop\
   ```
   You should now see a file titled "CS305-README" on your desktop somewhere.
   
3. Open the CS305-README file in your chosen IDE. If you don't have one, I would recommend [VSCode](https://code.visualstudio.com/download?_exp_download=d53503e735)

4. In your IDE navigate to the file path:
   ```bash
   backend/src/main/resources
   ```
   Then, open the application.properties file. You should see:
   ```
    spring.application.name=backend
    spring.datasource.url=${DB_URL}
    spring.datasource.username=${DB_USERNAME}
    spring.datasource.password=${DB_PASSWORD}
    spring.jpa.hibernate.ddl-auto=update
    spring.jpa.show-sql=true
    spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
   ```
   Change the ***URL, username, and password*** variables to match the credentials of the database you're using by typing export statements in the terminal. For example for the URL:
   ```bash
   #Mac/Linux
   export DB_URL="yourdatabaseurl.com"
   #Windows Powershell
   $env:DB_URL="yourdatabaseurl.com"
   #Windows CMD
   set DB_URL="yourdatabaseurl.com"
   ```
   Follow the same structure for DB_USERNAME and DB_PASSWORD
   **Note:** These commands will only last during your current terminal session. To avoid repetition, you can add them to your IDE's Run Configuration. A video explaining how this can be done in VSCode can be found [here](https://www.youtube.com/watch?v=EsOnHoZgiYo). In your file you can paste this, making sure to change the URL, username, and password sections accordingly:
   ```json
   {
    "version": "0.2.0",
    "configurations": [
      {
        "type": "java",
        "name": "Run Backend",
        "request": "launch",
        "mainClass": "com.example.backend.BackendApplication",
        "env": {
          "DB_URL": "yourdatabaseurl.com",
          "DB_USERNAME": "your_username",
          "DB_PASSWORD": "your_password"
        },
        "vmArgs": "",
        "args": []
      }
    ]
    }
   ```
5. Create a new terminal, and set up the frontend by navigating to:
   ```bash
   cd frontend
   ```
   And running:
   ```bash
   npm install
   ```

### Verify Installation
Before moving to the Usage section, verify the installation was successful by doing the following:
1. **Verify Dependencies:** Open a terminal and run the version checking methods from the dependencies section and ensure they're installed and the right version.
2. **Verify Database Setup:** Login to PostgreSQL and ensure you have created a database for your notes. Make sure that you have the correct URL, username, and password set in your environment variables.
3. **Project Setup:** Make sure you have set the environment variables and that in your frontend you ran ```npm install```
If you've done everything above and verified properly, the application should be ready to run! Continue to the Usage section to get started.

## Usage
To start up the backend, ensure you're currently in the project root and, if you exported the environment variables, that you're using the same terminal you used to export the variable values. Run:
```bash
cd backend
```
Then run:
```bash
mvn spring-boot:run
```
Next, to run the front end, create a new terminal and type:
```bash
cd frontend
```
Followed by:
```bash
npm run dev
```
The frontend will be running on whatever link is returned in the terminal unless configured differently (usually "http://localhost:5173"). Navigate to this site to view the application and get started!

### Creating a Note
1. Navigate to the home page.
2. Click on the 'Create new note' button in the top right corner.
3. Enter the title and press 'Create'\

### Viewing/Editing a Note/Title
1. Navigate to the home page.
2. Click on the desired note cards to view and click on the text box to edit it.
3. To edit a title, simply click on the title and retype the desired title.
4. Automatically saves after you finish typing.

### Deleting a Note
1. Navigate to the home page.
2. Click the delete button in the top right corner of the note card.

All of your data and notes will persist even after closing the application thanks to your database.

### Potential Issues
* The frontend and backend are not connected: Open the project in your IDE and navigate to ```backend/src/main/java/controller``` and open the ```NoteController.java``` file. near the top you should see the line ```@CrossOrigin(origins = "http://localhost:5173")```. Make sure that the link assigned to origins is the link for your frontend which should be returned whenever you run ```npm run dev```.
* My notes are not being stored properly: With debounced saving, saving starts as soon as you stop typing. It may take a little time to save properly, so if a note is closed too quickly, it may not be saved properly. Ensure you wait until the "Saving..." portion at the top of a note turns to "Saved" before closing a note.

## API Reference
All requests use the base URL: "http://localhost:8080"

```python
 #Maybe you can include one of these methods used here, and not just what they return?
     
   ```


### GET methods
1. Retrieve All Notes
   * Signature: ```public ResponseEntity<List<NoteResponseDTO>> getAllNotes()```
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
     * Returns an empty array if no notes exist
2. Retrieve a Single Note
   * Signature: ```public ResponseEntity<NoteResponseDTO> getNoteById(@PathVariable Long id)```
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
    * Raises ```500 Internal Server Error``` if the desired note ID doesn't exist. 

### POST Method
1. Create a New Note
   * Signature: ```public ResponseEntity<NoteResponseDTO> createNote(@Valid @RequestBody NotePostRequestDTO postRequest)```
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
     * Raises ```400 Bad Request``` if no name is provided.
### PUT Method
  1. Update an Existing Note
     * Signature: ```public ResponseEntity<NoteResponseDTO> updateNote(@PathVariable Long id, @Valid @RequestBody NotePutRequestDTO putRequest)```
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
     * Raises ```405 Method Not Allowed``` if the desired note ID doesn't exist.
### DELETE Method
1. Delete an Existing Note
   * Signature: ```public ResponseEntity<Void> deleteNote(@PathVariable Long id)```
   * **URL:** "/notes/:id"
   * Given a note's ID, delete it from the database. No JSON is required, simply supply the ID to the URL.
   * Does not return JSON, but should return ```204 No Content```.
   * Even if the supplied note ID doesn't exist, the method still returns ```204 No Content```


## Maintainers
Tahir Husain - [My Profile](https://github.com/tahirhusain0805)

## Credits
* Developers: Tahir Husain
* Spring Boot: Used to build the project's backend.
* React: Used to build the project's frontend.
* React Router: Used to help route the pages to each other.
* Node.js and npm: Used to support frontend development.
* Postman: Used to test API functions and interactions between backend and database.
* ChatGPT: Used as a learning resource to help understand Spring Boot and backend development throughout the development process and used to help troubleshoot issues.














     
   
   


