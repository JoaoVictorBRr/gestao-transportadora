package com.empresa.backend.Domain.Dtos.TripDto.List;

import com.empresa.backend.Domain.Dtos.BaseDto.List.BaseRequestListDto;

public class TripRequestListDto extends BaseRequestListDto{
    private String origin;
    private String destiny;

    // Getters e Setters
    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestiny() { return destiny; }
    public void setDestiny(String destiny) { this.destiny = destiny; }
}
