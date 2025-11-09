package com.empresa.backend.Domain.Dtos.TripDto;

import com.empresa.backend.Domain.Trip;
import com.empresa.backend.Domain.Truck;
import java.time.LocalDateTime;

public class TripRequestUpdateDto {
    private Long id;
    private String origin;
    private String destiny;
    private LocalDateTime dateGo;
    private LocalDateTime dateArrival;
    private Double initialKm;
    private Double endKm;
    private Double fuelUsedLiters;
    private Long truckId;

    // Getters e Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getDestiny() {
        return destiny;
    }

    public void setDestiny(String destiny) {
        this.destiny = destiny;
    }

    public LocalDateTime getDateGo() {
        return dateGo;
    }

    public void setDateGo(LocalDateTime dateGo) {
        this.dateGo = dateGo;
    }

    public LocalDateTime getDateArrival() {
        return dateArrival;
    }

    public void setDateArrival(LocalDateTime dateArrival) {
        this.dateArrival = dateArrival;
    }

    public Double getInitialKm() {
        return initialKm;
    }

    public void setInitialKm(Double initialKm) {
        this.initialKm = initialKm;
    }

    public Double getEndKm() {
        return endKm;
    }

    public void setEndKm(Double endKm) {
        this.endKm = endKm;
    }

    public Double getFuelUsedLiters() {
        return fuelUsedLiters;
    }

    public void setFuelUsedLiters(Double fuelUsedLiters) {
        this.fuelUsedLiters = fuelUsedLiters;
    }

    public Long getTruckId() {
        return truckId;
    }

    public void setTruckId(Long truckId) {
        this.truckId = truckId;
    }

    // Método para converter DTO em Entidade
    public Trip toEntity() {
        Trip trip = new Trip();
        trip.setId(this.id);
        trip.setOrigin(this.origin);
        trip.setDestiny(this.destiny);
        trip.setDateGo(this.dateGo);
        trip.setDateArrival(this.dateArrival);
        trip.setInitialKm(this.initialKm);
        trip.setEndKm(this.endKm);
        trip.setFuelUsedLiters(this.fuelUsedLiters);
        
        if (this.truckId != null) {
            Truck truck = new Truck();
            truck.setId(this.truckId);
            trip.setTruck(truck);
        }
        
        return trip;
    }

    // Método para atualizar uma entidade existente
    public void updateEntity(Trip trip) {
        if (this.origin != null) trip.setOrigin(this.origin);
        if (this.destiny != null) trip.setDestiny(this.destiny);
        if (this.dateGo != null) trip.setDateGo(this.dateGo);
        if (this.dateArrival != null) trip.setDateArrival(this.dateArrival);
        if (this.initialKm != null) trip.setInitialKm(this.initialKm);
        if (this.endKm != null) trip.setEndKm(this.endKm);
        if (this.fuelUsedLiters != null) trip.setFuelUsedLiters(this.fuelUsedLiters);
        
        if (this.truckId != null) {
            Truck truck = new Truck();
            truck.setId(this.truckId);
            trip.setTruck(truck);
        }
    }
}
