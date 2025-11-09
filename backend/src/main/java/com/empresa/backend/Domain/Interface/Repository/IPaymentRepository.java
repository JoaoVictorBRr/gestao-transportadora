package com.empresa.backend.Domain.Interface.Repository;

import com.empresa.backend.Data.Repository.Base.BaseRepository;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentRequestListDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentResponseListDto;
import com.empresa.backend.Domain.Merchandise;
import com.empresa.backend.Domain.Payment;

public interface IPaymentRepository extends BaseRepository<Payment, Long>{
        
}
