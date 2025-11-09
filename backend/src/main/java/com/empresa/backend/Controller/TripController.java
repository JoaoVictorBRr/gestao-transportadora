package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.TripDto.TripRequestCreateDto;
import com.empresa.backend.Domain.Dtos.TripDto.TripRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.TripDto.List.TripRequestListDto;
import com.empresa.backend.Domain.Dtos.TripDto.List.TripResponseListDto;
import com.empresa.backend.Domain.Trip;
import com.empresa.backend.Domain.Interface.Service.ITripService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "*")
public class TripController {

    private final ITripService _tripService;

    public TripController(ITripService tripService) {
        this._tripService = tripService;
    }

    // GET /api/trips → retorna lista dentro do TripResponseListDto
    @GetMapping
    public TripResponseListDto getAll(TripRequestListDto request) {
        return _tripService.getAllObjectsbyFilter(request);
    }

    // GET /api/trips/{id} → busca uma viagem pelo id
    @GetMapping("/{id}")
    public Trip getById(@PathVariable Long id) {
        return _tripService.getObjectById(id);
    }

    // POST /api/trips → cria nova viagem
    @PostMapping
    public Trip create(@RequestBody TripRequestCreateDto request) {
        Trip trip = request.toEntity();
        return _tripService.addObject(trip);
    }

    // PUT /api/trips/{id} → atualiza viagem
    @PutMapping("/{id}")
    public Trip update(@PathVariable Long id, @RequestBody TripRequestUpdateDto request) {
        request.setId(id);
        Trip trip = request.toEntity();
        return _tripService.updateObject(trip);
    }

    // DELETE /api/trips/{id} → remove viagem
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _tripService.deleteObjectById(id);
    }
}