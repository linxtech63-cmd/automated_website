import {
  BadgeDollarSign,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Compass,
  Construction,
  Droplets,
  Factory,
  FileSpreadsheet,
  FileText,
  Gauge,
  Hammer,
  HardHat,
  Headphones,
  Home,
  Layers,
  LockKeyhole,
  Mail,
  MapPin,
  MessageSquare,
  Paintbrush,
  Phone,
  Ruler,
  SearchCheck,
  Send,
  ShieldCheck,
  Star,
  UploadCloud,
  Users,
  Wind,
  Wrench,
  Zap,
  type LucideIcon
} from "lucide-react";

import type { IconName } from "@/lib/content";
import { cn } from "@/lib/utils";

export const iconMap: Record<IconName, LucideIcon> = {
  badgeDollar: BadgeDollarSign,
  briefcase: BriefcaseBusiness,
  building: Building2,
  calculator: Calculator,
  calendar: CalendarClock,
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  clock: Clock3,
  compass: Compass,
  construction: Construction,
  droplets: Droplets,
  factory: Factory,
  fileSpreadsheet: FileSpreadsheet,
  fileText: FileText,
  gauge: Gauge,
  hammer: Hammer,
  hardHat: HardHat,
  headphones: Headphones,
  home: Home,
  layers: Layers,
  lock: LockKeyhole,
  mail: Mail,
  mapPin: MapPin,
  message: MessageSquare,
  paintbrush: Paintbrush,
  phone: Phone,
  ruler: Ruler,
  searchCheck: SearchCheck,
  send: Send,
  shield: ShieldCheck,
  star: Star,
  upload: UploadCloud,
  users: Users,
  wind: Wind,
  wrench: Wrench,
  zap: Zap
};

type IconBoxProps = {
  name: IconName;
  className?: string;
  iconClassName?: string;
};

export function IconBox({ name, className, iconClassName }: IconBoxProps) {
  const Icon = iconMap[name];

  return (
    <span className={cn("inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700", className)}>
      <Icon className={cn("h-6 w-6", iconClassName)} aria-hidden="true" />
    </span>
  );
}
