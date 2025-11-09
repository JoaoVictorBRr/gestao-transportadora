package com.empresa.backend.Domain.Dtos.TripDto;

import com.empresa.backend.Domain.Trip;
import com.empresa.backend.Domain.Truck;
import java.time.LocalDateTime;

public class TripRequestCreateDto {
    private String origin;
    private String destiny;
    private LocalDateTime dateGo;
    private LocalDateTime dateArrival;
    private Double initialKm;
    private Double endKm;
    private Double fuelUsedLiters;
    private Long truckId;

    // Getters e Setters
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
}
