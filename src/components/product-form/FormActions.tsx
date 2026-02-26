"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface FormActionsProps {
  loading: boolean;
}

export function FormActions({ loading }: FormActionsProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <Button type="submit" disabled={loading} size="lg">
        {loading ? (
          <>
            <Loader2 className="size-4 mr-2 animate-spin" />
            Создаём…
          </>
        ) : (
          "Создать карточку товара"
        )}
      </Button>
      <span className="text-sm text-muted-foreground">
        Данные отправляются в TableCRM (демо-кабинет).
      </span>
    </div>
  );
}
