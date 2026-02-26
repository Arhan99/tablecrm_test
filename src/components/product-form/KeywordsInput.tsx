"use client";

import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { FormField } from "@/components/FormField";
import { stringToKeywords, keywordsToString } from "@/lib/FormUtils";

interface KeywordsInputProps {
  id: string;
  label: string;
  value: string[];
  onChange: (keywords: string[]) => void;
  placeholder?: string;
}

export function KeywordsInput({
  id,
  label,
  value,
  onChange,
  placeholder = "Через запятую: купить, доставка, скидка",
}: KeywordsInputProps) {
  const str = keywordsToString(value);

  return (
    <FormField id={id} label={label}>
      <Input
        id={id}
        value={str}
        onChange={(e) => onChange(stringToKeywords(e.target.value))}
        placeholder={placeholder}
      />
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {value.map((k) => (
            <Badge key={k} variant="secondary" className="text-xs">
              {k}
            </Badge>
          ))}
        </div>
      )}
    </FormField>
  );
}
