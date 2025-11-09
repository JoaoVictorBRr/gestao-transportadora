package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.MerchandiseDto.MerchandiseRequestCreateDto;
import com.empresa.backend.Domain.Dtos.MerchandiseDto.MerchandiseRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseRequestListDto;
import com.empresa.backend.Domain.Dtos.MerchandiseDto.List.MerchandiseResponseListDto;
import com.empresa.backend.Domain.Merchandise;
import com.empresa.backend.Domain.Interface.Service.IMerchandiseService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/merchandises")
@CrossOrigin(origins = "*")
public class MerchandiseController {

    private final IMerchandiseService _merchandiseService;

    public MerchandiseController(IMerchandiseService merchandiseService) {
        this._merchandiseService = merchandiseService;
    }

    // GET /api/merchandises → retorna lista dentro do MerchandiseResponseListDto
    @GetMapping
    public MerchandiseResponseListDto getAll(MerchandiseRequestListDto request) {
        return _merchandiseService.getAllObjectsbyFilter(request);
    }

    // GET /api/merchandises/{id} → busca por ID
    @GetMapping("/{id}")
    public Merchandise getById(@PathVariable Long id) {
        return _merchandiseService.getObjectById(id);
    }

    // POST /api/merchandises → cria novo item
    @PostMapping
    public Merchandise create(@RequestBody MerchandiseRequestCreateDto request) {
        Merchandise merchandise = request.toEntity();
        return _merchandiseService.addObject(merchandise);
    }

    // PUT /api/merchandises/{id} → atualiza item
    @PutMapping("/{id}")
    public Merchandise update(@PathVariable Long id, @RequestBody MerchandiseRequestUpdateDto request) {
        request.setId(id);
        Merchandise merchandise = request.toEntity();
        return _merchandiseService.updateObject(merchandise);
    }

    // DELETE /api/merchandises/{id} → remove item
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _merchandiseService.deleteObjectById(id);
    }
}