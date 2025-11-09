package com.empresa.backend.Domain.Dtos.MerchandiseDto;

import com.empresa.backend.Domain.Merchandise;
import com.empresa.backend.Domain.Truck;

public class MerchandiseRequestCreateDto {
    private String name;
    private String type;
    private Double weight;
    private Double price;
    private Long truckId;

    // Getters e Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Double getWeight() {
        return weight;
    }

    public void setWeight(Double weight) {
        this.weight = weight;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Long getTruckId() {
        return truckId;
    }

    public void setTruckId(Long truckId) {
        this.truckId = truckId;
    }

    // Método para converter DTO em Entidade
    public Merchandise toEntity() {
        Merchandise merchandise = new Merchandise();
        merchandise.setName(this.name);
        merchandise.setType(this.type);
        merchandise.setWeight(this.weight);
        merchandise.setPrice(this.price);
        
        if (this.truckId != null) {
            Truck truck = new Truck();
            truck.setId(this.truckId);
            merchandise.setTruck(truck);
        }
        
        return merchandise;
    }
}
