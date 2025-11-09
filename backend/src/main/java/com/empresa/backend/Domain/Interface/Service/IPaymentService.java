package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentRequestListDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentResponseListDto;
import com.empresa.backend.Domain.Payment;

public interface IPaymentService extends IBaseService<Payment>{
     PaymentResponseListDto getAllObjectsbyFilter(PaymentRequestListDto request);
}
