import type { NomenclaturePayload } from "@/lib/Tablecrm";

export type ProductFormState = NomenclaturePayload;

export const DEFAULT_FORM: ProductFormState = {
  name: "",
  type: "product",
  description_short: "",
  description_long: "",
  code: "",
  unit: 116,
  category: 2477,
  cashback_type: "lcard_cashback",
  seo_title: "",
  seo_description: "",
  seo_keywords: [],
  global_category_id: 127,
  marketplace_price: 0,
  chatting_percent: 4,
  address: "",
  latitude: 0,
  longitude: 0,
};
