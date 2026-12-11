export type HostEventMap = {
  ACCOUNT_SELECTED: { accountId: string; accountName: string };
  PAYMENT_COMPLETED: { paymentId: string; amount: number; currency: string };
};

type EventName = keyof HostEventMap;
type Handler<T> = (payload: T) => void;

export interface HostServices {
  publish<K extends EventName>(event: K, payload: HostEventMap[K]): void;
  subscribe<K extends EventName>(event: K, handler: Handler<HostEventMap[K]>): () => void;
}

declare global {
  interface Window {
    __HOST_SERVICES__?: HostServices;
  }
}

export function installHostServices(): HostServices {
  if (window.__HOST_SERVICES__) return window.__HOST_SERVICES__;

  const listeners = new Map<EventName, Set<Handler<any>>>();
  const services: HostServices = {
    publish(event, payload) {
      listeners.get(event)?.forEach((handler) => handler(payload));
    },
    subscribe(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(handler);
      return () => listeners.get(event)?.delete(handler);
    }
  };

  window.__HOST_SERVICES__ = services;
  return services;
}
