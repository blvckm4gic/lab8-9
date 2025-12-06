package com.example.car_backend.controller;

import com.example.car_backend.model.Car;
import com.example.car_backend.service.CarService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5174")
public class CarController {

    private final CarService service;

    public CarController(CarService service) {
        this.service = service;
    }

    @GetMapping
    public List<Car> list(@RequestParam(required = false) String search) {
        return service.search(search);
    }

    @PostMapping
    public Car create(@RequestBody Car car) {
        return service.create(car);
    }
}
