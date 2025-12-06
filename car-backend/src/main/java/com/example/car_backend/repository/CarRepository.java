package com.example.car_backend.repository;

import com.example.car_backend.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByBrandContainsIgnoreCase(String brand);
}
