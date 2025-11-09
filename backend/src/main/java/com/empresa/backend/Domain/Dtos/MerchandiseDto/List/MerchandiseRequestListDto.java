package com.empresa.backend.Domain.Dtos.MerchandiseDto.List;

import com.empresa.backend.Domain.Dtos.BaseDto.List.BaseRequestListDto;

public class MerchandiseRequestListDto extends BaseRequestListDto{
    private String name;
    private String type;
   
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
