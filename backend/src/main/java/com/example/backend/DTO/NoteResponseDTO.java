package com.example.backend.DTO;

import java.time.LocalDate;

public class NoteResponseDTO {
    private Long id;
    private String name;
    private String textBody;
    private LocalDate createdAt;

    public NoteResponseDTO(Long id, String name, String textBody, LocalDate createdAt){
        this.id = id;
        this.name = name;
        this.textBody = textBody;
        this.createdAt = createdAt;
    }

    public Long getId(){
        return this.id;
    }

    public String getName(){
        return this.name;
    }

    public String getTextBody(){
        return this.textBody;
    }

    public LocalDate getCreatedAt(){
        return this.createdAt;
    }
}
