import {
  Presentation,
  PenTool,
  FileText,
  BookOpen,
  Briefcase,
  Sparkles,
  Layers,
  Award,
  Globe,
  ClipboardList,
} from 'lucide-react';

export const CATEGORY_ICONS = {
  Presentation: { label: 'Presentation', Icon: Presentation },
  PenTool: { label: 'Writing & Editorial', Icon: PenTool },
  FileText: { label: 'Documentation', Icon: FileText },
  BookOpen: { label: 'Research & Guides', Icon: BookOpen },
  Briefcase: { label: 'Business & Corporate', Icon: Briefcase },
  Sparkles: { label: 'Creative Copy', Icon: Sparkles },
  Layers: { label: 'Structured Decks', Icon: Layers },
  Award: { label: 'Premium Proposals', Icon: Award },
  Globe: { label: 'Web & SEO', Icon: Globe },
  ClipboardList: { label: 'Reports & SOPs', Icon: ClipboardList },
};

export function getCategoryIconComponent(iconName) {
  return CATEGORY_ICONS[iconName]?.Icon || FileText;
}

