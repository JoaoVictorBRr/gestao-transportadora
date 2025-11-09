package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.TripDto.List.TripRequestListDto;
import com.empresa.backend.Domain.Dtos.TripDto.List.TripResponseListDto;
import com.empresa.backend.Domain.Trip;

public interface ITripService extends IBaseService<Trip>{
    TripResponseListDto getAllObjectsbyFilter(TripRequestListDto request);
}
