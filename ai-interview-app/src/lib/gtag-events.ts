// /lib/gtag-events.ts

export function gtagSendEvent(url: string) {
    if (typeof window === 'undefined' || !(window as any).gtag) return; // eslint-disable-line @typescript-eslint/no-explicit-any
  
    const callback = () => {
      if (typeof url === 'string') {
        window.location.href = url;
      }
    };
  
    (window as any).gtag('event', 'conversion_event_begin_checkout', { // eslint-disable-line @typescript-eslint/no-explicit-any
      event_callback: callback,
      event_timeout: 2000,
      // You can add more event parameters if needed
    });
  }