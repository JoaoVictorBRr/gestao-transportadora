package com.empresa.backend.Domain.Dtos.TruckDto;

import com.empresa.backend.Domain.Truck;

public class TruckRequestUpdateDto {
    private Long id;
    private String plate;
    private String model;
    private Double loadCapacity;

    // Getters e Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPlate() {
        return plate;
    }

    public void setPlate(String plate) {
        this.plate = plate;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Double getLoadCapacity() {
        return loadCapacity;
    }

    public void setLoadCapacity(Double loadCapacity) {
        this.loadCapacity = loadCapacity;
    }

    // Método para converter DTO em Entidade
    public Truck toEntity() {
        Truck truck = new Truck();
        truck.setId(this.id);
        truck.setPlate(this.plate);
        truck.setModel(this.model);
        truck.setLoadCapacity(this.loadCapacity);
        return truck;
    }

    // Método para atualizar uma entidade existente
    public void updateEntity(Truck truck) {
        if (this.plate != null) truck.setPlate(this.plate);
        if (this.model != null) truck.setModel(this.model);
        if (this.loadCapacity != null) truck.setLoadCapacity(this.loadCapacity);
    }
}
