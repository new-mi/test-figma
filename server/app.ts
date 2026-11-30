import { createServer } from "node:http";
import { widgetTypes, type WidgetTypeCatalog } from "../shared/widget-types.ts";

export function createApiServer() {
  return createServer((request, response) => {
    const path = request.url?.split("?")[0];
    response.setHeader("Content-Type", "application/json; charset=utf-8");

    if (path !== "/api/health" && path !== "/api/widget-types") {
      response.writeHead(404).end(JSON.stringify({ error: "not_found" }));
      return;
    }
    if (request.method !== "GET") {
      response.writeHead(405, { Allow: "GET" }).end(JSON.stringify({ error: "method_not_allowed" }));
      return;
    }

    const catalog: WidgetTypeCatalog = { types: widgetTypes };
    response.end(JSON.stringify(path === "/api/health" ? { status: "ok" } : catalog));
  });
}
