export type MovementType = "fiado" | "abono";

export interface Movement {
  id: string;
  type: MovementType;
  amount: number;
  note?: string;
  /** ISO 8601 date string */
  date: string;
}

export interface Client {
  id: string;
  name: string;
  /** 10-digit Colombian cellphone number, no country code */
  phone?: string;
  movements: Movement[];
}
