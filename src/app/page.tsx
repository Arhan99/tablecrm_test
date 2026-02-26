import Link from "next/link";
import { ProductForm } from "@/components/product-form";
import { Package } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center gap-4 px-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-foreground"
          >
            <Package className="size-6" />
            Карточка товара
          </Link>
          <a
            href="https://app.tablecrm.com/nomenclature?token=af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground ml-auto"
          >
            Открыть кабинет TableCRM →
          </a>
        </div>
      </header>

      <main className="container max-w-3xl py-8 px-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">
            Создание карточки товара
          </h1>
          <p className="mt-1 text-muted-foreground">
            Заполните поля и нажмите «Создать карточку товара». Данные
            отправляются в демо-кабинет TableCRM.
          </p>
        </div>

        <ProductForm />
      </main>
    </div>
  );
}
