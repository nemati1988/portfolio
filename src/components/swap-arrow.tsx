import { IconArrowUpRight } from '@/components/ui';

export function SwapArrow({size=21}:{size?:number}) {
  return <><span className="arrow-original" aria-hidden="true"><IconArrowUpRight size={size}/></span><span className="arrow-replacement" aria-hidden="true"><IconArrowUpRight size={size}/></span></>;
}
