import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CANONICAL_HOST = 'yourwallet.io';

// Hosts that must permanently redirect to the canonical domain so visitors
// never see an alternate domain in the address bar.
const REDIRECT_HOSTS = new Set(['yourwallet.tr', 'www.yourwallet.tr']);

export function middleware(request: NextRequest) {
  const hostHeader = request.headers.get('host');

  if (!hostHeader) {
    return NextResponse.next();
  }

  // Strip any port (e.g. reverse proxies like XAMPP) before matching.
  const hostname = hostHeader.split(':')[0].trim().toLowerCase();

  if (REDIRECT_HOSTS.has(hostname)) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    url.port = '';
    // 308: permanent redirect (SEO passes link equity) while preserving method.
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}
