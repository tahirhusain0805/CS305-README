package com.example.backend.service;

import com.example.backend.DTO.NotePostRequestDTO;
import com.example.backend.DTO.NotePutRequestDTO;
import com.example.backend.DTO.NoteResponseDTO;
import com.example.backend.model.Note;
import com.example.backend.repository.NoteRepo;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class NoteService {
    private final NoteRepo noteRepo;

    public NoteService(NoteRepo noteRepo){
        this.noteRepo = noteRepo;
    }

    private NoteResponseDTO toResponse(Note note){
        return new NoteResponseDTO(note.getId(), note.getName(), note.getText(), note.getDate());
    }

    public List<NoteResponseDTO> getAllNotes(){
        return noteRepo.findAll().stream().map(note -> toResponse(note)).toList();
    }

    public NoteResponseDTO getNote(Long id){
        Note found = noteRepo.findById(id).orElseThrow();

        return toResponse(found);
    }

    public NoteResponseDTO createNote(NotePostRequestDTO newNote){
        Note note = new Note();

        note.setName(newNote.getName());
        note.setText(newNote.getTextBody());
        note.setDate(LocalDate.now());

       Note saved = noteRepo.save(note);

       return toResponse(saved);
    }

    public void deleteNote(Long id){
        noteRepo.deleteById(id);
    }

    public NoteResponseDTO updateNote(Long id, NotePutRequestDTO newNote){
        Note existingNote = noteRepo.findById(id).orElseThrow();

        existingNote.setText(newNote.getTextBody());
        existingNote.setName(newNote.getName());

        Note saved = noteRepo.save(existingNote);

        return toResponse(saved);
    }
}
