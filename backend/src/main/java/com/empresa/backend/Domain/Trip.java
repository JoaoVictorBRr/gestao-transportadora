package com.empresa.backend.Domain;


//Viagem
import com.empresa.backend.Domain.Base.Base;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.*;  

@Entity(name = "Trip")
@Table(name = "trip")
public class Trip extends Base {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "origin")
    private String origin;

    @Column(name = "destiny")
    private String destiny;

    @Column(name = "date_go")
    private LocalDateTime dateGo;

    @Column(name = "date_arrival")
    private LocalDateTime dateArrival;

    @Column(name = "initial_km")
    private Double initialKm;

    @Column(name = "end_km")
    private Double endKm;

    @Column(name = "fuel_used_liters")
    private Double fuelUsedLiters;

    @ManyToOne
    @JoinColumn(name = "truck_id")
    private Truck truck;

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestiny() { return destiny; }
    public void setDestiny(String destiny) { this.destiny = destiny; }

    public LocalDateTime getDateGo() { return dateGo; }
    public void setDateGo(LocalDateTime dateGo) { this.dateGo = dateGo; }

    public LocalDateTime getDateArrival() { return dateArrival; }
    public void setDateArrival(LocalDateTime dateArrival) { this.dateArrival = dateArrival; }

    public Double getInitialKm() { return initialKm; }
    public void setInitialKm(Double initialKm) { this.initialKm = initialKm; }

    public Double getEndKm() { return endKm; }
    public void setEndKm(Double endKm) { this.endKm = endKm; }

    public Double getFuelUsedLiters() { return fuelUsedLiters; }
    public void setFuelUsedLiters(Double fuelUsedLiters) { this.fuelUsedLiters = fuelUsedLiters; }

    public Truck getTruck() { return truck; }
    public void setTruck(Truck truck) { this.truck = truck; }
}