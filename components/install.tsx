"use client";
import { useLanguage } from "@/components/language";
import { createContext, useContext, useEffect, useState } from "react";
type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const InstallContext = createContext<{ event: PromptEvent | null; installed: boolean }>({
  event: null,
  installed: false,
});
export function InstallProvider({ children }: { children: React.ReactNode }) {
  const [event, setEvent] = useState<PromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      navigator.serviceWorker.register("/sw.js").catch(() => console.warn("Offline fallback unavailable"));
    const capture = (e: Event) => {
      e.preventDefault();
      setEvent(e as PromptEvent);
    };
    const finish = () => {
      setEvent(null);
      setInstalled(true);
    };
    if (
      matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone
    )
      finish();
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", finish);
    return () => {
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", finish);
    };
  }, []);
  return <InstallContext.Provider value={{ event, installed }}>{children}</InstallContext.Provider>;
}
export function InstallButton() {
  const { t } = useLanguage();

  const { event, installed } = useContext(InstallContext);
  const [used, setUsed] = useState<PromptEvent | null>(null);
  if (installed) return <p className="font-semibold text-primary">{t("SkillBridge is installed.")}</p>;
  if (!event || used === event)
    return (
      <p className="hint">
        {t("Use your browser’s installation menu if a direct install button isn’t available.")}
      </p>
    );
  return (
    <button
      className="action"
      onClick={async () => {
        setUsed(event);
        try {
          await event.prompt();
          await event.userChoice;
        } catch {
          /* Browser menu instructions remain visible. */
        }
      }}
    >
      {t("Install SkillBridge")}
    </button>
  );
}
