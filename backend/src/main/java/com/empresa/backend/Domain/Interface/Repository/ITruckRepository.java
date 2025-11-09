package com.empresa.backend.Domain.Interface.Repository;

import com.empresa.backend.Data.Repository.Base.BaseRepository;
import com.empresa.backend.Domain.Truck;
import java.util.List;

public interface ITruckRepository extends BaseRepository<Truck, Long>{
    List<Truck> findAllByPlate(String plate);
}
