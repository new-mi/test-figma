export const widgetTypes = ["form", "quiz", "stories", "fortune-wheel", "map"] as const;
export type WidgetType = (typeof widgetTypes)[number];

export interface WidgetTypeCatalog {
  types: readonly WidgetType[];
}
