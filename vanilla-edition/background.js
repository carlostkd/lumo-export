const LIMITS_RE = /"remaining_limits"\s*:\s*(\{[^}]*\})/;

const active = new Map();

const extract = (entry) => {
    const m = entry.acc.match(LIMITS_RE);
    if (m) {
        try {
            const limits = JSON.parse(m[1]);
            limits.capturedAt = new Date().toISOString();
            browser.storage.local.set({ lumoLimits: limits }).catch(() => {});
            return true;
        } catch (e) {}
    }
    return false;
};

browser.webRequest.onBeforeRequest.addListener(
    (details) => {
        if (/\.(js|css|png|jpg|svg|woff2?|wasm|map)(\?|$)/.test(details.url)) return {};
        if (typeof browser.webRequest.filterResponseData !== 'function') return {};
        try {
            const entry = { acc: '', url: details.url };
            active.set(details.requestId, entry);
            const filter = browser.webRequest.filterResponseData(details.requestId);
            const dec = new TextDecoder();
            filter.ondata = (event) => {
                filter.write(event.data);
                entry.acc += dec.decode(event.data, { stream: true });
                if (entry.acc.length > 300000) entry.acc = entry.acc.slice(-300000);
                extract(entry);
            };
            filter.onstop = () => {
                try { filter.disconnect(); } catch (e) {}
                active.delete(details.requestId);
            };
            filter.onerror = () => {
                active.delete(details.requestId);
            };
        } catch (e) {}
        return {};
    },
    { urls: ['https://lumo.proton.me/*'] },
    ['blocking']
);
