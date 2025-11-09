package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseRequestListDto;
import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseResponseListDto;
import com.empresa.backend.Domain.Merchandise;
import com.empresa.backend.Domain.Interface.Repository.IMerchandiseRepository;
import com.empresa.backend.Domain.Interface.Service.IMerchandiseService;
import com.empresa.backend.Domain.Interface.Service.ITruckService;
import com.empresa.backend.Domain.Truck;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import java.util.ArrayList;
import java.util.List;

@Service
public class MerchandiseService implements IMerchandiseService {
    
    private final IMerchandiseRepository _merchandiseRepository;
    private final ITruckService _truckService;

    public MerchandiseService(IMerchandiseRepository merchandiseRepository, ITruckService truckService) {
        _merchandiseRepository = merchandiseRepository;
        _truckService = truckService;
    }

    @Override
    public Merchandise addObject(Merchandise entity) {
        // Busca o truck completo se apenas o ID foi fornecido
        if (entity.getTruck() != null && entity.getTruck().getId() != null) {
            Truck truck = _truckService.getObjectById(entity.getTruck().getId());
            if (truck != null) {
                entity.setTruck(truck);
            }
        }
        
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _merchandiseRepository.save(entity);
    }

    @Override
    public Merchandise updateObject(Merchandise entity) {
        // Busca o truck completo se apenas o ID foi fornecido
        if (entity.getTruck() != null && entity.getTruck().getId() != null) {
            Truck truck = _truckService.getObjectById(entity.getTruck().getId());
            if (truck != null) {
                entity.setTruck(truck);
            }
        }
        
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _merchandiseRepository.save(entity);
    }

    @Override
    public List<Merchandise> getAllObjects() {
        return _merchandiseRepository.findAll();
    }

    @Override
    public Merchandise getObjectById(long id) {
        return _merchandiseRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _merchandiseRepository.deleteById(id);
    }

    @Override
    public MerchandiseResponseListDto getAllObjectsbyFilter(MerchandiseRequestListDto request) {
        MerchandiseResponseListDto response = new MerchandiseResponseListDto();
        Merchandise probe = new Merchandise();
        if (request.getName() != null) probe.setName(request.getName());
        if (request.getType() != null) probe.setType(request.getType());
        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);
        Example<Merchandise> example = Example.of(probe, matcher);

        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }
     int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _merchandiseRepository.findAll(example, pageable);

        response.setData(page.getContent());
        response.setRecordsTotal((int) _merchandiseRepository.count());
        response.setRecordsFiltered((int) page.getTotalElements());
        response.setDraw(request.getDraw());

        return response;
    }

    private List<String> validate(Merchandise entity) {
        if (entity == null) throw new IllegalArgumentException("Entity cannot be null");
        List<String> errors = new ArrayList<>();

        if (entity.getName() == null || entity.getName().trim().isEmpty()) {
            errors.add("Nome é obrigatório.");
        }
        if (entity.getWeight() <= 0) {
            errors.add("Peso deve ser maior que zero.");
        }
        Truck truck = entity.getTruck();
        if (truck != null && truck.getLoadCapacity() < entity.getWeight()) {
            errors.add("O caminhão não pode transportar essa carga.");
        }

        return errors;
    }
}