import { useState, type FormEvent } from "react";
import { createCar } from "../api";
import type { Car } from "../types";

interface AddCarFormProps {
  onCarCreated: (car: Car) => void;
}

const AddCarForm: React.FC<AddCarFormProps> = ({ onCarCreated }) => {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!brand.trim() || !model.trim()) {
      setError("Brand and model are required");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const newCar = await createCar({
        brand: brand.trim(),
        model: model.trim(),
      });

      onCarCreated(newCar); // сообщаем родителю, чтобы он добавил машину в таблицу
      setBrand("");
      setModel("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        maxWidth: "420px",
      }}
    >
      <h2 style={{ margin: 0 }}>Lab 9 — Create Car (POST)</h2>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="text"
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          width: "140px",
          padding: "0.5rem",
          cursor: submitting ? "default" : "pointer",
        }}
      >
        {submitting ? "Saving..." : "Add car"}
      </button>

      {error && <p style={{ color: "red", margin: 0 }}>Error: {error}</p>}
    </form>
  );
};

export default AddCarForm;
