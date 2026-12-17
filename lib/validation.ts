export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/** A Colombian cellphone number: exactly 10 digits once formatting is stripped. */
export function isValidColombianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return /^\d{10}$/.test(digits);
}

export function validateClientName(name: string): ValidationResult {
  if (!name.trim()) {
    return { valid: false, error: "El nombre es obligatorio" };
  }
  return { valid: true };
}

export function validatePhone(phone: string): ValidationResult {
  if (!phone.trim()) return { valid: true }; // optional field
  if (!isValidColombianPhone(phone)) {
    return { valid: false, error: "El celular debe tener 10 dígitos" };
  }
  return { valid: true };
}

export function validateFiado(amount: number): ValidationResult {
  if (!amount || amount <= 0) {
    return { valid: false, error: "Ingresa un monto mayor a cero" };
  }
  return { valid: true };
}

/** An abono (payment) can never leave the balance negative. */
export function validateAbono(currentBalance: number, amount: number): ValidationResult {
  if (!amount || amount <= 0) {
    return { valid: false, error: "Ingresa un monto mayor a cero" };
  }
  if (amount > currentBalance) {
    return { valid: false, error: "Ese abono es mayor al saldo pendiente" };
  }
  return { valid: true };
}
