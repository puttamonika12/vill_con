import type { ComplaintCategory } from '@/lib/types';
import {
  Droplets,
  Trash2,
  ZapOff,
  Biohazard,
  Signal,
  Grip,
  Waves,
  MoreHorizontal,
  type LucideProps,
} from 'lucide-react';
import type { FC } from 'react';

const iconMap: Record<ComplaintCategory, React.ElementType> = {
  'Drainage Block': Droplets,
  'Water Leakage': Waves,
  'Waste Dumping': Trash2,
  'Water Scarcity': Grip,
  'Electricity Shortage': ZapOff,
  'Poor Sanitation': Biohazard,
  'Network Issues': Signal,
  'Other': MoreHorizontal,
};

interface CategoryIconProps extends LucideProps {
  category: ComplaintCategory;
}

export const CategoryIcon: FC<CategoryIconProps> = ({ category, ...props }) => {
  const Icon = iconMap[category] || MoreHorizontal;
  return <Icon {...props} />;
};
