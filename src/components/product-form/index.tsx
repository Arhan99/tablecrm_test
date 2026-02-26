"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Package, FileText, Search, DollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import {
  generateFromTitle,
  formatTextForReadability,
  suggestCategoryByName,
} from "@/lib/ProductFormHelpers";
import { stringToKeywords } from "@/lib/FormUtils";
import { DEFAULT_FORM } from "@/types/Nomenclature";
import type { ProductFormState } from "@/types/Nomenclature";
import { MainTab } from "./MainTab";
import { DescriptionTab } from "./DescriptionTab";
import { SeoTab } from "./SeoTab";
import { PriceTab } from "./PriceTab";
import { FormActions } from "./FormActions";

export function ProductForm() {
  const [form, setForm] = useState<ProductFormState>({ ...DEFAULT_FORM });
  const [loading, setLoading] = useState(false);

  const onUpdate = (patch: Partial<ProductFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleGenerateFromTitle = () => {
    if (!form.name.trim()) {
      toast.info("Сначала введите название товара");
      return;
    }
    const gen = generateFromTitle(form.name);
    onUpdate({
      description_short: gen.description_short,
      description_long: gen.description_long,
      code: form.code || gen.code,
      seo_title: gen.seo_title,
      seo_description: gen.seo_description,
      seo_keywords: gen.seo_keywords,
    });
    toast.success("Поля заполнены по названию");
  };

  const handleFormatDescription = () => {
    if (form.description_long) {
      onUpdate({
        description_long: formatTextForReadability(form.description_long),
      });
      toast.success("Текст отформатирован");
    } else {
      toast.info("Заполните поле «Описание длинное»");
    }
  };

  const handleSuggestCategory = () => {
    const cat = suggestCategoryByName(form.name);
    onUpdate({ category: cat });
    toast.success("Подставлена рекомендуемая категория");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Укажите название товара");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        seo_keywords: Array.isArray(form.seo_keywords)
          ? form.seo_keywords
          : stringToKeywords(String(form.seo_keywords || "")),
        chatting_percent: form.chatting_percent > 0 ? form.chatting_percent : 4,
      };
      const res = await fetch("/api/nomenclature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка запроса");
      toast.success("Карточка товара создана");
      onUpdate({
        name: "",
        description_short: "",
        description_long: "",
        code: "",
        seo_title: "",
        seo_description: "",
        seo_keywords: [],
      });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Ошибка создания товара"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="main" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="main" className="gap-1.5">
            <Package className="size-4" />
            Основное
          </TabsTrigger>
          <TabsTrigger value="description" className="gap-1.5">
            <FileText className="size-4" />
            Описание
          </TabsTrigger>
          <TabsTrigger value="seo" className="gap-1.5">
            <Search className="size-4" />
            SEO
          </TabsTrigger>
          <TabsTrigger value="price" className="gap-1.5">
            <DollarSign className="size-4" />
            Цена и место
          </TabsTrigger>
        </TabsList>

        <TabsContent value="main" className="mt-6">
          <MainTab
            form={form}
            onUpdate={onUpdate}
            onGenerateFromTitle={handleGenerateFromTitle}
            onSuggestCategory={handleSuggestCategory}
          />
        </TabsContent>

        <TabsContent value="description" className="mt-6">
          <DescriptionTab
            form={form}
            onUpdate={onUpdate}
            onFormatDescription={handleFormatDescription}
          />
        </TabsContent>

        <TabsContent value="seo" className="mt-6">
          <SeoTab form={form} onUpdate={onUpdate} />
        </TabsContent>

        <TabsContent value="price" className="mt-6">
          <PriceTab form={form} onUpdate={onUpdate} />
        </TabsContent>
      </Tabs>

      <FormActions loading={loading} />
    </form>
  );
}
