"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormField } from "@/components/FormField";
import { SectionCard } from "./SectionCard";
import { KeywordsInput } from "./KeywordsInput";
import type { ProductFormTabProps } from "./Types";

export function SeoTab({ form, onUpdate }: ProductFormTabProps) {
  const keywords = Array.isArray(form.seo_keywords) ? form.seo_keywords : [];

  return (
    <SectionCard
      title="SEO-параметры"
      description="Заголовок, описание и ключевые слова для поисковиков"
    >
      <FormField
        id="seo_title"
        label="SEO-заголовок"
        hint="До 60 символов рекомендуется"
      >
        <Input
          id="seo_title"
          value={form.seo_title}
          onChange={(e) => onUpdate({ seo_title: e.target.value })}
          placeholder="До 60 символов рекомендуется"
          maxLength={70}
        />
      </FormField>

      <FormField
        id="seo_description"
        label="SEO-описание"
        hint="До 160 символов для сниппета в поиске"
      >
        <Textarea
          id="seo_description"
          value={form.seo_description}
          onChange={(e) => onUpdate({ seo_description: e.target.value })}
          placeholder="До 160 символов для сниппета в поиске"
          rows={2}
          maxLength={170}
          className="resize-none"
        />
      </FormField>

      <KeywordsInput
        id="seo_keywords"
        label="Ключевые слова"
        value={keywords}
        onChange={(seo_keywords) => onUpdate({ seo_keywords })}
      />

      <p className="text-sm text-muted-foreground">
        Кнопка «Заполнить по названию» на вкладке «Основное» подставит
        SEO-поля автоматически.
      </p>
    </SectionCard>
  );
}
