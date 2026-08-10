package com.example.backend.DTO;

public class NotePostRequestDTO {
    private String name;
    private String textBody;

    public NotePostRequestDTO(){
        
    }

    public String getName(){
        return this.name;
    }

    public String getTextBody(){
        return this.textBody;
    }

    public void setName(String name){
        this.name = name;
    }

    public void setTextBody(String body){
        this.textBody = body;
    }
}

