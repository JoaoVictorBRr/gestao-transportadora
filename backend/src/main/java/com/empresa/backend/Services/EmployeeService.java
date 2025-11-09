package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeRequestListDto;
import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeResponseListDto;
import com.empresa.backend.Domain.Employee;
import com.empresa.backend.Domain.Interface.Service.IEmployeeService;
import com.empresa.backend.Domain.Interface.Repository.IEmployeeRepository;
import jakarta.persistence.EntityManager;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import java.util.ArrayList;
import java.util.List;


@Service
public class EmployeeService implements IEmployeeService {

    private final IEmployeeRepository _employeeRepository;

    public EmployeeService(IEmployeeRepository employeeRepository, EntityManager entityManager) {
        _employeeRepository = employeeRepository;
    }

    @Override
    public Employee addObject(Employee entity)  {
      List<String> errors = validate(entity);
      if (!errors.isEmpty()) {
          throw new RuntimeException(String.join(", ", errors));
    }
    return _employeeRepository.save(entity);
  }


    @Override
    public Employee updateObject(Employee entity) {
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _employeeRepository.save(entity);
    }

    @Override
    public List<Employee> getAllObjects() {
        return _employeeRepository.findAll();
    }

    @Override
    public Employee getObjectById(long id) {
        return _employeeRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _employeeRepository.deleteById(id);
    }

    @Override
    public EmployeeResponseListDto getAllObjectsbyFilter(EmployeeRequestListDto request) {
        EmployeeResponseListDto response = new EmployeeResponseListDto();

        // Criar objeto exemplo para filtros
        Employee probe = new Employee();
        if (request.getName() != null) probe.setName(request.getName());
        if (request.getCpf() != null) probe.setCpf(request.getCpf());

        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);
        Example<Employee> example = Example.of(probe, matcher);

        // Pageable com ordenação
        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }

        
        int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _employeeRepository.findAll(example, pageable);

        // Montar DTO de resposta
        response.setData(page.getContent());
        response.setRecordsTotal((int) _employeeRepository.count());
        response.setRecordsFiltered((int) page.getTotalElements());
        response.setDraw(request.getDraw());

        return response;
    }

    private  List<String> validate(Employee entity) {
        if (entity == null) throw new IllegalArgumentException("Entity cannot be null");

        List<String> errors = new ArrayList<>();

        // Validações básicas
        if (entity.getCpf() == null || entity.getCpf().trim().isEmpty()) {
            errors.add("CPF é obrigatório.");
        }

        if (entity.getName() == null || entity.getName().trim().isEmpty()) {
            errors.add("Nome é obrigatório.");
        }

        // Verifica CPF duplicado
        var existing = _employeeRepository.findAllByCpf(entity.getCpf());
        if (existing.stream().anyMatch(e -> !e.getId().equals(entity.getId()))) {
            errors.add("CPF já cadastrado para outro funcionário.");
        }

        return errors;
    }

}