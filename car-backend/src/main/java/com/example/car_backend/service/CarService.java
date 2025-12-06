package com.example.car_backend.service;

import com.example.car_backend.model.Car;
import com.example.car_backend.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {

    private final CarRepository repo;

    public CarService(CarRepository repo) {
        this.repo = repo;
    }

    public List<Car> getAll() {
        return repo.findAll();
    }

    public List<Car> search(String q) {
        if (q == null || q.isBlank()) {
            return repo.findAll();
        }
        return repo.findByBrandContainsIgnoreCase(q);
    }

    public Car create(Car car) {
        return repo.save(car);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
