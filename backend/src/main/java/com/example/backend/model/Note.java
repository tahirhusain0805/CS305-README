package com.example.backend.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Note {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private LocalDate date_made;

    private String text;

    public Long getId(){
        return id;
    }
    
    public String getName(){
        return name;
    }

    public LocalDate getDate(){
        return date_made;
    }

    public String getText(){
        return text;
    }

    public void setName(String name){
        this.name = name;
    }

    public void setDate(LocalDate date){
        this.date_made = date;
    }

    public void setText(String text){
        this.text = text;
    }


}