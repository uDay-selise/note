import { ListTodo, UserRound } from "lucide-react";

export const navItems = [
  { href: "/", labelKey: "nav.tasks", icon: ListTodo },
  { href: "/profile", labelKey: "nav.profile", icon: UserRound }
] as const;
