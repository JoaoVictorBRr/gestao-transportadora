package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentRequestListDto;
import com.empresa.backend.Domain.Dtos.PaymentDto.List.PaymentResponseListDto;
import com.empresa.backend.Domain.Employee;
import com.empresa.backend.Domain.Payment;
import com.empresa.backend.Domain.Interface.Repository.IPaymentRepository;
import com.empresa.backend.Domain.Interface.Service.IEmployeeService;
import com.empresa.backend.Domain.Interface.Service.IPaymentService;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

@Service
public class PaymentService implements IPaymentService {

    private final IPaymentRepository _paymentRepository;
    private final IEmployeeService _employeeService;

    public PaymentService(IPaymentRepository paymentRepository, IEmployeeService employeeService) {
        _paymentRepository = paymentRepository;
        _employeeService = employeeService;
    }

    @Override
    public Payment addObject(Payment entity) {
        // Busca o employee completo se apenas o ID foi fornecido
        if (entity.getEmployee() != null && entity.getEmployee().getId() != null) {
            Employee employee = _employeeService.getObjectById(entity.getEmployee().getId());
            if (employee != null) {
                entity.setEmployee(employee);
                // Define o valor do pagamento como a remuneração do funcionário
                entity.setAmount(employee.getRemuneration());
            }
        }
        
        // Define a data do pagamento como a data/hora atual se não foi fornecida
        if (entity.getPaymentDate() == null) {
            entity.setPaymentDate(java.time.LocalDateTime.now());
        }
        
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _paymentRepository.save(entity);
    }

    @Override
    public Payment updateObject(Payment entity) {
        // Busca o pagamento existente para preservar a data original
        Payment existingPayment = _paymentRepository.findById(entity.getId()).orElse(null);
        if (existingPayment != null && existingPayment.getPaymentDate() != null) {
            entity.setPaymentDate(existingPayment.getPaymentDate());
        } else if (entity.getPaymentDate() == null) {
            entity.setPaymentDate(java.time.LocalDateTime.now());
        }
        
        // Busca o employee completo se apenas o ID foi fornecido
        if (entity.getEmployee() != null && entity.getEmployee().getId() != null) {
            Employee employee = _employeeService.getObjectById(entity.getEmployee().getId());
            if (employee != null) {
                entity.setEmployee(employee);
                // Define o valor do pagamento como a remuneração do funcionário
                entity.setAmount(employee.getRemuneration());
            }
        }
        
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _paymentRepository.save(entity);
    }

    @Override
    public List<Payment> getAllObjects() {
        return _paymentRepository.findAll();
    }

    @Override
    public Payment getObjectById(long id) {
        return _paymentRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _paymentRepository.deleteById(id);
    }

    @Override
    public PaymentResponseListDto getAllObjectsbyFilter(PaymentRequestListDto request) {
        PaymentResponseListDto response = new PaymentResponseListDto();

        // Criar probe com filtros
        Payment probe = new Payment();
        
        // Adicionar filtros;
//        if (request.getPaymentType() != null && !request.getPaymentType().isEmpty()) {;
//            probe.setPaymentType(request.getPaymentType());
//        }
        
        // Para filtro de nome de funcionário, usaremos um filtro customizado
        if (request.getEmployeeName() != null && !request.getEmployeeName().isEmpty()) {
            Employee employeeProbe = new Employee();
            employeeProbe.setName(request.getEmployeeName());
            probe.setEmployee(employeeProbe);
        }
        
        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);

        Example<Payment> example = Example.of(probe, matcher);

        // Ordenação e paginação
        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }

        int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _paymentRepository.findAll(example, pageable);

        // Filtrar por data se necessário
        List<Payment> filteredData = page.getContent();
        if (request.getDateCreatedStart() != null || request.getDateCreatedEnd() != null) {
            filteredData = filteredData.stream()
                .filter(payment -> {
                    if (request.getDateCreatedStart() != null && payment.getPaymentDate().isBefore(request.getDateCreatedStart())) {
                        return false;
                    }
                    if (request.getDateCreatedEnd() != null && payment.getPaymentDate().isAfter(request.getDateCreatedEnd())) {
                        return false;
                    }
                    return true;
                })
                .collect(java.util.stream.Collectors.toList());
        }

        // Preencher DTO de resposta
        response.setData(filteredData);
        response.setRecordsTotal((int) _paymentRepository.count());
        response.setRecordsFiltered(filteredData.size());
        response.setDraw(request.getDraw());

        return response;
    }

    private List<String> validate(Payment entity) {
        if (entity == null) throw new IllegalArgumentException("Entity cannot be null");
        List<String> errors = new ArrayList<>();

        // Validar funcionário
        Employee employee = entity.getEmployee();
        if (employee == null) {
            errors.add("Funcionário não informado.");
        }

        // Validar valor do pagamento
        if (entity.getAmount() <= 0) {
            errors.add("Valor do pagamento deve ser maior que zero.");
        }

        return errors;
    }
}