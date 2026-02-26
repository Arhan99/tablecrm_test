export const UNITS = [
  { value: 116, label: "шт" },
  { value: 1, label: "кг" },
  { value: 2, label: "л" },
  { value: 3, label: "м" },
  { value: 4, label: "упак" },
] as const;

export const CATEGORIES = [
  { value: 2477, label: "Электроника (демо)" },
  { value: 2478, label: "Одежда" },
  { value: 2479, label: "Дом и сад" },
] as const;

export const CASHBACK_TYPES = [
  { value: "lcard_cashback", label: "lcard_cashback" },
  { value: "none", label: "Без кэшбэка" },
] as const;
