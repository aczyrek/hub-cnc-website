import { buttonClasses } from './Button';
import type { NavLink } from './Header';
export function StickyMobileCta({ href, label }: NavLink) {
  return (
    <div className="h-20 md:hidden">
      <div className="fixed inset-x-0 bottom-0 z-40 bg-surface-page px-5 py-3 shadow-sticky">
        <a className={`${buttonClasses('primary', 'large')} w-full`} href={href}>
          {label}
        </a>
      </div>
    </div>
  );
}
