package com.empresa.backend.Domain.Dtos.BaseDto.List;

import java.time.LocalDateTime;

public class BaseRequestListDto {

    private int draw;

    private int start;

    private int length;

    private String sortBy;

    private String sortDirection;

    private LocalDateTime dateCreatedStart;

    private LocalDateTime dateCreatedEnd;


    // ---- Getters e Setters ----
    public int getDraw() {
        return draw;
    }

    public void setDraw(int draw) {
        this.draw = draw;
    }
    
     public int getStart() {
        return start;
    }

    public void setStart(int start) {
        this.start = start;
    }
    
       public int getLength() {
        return length;
    }
    
      public void setLength(int length) {
        this.length = length;
    }

    public String getSortBy() {
        return sortBy;
    }

    public void setSortBy(String sortBy) {
        this.sortBy = sortBy;
    }

    public String getSortDirection() {
        return sortDirection;
    }

    public void setSortDirection(String sortDirection) {
        this.sortDirection = sortDirection;
    }

     public LocalDateTime getDateCreatedStart() {
        return dateCreatedStart;
    }

    public void setDateCreatedStart(LocalDateTime dateCreatedStart) {
        this.dateCreatedStart = dateCreatedStart;
    }

    public LocalDateTime getDateCreatedEnd() {
        return dateCreatedEnd;
    }

    public void setDateCreatedEnd(LocalDateTime dateCreatedEnd) {
        this.dateCreatedEnd = dateCreatedEnd;
    }

}
