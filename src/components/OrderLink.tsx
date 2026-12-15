import { ArrowLeft } from 'lucide-react';
import { SALES_PAGE_URL, trackCheckout } from '../utils';
import { useSelectedPackage } from '../packages';

// HYP opens with one unit selected. Bundle shoppers need the handoff instructions.
export function OrderLink({ className, compact, onClick }: {
  className: string;
  compact?: boolean;
  onClick?: () => void;
}) {
  const { selected } = useSelectedPackage();
  const solo = selected.quantity === 1;
  return <a className={className} href={solo ? SALES_PAGE_URL : '/#order-summary'}
    onClick={() => {
      onClick?.();
      if (solo) trackCheckout(selected.price);
    }}>
    <span>הזמינו{!compact && <> ב־<bdi dir="ltr">₪{selected.price}</bdi></>}</span>
    <ArrowLeft size={18} aria-hidden="true" />
  </a>;
}
