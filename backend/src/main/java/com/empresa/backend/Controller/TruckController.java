package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.TruckDto.TruckRequestCreateDto;
import com.empresa.backend.Domain.Dtos.TruckDto.TruckRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckRequestListDto;
import com.empresa.backend.Domain.Dtos.TruckDto.List.TruckResponseListDto;
import com.empresa.backend.Domain.Truck;
import com.empresa.backend.Domain.Interface.Service.ITruckService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/trucks")
@CrossOrigin(origins = "*")
public class TruckController {

    private final ITruckService _truckService;

    public TruckController(ITruckService truckService) {
        this._truckService = truckService;
    }

    // GET /api/trucks → retorna lista dentro do TruckResponseListDto
    @GetMapping
    public TruckResponseListDto getAll(TruckRequestListDto request) {
        return _truckService.getAllObjectsbyFilter(request);
    }

    // GET /api/trucks/{id} → busca caminhão pelo id
    @GetMapping("/{id}")
    public Truck getById(@PathVariable Long id) {
        return _truckService.getObjectById(id);
    }

    // POST /api/trucks → cria novo caminhão
    @PostMapping
    public Truck create(@RequestBody TruckRequestCreateDto request) {
        Truck truck = request.toEntity();
        return _truckService.addObject(truck);
    }

    // PUT /api/trucks/{id} → atualiza caminhão
    @PutMapping("/{id}")
    public Truck update(@PathVariable Long id, @RequestBody TruckRequestUpdateDto request) {
        request.setId(id);
        Truck truck = request.toEntity();
        return _truckService.updateObject(truck);
    }

    // DELETE /api/trucks/{id} → remove caminhão
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _truckService.deleteObjectById(id);
    }
}