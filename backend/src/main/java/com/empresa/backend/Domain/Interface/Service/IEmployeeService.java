package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeRequestListDto;
import com.empresa.backend.Domain.Dtos.EmployeeDto.List.EmployeeResponseListDto;
import com.empresa.backend.Domain.Employee;

public interface IEmployeeService extends IBaseService<Employee>{
    EmployeeResponseListDto getAllObjectsbyFilter(EmployeeRequestListDto request);
}
