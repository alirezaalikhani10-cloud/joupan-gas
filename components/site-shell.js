import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { SiteMotion } from './site-motion';

export function SiteShell({ locale, children }) {
  return (
    <>
      <SiteHeader locale={locale} />
      <SiteMotion><main id="main-content">{children}</main></SiteMotion>
      <SiteFooter locale={locale} />
    </>
  );
}
