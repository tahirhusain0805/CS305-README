package com.example.backend.controller;

import com.example.backend.DTO.*;
import com.example.backend.service.NoteService;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/notes")
public class NoteController {
    private final NoteService noteService;

    public NoteController(NoteService noteService){
        this.noteService = noteService;
    }

    //GET /notes (should be all)
    @GetMapping
    public ResponseEntity<List<NoteResponseDTO>> getAllNotes(){
        return ResponseEntity.ok(noteService.getAllNotes());
    }

    //Get /notes/id (single note)
    @GetMapping("/{id}")
    public ResponseEntity<NoteResponseDTO> getNoteById(@PathVariable Long id){
        return ResponseEntity.ok(noteService.getNote(id));
    }

    //Post /notes (create a note)
    @PostMapping
    public ResponseEntity<NoteResponseDTO> createNote(@Valid @RequestBody NotePostRequestDTO postRequest){
        NoteResponseDTO created = noteService.createNote(postRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    //Put /notes/id (update a note)
    @PutMapping("/{id}")
    public ResponseEntity<NoteResponseDTO> updateNote(@PathVariable Long id, @Valid @RequestBody NotePutRequestDTO putRequest){
        return ResponseEntity.ok(noteService.updateNote(id, putRequest));
    }

    //Delete /notes (deletes a note)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id){
        noteService.deleteNote(id);

        return ResponseEntity.noContent().build();
    }
}
