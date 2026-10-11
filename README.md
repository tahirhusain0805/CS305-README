# NotesWorthy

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






     
   
   


