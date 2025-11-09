package com.empresa.backend.Domain.Interface.Repository;

import com.empresa.backend.Data.Repository.Base.BaseRepository;
import com.empresa.backend.Domain.Employee;
import java.util.List;

public interface IEmployeeRepository extends BaseRepository<Employee, Long> {
   List<Employee> findAllByCpf(String cpf);
}
