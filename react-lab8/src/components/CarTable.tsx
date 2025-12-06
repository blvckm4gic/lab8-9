import { useEffect, useState } from "react";
import type { Car } from "../types";
import { fetchCars } from "../api";
import AddCarForm from "./AddCarForm";

const CarTable: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchCars();
        setCars(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  const handleCarCreated = (car: Car) => {
    setCars((prev) => [...prev, car]);
  };

  if (loading) {
    return <p>Loading cars...</p>;
  }

  if (error) {
    return (
      <p style={{ color: "red" }}>
        Error while loading cars: {error}
      </p>
    );
  }

  return (
    <div>
      {}
      <AddCarForm onCarCreated={handleCarCreated} />

      {}
      <table
        style={{ borderCollapse: "collapse", minWidth: "260px" }}
        cellPadding={8}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #555" }}>ID</th>
            <th style={{ border: "1px solid #555" }}>Brand</th>
            <th style={{ border: "1px solid #555" }}>Model</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id}>
              <td style={{ border: "1px solid #555" }}>{car.id}</td>
              <td style={{ border: "1px solid #555" }}>{car.brand}</td>
              <td style={{ border: "1px solid #555" }}>{car.model}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CarTable;
