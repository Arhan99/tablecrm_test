const TABLECRM_TOKEN =
  process.env.NEXT_PUBLIC_TABLECRM_TOKEN ||
  "af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77";
const BASE_URL = "https://app.tablecrm.com/api/v1";

export interface NomenclaturePayload {
  name: string;
  type: "product";
  description_short: string;
  description_long: string;
  code: string;
  unit: number;
  category: number;
  cashback_type: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  global_category_id: number;
  marketplace_price: number;
  chatting_percent: number;
  address: string;
  latitude: number;
  longitude: number;
}

export async function createNomenclature(
  data: NomenclaturePayload
): Promise<unknown> {
  const res = await fetch(
    `${BASE_URL}/nomenclature/?token=${TABLECRM_TOKEN}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([data]),
    }
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}
