"use client";

import { Type } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { FormField } from "@/components/FormField";
import { SectionCard } from "./SectionCard";
import type { DescriptionTabProps } from "./Types";

export function DescriptionTab({
  form,
  onUpdate,
  onFormatDescription,
}: DescriptionTabProps) {
  return (
    <SectionCard
      title="Описания"
      description="Краткое и полное описание для карточки товара"
    >
      <FormField id="description_short" label="Краткое описание">
        <Textarea
          id="description_short"
          value={form.description_short}
          onChange={(e) => onUpdate({ description_short: e.target.value })}
          placeholder="Одно-два предложения о товаре"
          rows={2}
          className="resize-none"
        />
      </FormField>

      <FormField id="description_long" label="Полное описание">
        <div className="flex flex-col gap-2">
          <Textarea
            id="description_long"
            value={form.description_long}
            onChange={(e) => onUpdate({ description_long: e.target.value })}
            placeholder="Подробное описание, характеристики, преимущества"
            rows={6}
            className="resize-y min-h-[120px]"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onFormatDescription}
            className="w-fit"
          >
            <Type className="size-4 mr-1" />
            Причесать текст для удобного чтения
          </Button>
        </div>
      </FormField>
    </SectionCard>
  );
}
