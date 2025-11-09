package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckRequestListDto;
import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckResponseListDto;
import com.empresa.backend.Domain.Truck;

public interface ITruckService extends IBaseService<Truck>{
    TruckResponseListDto getAllObjectsbyFilter(TruckRequestListDto request);
}
