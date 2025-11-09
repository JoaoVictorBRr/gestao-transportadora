package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseRequestListDto;
import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseResponseListDto;
import com.empresa.backend.Domain.Merchandise;

public interface IMerchandiseService extends IBaseService<Merchandise>{
    MerchandiseResponseListDto getAllObjectsbyFilter(MerchandiseRequestListDto request);
}
