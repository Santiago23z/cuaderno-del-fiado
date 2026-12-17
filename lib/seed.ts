import { generateId } from "./id";
import type { Client } from "./types";

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

/**
 * Example clients with realistic movements, useful for demos and for the
 * empty-state "Cargar ejemplo" button. Dates are relative to "now" so the
 * "hace N días" labels always make sense.
 */
export function createExampleClients(): Client[] {
  return [
    {
      id: generateId(),
      name: "Don Jorge",
      phone: "3001234567",
      movements: [
        { id: generateId(), type: "fiado", amount: 25000, note: "Arroz y aceite", date: daysAgoIso(15) },
        { id: generateId(), type: "fiado", amount: 18000, note: "Gaseosa y pan", date: daysAgoIso(7) },
        { id: generateId(), type: "abono", amount: 10000, date: daysAgoIso(3) },
      ],
    },
    {
      id: generateId(),
      name: "María Pérez",
      movements: [
        { id: generateId(), type: "fiado", amount: 50000, note: "Mercado de la semana", date: daysAgoIso(20) },
        { id: generateId(), type: "fiado", amount: 12000, note: "Huevos y leche", date: daysAgoIso(2) },
      ],
    },
    {
      id: generateId(),
      name: "Camilo Ruiz",
      phone: "3109876543",
      movements: [
        { id: generateId(), type: "fiado", amount: 40000, note: "Fiado de fin de mes", date: daysAgoIso(30) },
        { id: generateId(), type: "abono", amount: 20000, date: daysAgoIso(25) },
        { id: generateId(), type: "fiado", amount: 15000, note: "Cerveza y hielo", date: daysAgoIso(1) },
      ],
    },
    {
      id: generateId(),
      name: "Doña Esperanza",
      phone: "3201112233",
      movements: [
        { id: generateId(), type: "fiado", amount: 8000, note: "Pan", date: daysAgoIso(10) },
        { id: generateId(), type: "abono", amount: 8000, date: daysAgoIso(5) },
      ],
    },
    {
      id: generateId(),
      name: "Luis Torres",
      movements: [
        { id: generateId(), type: "fiado", amount: 22000, note: "Cigarrillos y cerveza", date: daysAgoIso(4) },
      ],
    },
  ];
}
