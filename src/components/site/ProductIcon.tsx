import {
  Captions, MessageCircle, Gpu, ListCollapse, ShieldCheck, Languages,
  Film, Library, UserRoundCheck, CloudOff, EyeOff, Cpu, WifiOff,
  Mic, Scale, Newspaper, GraduationCap, Lock, Archive,
} from "lucide-react";

const icons = {
  "Auto transcription": Captions,
  "AI search & Q&A": MessageCircle,
  "GPU-accelerated": Gpu,
  Summarisation: ListCollapse,
  "Offline & private": ShieldCheck,
  Multilingual: Languages,
  "Smart video player": Film,
  "Playlist & library": Library,
  "Account required": UserRoundCheck,
  "No uploads": CloudOff,
  "No telemetry": EyeOff,
  "Private processing": EyeOff,
  CUDA: Gpu,
  VULKAN: Gpu,
  "CPU fallback": Cpu,
  "100% offline": WifiOff,
  "Local AI processing": WifiOff,
  "Private by default": ShieldCheck,
  "Hardware aware": Cpu,
  "Research interviews": Mic,
  "Legal review": Scale,
  "Newsroom material": Newspaper,
  "Lecture capture": GraduationCap,
  "NDA teams": Lock,
  "Archive footage": Archive,
};

export function ProductIcon({ name, className = "" }: { name: string | undefined; className?: string }) {
  if (!name) return null;
  const Icon = icons[name as keyof typeof icons];
  if (!Icon) return null;
  return <Icon aria-hidden="true" strokeWidth={1.5} className={`h-7 w-7 shrink-0 text-primary ${className}`} />;
}
