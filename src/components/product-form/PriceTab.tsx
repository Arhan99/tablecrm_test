"use client";

import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/FormField";
import { SectionCard } from "./SectionCard";
import type { ProductFormTabProps } from "./Types";

export function PriceTab({ form, onUpdate }: ProductFormTabProps) {
  return (
    <SectionCard
      title="Цена и местоположение"
      description="Цена на маркетплейсе, комиссия и адрес"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="marketplace_price" label="Цена на маркетплейсе (₽)">
          <Input
            id="marketplace_price"
            type="number"
            min={0}
            step={0.01}
            value={form.marketplace_price || ""}
            onChange={(e) =>
              onUpdate({ marketplace_price: Number(e.target.value) || 0 })
            }
            placeholder="500"
          />
        </FormField>

        <FormField
          id="chatting_percent"
          label="Комиссия (%)"
          hint="Должна быть больше 0"
        >
          <Input
            id="chatting_percent"
            type="number"
            min={0.01}
            max={100}
            step={0.1}
            value={form.chatting_percent ?? ""}
            onChange={(e) =>
              onUpdate({
                chatting_percent: Number(e.target.value) || 0,
              })
            }
            placeholder="4"
          />
        </FormField>
      </div>

      <FormField id="address" label={
        <>
          <MapPin className="size-4 inline mr-1" />
          Адрес
        </>
      }>
        <Input
          id="address"
          value={form.address}
          onChange={(e) => onUpdate({ address: e.target.value })}
          placeholder="Улица, город, индекс"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="latitude" label="Широта">
          <Input
            id="latitude"
            type="number"
            step="any"
            value={form.latitude || ""}
            onChange={(e) =>
              onUpdate({ latitude: Number(e.target.value) || 0 })
            }
            placeholder="55.7711953"
          />
        </FormField>

        <FormField id="longitude" label="Долгота">
          <Input
            id="longitude"
            type="number"
            step="any"
            value={form.longitude || ""}
            onChange={(e) =>
              onUpdate({ longitude: Number(e.target.value) || 0 })
            }
            placeholder="49.10211794999999"
          />
        </FormField>
      </div>

      <FormField id="global_category_id" label="ID глобальной категории">
        <Input
          id="global_category_id"
          type="number"
          value={form.global_category_id || ""}
          onChange={(e) =>
            onUpdate({
              global_category_id: Number(e.target.value) || 0,
            })
          }
          placeholder="127"
        />
      </FormField>
    </SectionCard>
  );
}
