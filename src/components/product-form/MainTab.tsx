"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { FormField } from "@/components/FormField";
import { SectionCard } from "./SectionCard";
import { UNITS, CATEGORIES, CASHBACK_TYPES } from "@/constants/Nomenclature";
import type { MainTabProps } from "./Types";

export function MainTab({
  form,
  onUpdate,
  onGenerateFromTitle,
  onSuggestCategory,
}: MainTabProps) {
  return (
    <SectionCard
      title="Основные данные"
      description="Название, артикул, единица измерения и категория"
    >
      <FormField label="Название товара *">
        <div className="flex gap-2 flex-wrap">
          <Input
            id="name"
            value={form.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="Например: Смартфон Samsung Galaxy A54"
            className="flex-1 min-w-[200px]"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onGenerateFromTitle}
            className="shrink-0"
          >
            <Sparkles className="size-4 mr-1" />
            Заполнить по названию
          </Button>
        </div>
      </FormField>

      <FormField id="code" label="Артикул / Код">
        <Input
          id="code"
          value={form.code}
          onChange={(e) => onUpdate({ code: e.target.value })}
          placeholder="Уникальный код товара"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Единица измерения">
          <Select
            value={String(form.unit)}
            onValueChange={(v) => onUpdate({ unit: Number(v) })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Выберите" />
            </SelectTrigger>
            <SelectContent>
              {UNITS.map((u) => (
                <SelectItem key={u.value} value={String(u.value)}>
                  {u.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Категория">
          <div className="flex gap-2">
            <Select
              value={String(form.category)}
              onValueChange={(v) => onUpdate({ category: Number(v) })}
            >
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={String(c.value)}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={onSuggestCategory}
              title="Подсказать категорию по названию"
            >
              <Sparkles className="size-4" />
            </Button>
          </div>
        </FormField>
      </div>

      <FormField label="Тип кэшбэка">
        <Select
          value={form.cashback_type}
          onValueChange={(v) => onUpdate({ cashback_type: v })}
        >
          <SelectTrigger className="w-full sm:w-[240px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CASHBACK_TYPES.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>
    </SectionCard>
  );
}
