package com.empresa.backend.Domain.Base;

import com.empresa.backend.Domain.Enum.Situation;
import java.time.LocalDateTime;
import jakarta.persistence.Column;

public class Base {

    @Column(name = "date_create")
    private LocalDateTime dateCreated;

    @Column(name = "date_edited")
    private LocalDateTime dateEdited;

    private Situation situation;

    @Column(name = "user_id_created")
    private Long userIdCreated;

    @Column(name = "user_id_edited")
    private Long userIdEdited;

    @Column(name = "user_id_deleted")
    private Long userIdDeleted;

    /////////// Getters e Setters ///////////

    public LocalDateTime getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(LocalDateTime dateCreated) {
        this.dateCreated = dateCreated;
    }

    public LocalDateTime getDateEdited() {
        return dateEdited;
    }

    public void setDateEdited(LocalDateTime dateEdited) {
        this.dateEdited = dateEdited;
    }

    public Situation getSituation() {
        return situation;
    }

    public void setSituation(Situation situation) {
        this.situation = situation;
    }

    public Long getUserIdCreated() {
        return userIdCreated;
    }

    public void setUserIdCreated(Long userIdCreated) {
        this.userIdCreated = userIdCreated;
    }

    public Long getUserIdEdited() {
        return userIdEdited;
    }

    public void setUserIdEdited(Long userIdEdited) {
        this.userIdEdited = userIdEdited;
    }

    public Long getUserIdDeleted() {
        return userIdDeleted;
    }

    public void setUserIdDeleted(Long userIdDeleted) {
        this.userIdDeleted = userIdDeleted;
    }
}