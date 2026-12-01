import { appendRedirectParamToUrl } from './url';

export function appendRedirectParamFromCurrentLocationToUrl(url: string) {
    // The redirect parser treats a leading `//` as a host.
    const pathname = window.location.pathname.replace(/^\/{2,}/, '/');
    const currentPath = `${pathname}${window.location.search}${window.location.hash}`;
    return appendRedirectParamToUrl(url, currentPath);
}

export function assignUrlWithRedirectParamFromCurrentLocation(url: string, delayMs?: number) {
    if (delayMs === undefined) window.location.assign(appendRedirectParamFromCurrentLocationToUrl(url));
    else return setTimeout(() => window.location.assign(appendRedirectParamFromCurrentLocationToUrl(url)), delayMs);
}
