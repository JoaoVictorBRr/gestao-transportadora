package com.empresa.backend.Domain.Dtos.TruckDto.List;

import com.empresa.backend.Domain.Dtos.BaseDto.List.BaseRequestListDto;

public class TruckRequestListDto extends BaseRequestListDto{
    private String plate;
    private String model;

    // Getters e Setters
    public String getPlate() { return plate; }
    public void setPlate(String plate) { this.plate = plate; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
}
