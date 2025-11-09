package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.TripDto.List.TripRequestListDto;
import com.empresa.backend.Domain.Dtos.TripDto.List.TripResponseListDto;
import com.empresa.backend.Domain.Trip;
import com.empresa.backend.Domain.Truck;
import com.empresa.backend.Domain.Interface.Repository.ITripRepository;
import com.empresa.backend.Domain.Interface.Service.ITripService;
import com.empresa.backend.Domain.Interface.Service.ITruckService;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TripService implements ITripService {

    private final ITripRepository _tripRepository;
    private final ITruckService _truckService;

    public TripService(ITripRepository tripRepository, ITruckService truckService) {
        _tripRepository = tripRepository;
        _truckService = truckService;
    }

    @Override
    public Trip addObject(Trip entity) {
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
        return _tripRepository.save(entity);
    }

    @Override
    public Trip updateObject(Trip entity) {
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
        return _tripRepository.save(entity);
    }

    @Override
    public List<Trip> getAllObjects() {
        return _tripRepository.findAll();
    }

    @Override
    public Trip getObjectById(long id) {
        return _tripRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _tripRepository.deleteById(id);
    }

    @Override
    public TripResponseListDto getAllObjectsbyFilter(TripRequestListDto request) {
        TripResponseListDto response = new TripResponseListDto();
        Trip probe = new Trip();
        if (request.getOrigin() != null) probe.setOrigin(request.getOrigin());
        if (request.getDestiny() != null) probe.setDestiny(request.getDestiny());

        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);

        Example<Trip> example = Example.of(probe, matcher);

        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }

        int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _tripRepository.findAll(example, pageable);

        // Filtrar por data se necessário
        List<Trip> filteredData = page.getContent();
        if (request.getDateCreatedStart() != null || request.getDateCreatedEnd() != null) {
            filteredData = filteredData.stream()
                .filter(trip -> {
                    if (request.getDateCreatedStart() != null && trip.getDateGo() != null && trip.getDateGo().isBefore(request.getDateCreatedStart())) {
                        return false;
                    }
                    if (request.getDateCreatedEnd() != null && trip.getDateGo() != null && trip.getDateGo().isAfter(request.getDateCreatedEnd())) {
                        return false;
                    }
                    return true;
                })
                .collect(java.util.stream.Collectors.toList());
        }

        response.setData(filteredData);
        response.setRecordsTotal((int) _tripRepository.count());
        response.setRecordsFiltered(filteredData.size());
        response.setDraw(request.getDraw());

        return response;
    }

    private List<String> validate(Trip entity) {
        if (entity == null) throw new IllegalArgumentException("Trip cannot be null");

        List<String> errors = new ArrayList<>();

        if (entity.getTruck() == null || entity.getTruck().getId() == null) {
            errors.add("Truck is required for the trip.");
        }
        if (entity.getDestiny() == null || entity.getDestiny().trim().isEmpty()) {
            errors.add("Destination is required.");
        }
        if (entity.getOrigin() == null || entity.getOrigin().trim().isEmpty()) {
            errors.add("Origin is required.");
        }

        // Verifica se já existe uma viagem para o mesmo caminhão na mesma data
//        var existingTrips = _tripRepository.findAllByTruckAndDate(entity.getTruck(), entity.getDateArrival());
//        if (existingTrips.stream().anyMatch(t -> !t.getId().equals(entity.getId()))) {
//            errors.add("There is already a trip scheduled for this truck on the same date.");
//        }

        return errors;
    }
}