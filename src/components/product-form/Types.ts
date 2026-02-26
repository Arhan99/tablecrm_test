import type { ProductFormState } from "@/types/Nomenclature";

export type ProductFormUpdate = (patch: Partial<ProductFormState>) => void;

export interface ProductFormTabProps {
  form: ProductFormState;
  onUpdate: ProductFormUpdate;
}

export interface MainTabProps extends ProductFormTabProps {
  onGenerateFromTitle: () => void;
  onSuggestCategory: () => void;
}

export interface DescriptionTabProps extends ProductFormTabProps {
  onFormatDescription: () => void;
}
