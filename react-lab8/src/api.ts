import type { Car } from "./types";

const BASE_URL = "http://localhost:8080/api";

export async function fetchCars(): Promise<Car[]> {
  const response = await fetch(`${BASE_URL}/cars`);

  if (!response.ok) {
    throw new Error(`Failed to load cars, status: ${response.status}`);
  }

  return response.json();
}

// 🔹 Лаба 9: создание новой машины (POST)
export async function createCar(
  payload: Omit<Car, "id"> // берём brand + model, без id
): Promise<Car> {
  const response = await fetch(`${BASE_URL}/cars`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create car, status: ${response.status}`);
  }

  return response.json();
}
