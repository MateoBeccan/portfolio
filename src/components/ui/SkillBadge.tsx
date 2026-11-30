import type { ReactNode } from "react";

export default function SkillBadge({ children, translate = "no" }: { children: ReactNode; translate?: "yes" | "no" }) {
  return <span className="skill-badge" translate={translate}>{children}</span>;
}
