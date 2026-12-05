"use client";

import Script from "next/script";
import { useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/container";

declare global {
  interface Window {
    znmsWidget?: {
      init: (
        selector: string,
        options: { moduleId: number; index: number },
      ) => void | Promise<void>;
    };
  }
}

const widgetId = "znms-widget-1";

export function BroniruiWidget({ fallback }: { fallback: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initializedContainerRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  function reportError(error: unknown) {
    // The script can finish loading after client navigation has removed us.
    if (!containerRef.current?.isConnected) return;

    console.error("[Бронируй Онлайн] Не удалось подключить виджет", error);
    setFailed(true);
  }

  function initialize() {
    const container = containerRef.current;
    if (!container?.isConnected || initializedContainerRef.current === container) {
      return;
    }

    // Guard the DOM node, not its ID: the provider removes the ID on mount.
    // Keep this guard during Strict Mode's effect replay. A route remount
    // receives a new container and next/script calls onReady again.
    initializedContainerRef.current = container;

    try {
      if (typeof window.znmsWidget?.init !== "function") {
        throw new Error("Скрипт загружен, но znmsWidget.init недоступен");
      }

      // init also loads the provider's module asynchronously. Resolving this
      // promise does not confirm that an iframe or booking UI has appeared.
      void Promise.resolve(
        window.znmsWidget.init(`#${widgetId}`, { moduleId: 5127, index: 0 }),
      ).catch(reportError);
    } catch (error) {
      reportError(error);
    }
  }

  if (failed) {
    return (
      <>
        <Container className="max-w-[78rem] px-4 lg:px-6">
          <p role="alert" className="text-body mb-(--space-small)">
            Не удалось загрузить сервис бронирования. Попробуйте обновить страницу позже.
          </p>
        </Container>
        {fallback}
      </>
    );
  }

  return (
    <>
      <Container className="max-w-[78rem] px-4 lg:px-6">
        <div ref={containerRef} id={widgetId} data-booking-widget="bronirui" />
      </Container>
      <Script
        id="bronirui-online-script"
        src="https://widget.bronirui-online.ru/js/app.js"
        strategy="afterInteractive"
        onReady={initialize}
        onError={reportError}
      />
    </>
  );
}
