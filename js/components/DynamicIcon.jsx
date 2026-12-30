import React from 'react';
import {
  Globe2,
  TrendingUp,
  ShieldCheck,
  Ship,
  Network,
  Anchor,
  Briefcase,
  PackageCheck,
  FileCheck2,
  Headset,
  Calculator,
  Users,
  Megaphone,
  Laptop,
  Rocket,
  BookOpen,
  Globe,
  Compass,
  Award,
  Scale,
  Sparkles,
  Handshake,
  Sprout,
} from 'lucide-react';

const ICON_MAP = {
  Globe2,
  TrendingUp,
  ShieldCheck,
  Ship,
  Network,
  Anchor,
  Briefcase,
  PackageCheck,
  FileCheck2,
  Headset,
  Calculator,
  Users,
  Megaphone,
  Laptop,
  Rocket,
  BookOpen,
  Globe,
  Compass,
  Award,
  Scale,
  Sparkles,
  Handshake,
  Sprout,
};

export default function DynamicIcon({ name, className = 'w-5 h-5', strokeWidth = 1.8 }) {
  const IconComponent = ICON_MAP[name] || Ship;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
