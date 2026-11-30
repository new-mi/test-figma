import { useEffect, useState } from "react";
import { fetchWidgetCatalog } from "@/features/widgets/catalog";
import { widgetLabels } from "@/features/widget-editor/registry";
import type { WidgetTypeCatalog } from "../../../shared/widget-types";

export function Dashboard() {
  const [catalog, setCatalog] = useState<WidgetTypeCatalog>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchWidgetCatalog(controller.signal)
      .then(setCatalog)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  return (
    <main>
      <header>Widget Studio</header>
      <h1>Типы виджетов</h1>
      {failed ? (
        <div role="alert">
          <p>Не удалось загрузить каталог.</p>
          <button onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>
            Повторить
          </button>
        </div>
      ) : catalog ? (
        <ul>{catalog.types.map(type => <li key={type}>{widgetLabels[type]}</li>)}</ul>
      ) : <p role="status">Загрузка каталога…</p>}
    </main>
  );
}
