// Background page: listens at the network layer for EVERY response from
// lumo.proton.me and scans each body for remaining_limits.
//
// StreamFilter contract: assigning an ondata listener means WE are
// responsible for forwarding data to the page via filter.write().
// Every chunk is written back unmodified, so the webapp receives its
// responses exactly as before - we only peek at the bytes in transit.

const LIMITS_RE = /"remaining_limits"\s*:\s*(\{[^}]*\})/;

const active = new Map(); // requestId -> { acc, url }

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
        // Skip heavy static assets we can't parse anyway
        if (/\.(js|css|png|jpg|svg|woff2?|wasm|map)(\?|$)/.test(details.url)) return {};
        if (typeof browser.webRequest.filterResponseData !== 'function') return {};
        try {
            const entry = { acc: '', url: details.url };
            active.set(details.requestId, entry);
            const filter = browser.webRequest.filterResponseData(details.requestId);
            const dec = new TextDecoder();
            filter.ondata = (event) => {
                // Forward the chunk to the page unmodified.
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
