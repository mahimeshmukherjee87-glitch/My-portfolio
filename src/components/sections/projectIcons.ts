import {
  Atom,
  Cloud,
  CodeXml,
  Coffee,
  Database,
  Layers,
  LockKeyhole,
  Mail,
  Network,
  PanelsTopLeft,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const technologyIcons: Record<string, LucideIcon> = {
  "React.js": Atom,
  "Redux Toolkit": Workflow,
  "TanStack Query": Network,
  "Node.js": ServerCog,
  "Express.js": ServerCog,
  MongoDB: Database,
  Mongoose: Database,
  "Tailwind CSS": PanelsTopLeft,
  JWT: ShieldCheck,
  bcrypt: LockKeyhole,
  Nodemailer: Mail,
  Cloudinary: Cloud,
  "OpenAI API": Sparkles,
  JavaScript: CodeXml,
  Java: Coffee,
};

export function getProjectTechnologyIcon(technology: string): LucideIcon {
  return technologyIcons[technology] ?? CodeXml;
}

export function getProjectArchitectureIcon(label: string): LucideIcon {
  const normalized = label.toLowerCase();
  if (normalized.includes("client")) return PanelsTopLeft;
  if (normalized.includes("external") || normalized.includes("media")) return Cloud;
  if (normalized.includes("identity")) return ShieldCheck;
  if (normalized.includes("notification")) return Mail;
  if (normalized.includes("data") || normalized.includes("persistence")) return Database;
  if (normalized.includes("api")) return ServerCog;
  if (normalized.includes("catalogue")) return Network;
  return Layers;
}
