package com.empresa.backend.Domain;


import com.empresa.backend.Domain.Base.Base;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.*; 
import java.util.List;

@Entity(name = "Truck")
@Table(name = "truck")
public class Truck extends Base {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "plate")
    private String plate;

    @Column(name = "model")
    private String model;

    @Column(name = "load_capacity")
    private Double loadCapacity;

    @OneToMany(mappedBy = "truck", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Trip> trips;

    @OneToMany(mappedBy = "truck", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Merchandise> merchandises;

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlate() { return plate; }
    public void setPlate(String plate) { this.plate = plate; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public Double getLoadCapacity() { return loadCapacity; }
    public void setLoadCapacity(Double loadCapacity) { this.loadCapacity = loadCapacity; }

    public List<Trip> getTrips() { return trips; }
    public void setTrips(List<Trip> trips) { this.trips = trips; }

    public List<Merchandise> getMerchandises() { return merchandises; }
    public void setMerchandises(List<Merchandise> merchandises) { this.merchandises = merchandises; }
}