declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

type LeadMethod = "whatsapp" | "telefone" | "formulario";

export const track = (method: LeadMethod) => {
  window.gtag?.("event", "generate_lead", { method });
  window.clarity?.("event", method);
};
