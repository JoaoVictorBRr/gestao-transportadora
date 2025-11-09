package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.EmployeeDto.EmployeeRequestCreateDto;
import com.empresa.backend.Domain.Dtos.EmployeeDto.EmployeeRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeRequestListDto;
import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeResponseListDto;
import com.empresa.backend.Domain.Employee;
import com.empresa.backend.Domain.Interface.Service.IEmployeeService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final IEmployeeService _employeeService;

    public EmployeeController(IEmployeeService employeeService) {
        this._employeeService = employeeService;
    }

    // GET /api/employees → retorna lista dentro do EmployeeResponseListDto
    @GetMapping
    public EmployeeResponseListDto getAll(EmployeeRequestListDto request) {
        return _employeeService.getAllObjectsbyFilter(request);
    }

    // GET /api/employees/{id} → busca um funcionário pelo id
    @GetMapping("/{id}")
    public Employee getById(@PathVariable Long id) {
        return _employeeService.getObjectById(id);
    }

    // POST /api/employees → cria novo funcionário
    @PostMapping
    public Employee create(@RequestBody EmployeeRequestCreateDto request) {
        Employee employee = request.toEntity();
        return _employeeService.addObject(employee);
    }

    // PUT /api/employees/{id} → atualiza funcionário
    @PutMapping("/{id}")
    public Employee update(@PathVariable Long id, @RequestBody EmployeeRequestUpdateDto request) {
        request.setId(id);
        Employee employee = request.toEntity();
        return _employeeService.updateObject(employee);
    }

    // DELETE /api/employees/{id} → remove funcionário
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _employeeService.deleteObjectById(id);
    }
}
