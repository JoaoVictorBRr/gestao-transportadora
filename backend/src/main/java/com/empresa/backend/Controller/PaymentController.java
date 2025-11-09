package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.PaymentDto.PaymentRequestCreateDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.PaymentRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentRequestListDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentResponseListDto;
import com.empresa.backend.Domain.Payment;
import com.empresa.backend.Domain.Interface.Service.IPaymentService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    private final IPaymentService _paymentService;

    public PaymentController(IPaymentService paymentService) {
        this._paymentService = paymentService;
    }

    // GET /api/payments → retorna lista dentro do PaymentResponseListDto
    @GetMapping
    public PaymentResponseListDto getAll(PaymentRequestListDto request) {
        return _paymentService.getAllObjectsbyFilter(request);
    }

    // GET /api/payments/{id} → busca um pagamento pelo id
    @GetMapping("/{id}")
    public Payment getById(@PathVariable Long id) {
        return _paymentService.getObjectById(id);
    }

    // POST /api/payments → cria novo pagamento
    @PostMapping
    public Payment create(@RequestBody PaymentRequestCreateDto request) {
        Payment payment = request.toEntity();
        return _paymentService.addObject(payment);
    }

    // PUT /api/payments/{id} → atualiza pagamento
    @PutMapping("/{id}")
    public Payment update(@PathVariable Long id, @RequestBody PaymentRequestUpdateDto request) {
        request.setId(id);
        Payment payment = request.toEntity();
        return _paymentService.updateObject(payment);
    }

    // DELETE /api/payments/{id} → remove pagamento
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _paymentService.deleteObjectById(id);
    }
}