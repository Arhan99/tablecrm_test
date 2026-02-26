export function generateFromTitle(title: string) {
  const code = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-zа-яё0-9-]/gi, "");
  return {
    description_short: `Краткое описание: ${title}. Качественный товар для вашего выбора.`,
    description_long: `Подробное описание товара «${title}».\n\nОсновные характеристики и преимущества. Подходит для широкого круга покупателей.`,
    code: code || "art-" + Date.now(),
    seo_title: `${title} — купить с доставкой`,
    seo_description: `Закажите ${title} с быстрой доставкой. Выгодные цены и гарантия качества.`,
    seo_keywords: [title, "купить", "доставка", "интернет-магазин"],
  };
}

export function formatTextForReadability(text: string): string {
  return text
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const s = p.trim();
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
    })
    .join("\n\n");
}

export function suggestCategoryByName(_name: string): number {
  return 2477;
}
