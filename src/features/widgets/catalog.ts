import type { WidgetTypeCatalog } from "../../../shared/widget-types";

export async function fetchWidgetCatalog(signal: AbortSignal): Promise<WidgetTypeCatalog> {
  const response = await fetch("/api/widget-types", { signal });
  if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
  return response.json();
}
