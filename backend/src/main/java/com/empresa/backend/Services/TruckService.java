package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckRequestListDto;
import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckResponseListDto;
import com.empresa.backend.Domain.Truck;
import com.empresa.backend.Domain.Interface.Repository.ITruckRepository;
import com.empresa.backend.Domain.Interface.Service.ITruckService;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TruckService implements ITruckService {

    private final ITruckRepository _truckRepository;

    public TruckService(ITruckRepository truckRepository) {
        _truckRepository = truckRepository;
    }

    @Override
    public Truck addObject(Truck entity) {
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _truckRepository.save(entity);
    }

    @Override
    public Truck updateObject(Truck entity) {
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        return _truckRepository.save(entity);
    }

    @Override
    public List<Truck> getAllObjects() {
        return _truckRepository.findAll();
    }

    @Override
    public Truck getObjectById(long id) {
        return _truckRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _truckRepository.deleteById(id);
    }

    @Override
    public TruckResponseListDto getAllObjectsbyFilter(TruckRequestListDto request) {
        TruckResponseListDto response = new TruckResponseListDto();
        Truck probe = new Truck();
        if (request.getPlate() != null) probe.setPlate(request.getPlate());
        if (request.getModel() != null) probe.setModel(request.getModel());

        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);

        Example<Truck> example = Example.of(probe, matcher);

        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }

     int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _truckRepository.findAll(example, pageable);

        response.setData(page.getContent());
        response.setRecordsTotal((int) _truckRepository.count());
        response.setRecordsFiltered((int) page.getTotalElements());
        response.setDraw(request.getDraw());

        return response;
    }

    private List<String> validate(Truck entity) {
        if (entity == null) throw new IllegalArgumentException("Truck cannot be null");

        List<String> errors = new ArrayList<>();

        if (entity.getPlate() == null || entity.getPlate().trim().isEmpty()) {
            errors.add("Placa é obrigatória.");
        }

        if (entity.getModel() == null || entity.getModel().trim().isEmpty()) {
            errors.add("Modelo é obrigatório.");
        }

        var existing = _truckRepository.findAllByPlate(entity.getPlate());
        if (existing.stream().anyMatch(t -> !Long.valueOf(t.getId()).equals(entity.getId()))) {
            errors.add("Placa já cadastrada para outro caminhão.");
        }

        return errors;
    }
}