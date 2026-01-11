import { LucideIcon } from 'lucide-react';

export interface Section {
  title: string;
  content: string;
  image?: string;
  points?: string[];
}

export interface TrainingUnit {
  id: string;
  title: string;
  shortDescription: string;
  icon: LucideIcon;
  color: string;
  sections: Section[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}