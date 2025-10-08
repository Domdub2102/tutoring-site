// /workspace/lib/utils.ts
export function classNames(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatPriceGBP(pounds: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(pounds);
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("en-GB").format(n);
}

export function formatDateShort(iso: string) {
  const date = new Date(iso);
  return date.toLocaleDateString("en-GB", { year: "numeric", month: "short" });
}