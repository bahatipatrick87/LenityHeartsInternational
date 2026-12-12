import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";

export function ContactDetails() {
  const items = [
    {
      icon: Mail,
      label: "Email",
      tone: "bg-primary-soft text-primary",
      content: (
        <a href={`mailto:${site.email}`} className="text-[0.95rem] hover:text-primary min-[400px]:text-base">
          {/* Allow the address to wrap before "@" rather than mid-word on narrow phones. */}
          {site.email.split("@")[0]}
          <wbr />@{site.email.split("@")[1]}
        </a>
      ),
    },
    {
      icon: Phone,
      label: "Phone",
      tone: "bg-secondary-soft text-secondary",
      content: (
        <span className="flex flex-col">
          {site.phones.map((p) => (
            <a key={p.href} href={p.href} className="hover:text-secondary">
              {p.display}
            </a>
          ))}
        </span>
      ),
    },
    {
      icon: MapPin,
      label: "Where we work",
      tone: "bg-accent-soft text-accent",
      content: (
        <span className="block space-y-1.5">
          <span className="block">
            <span className="font-medium text-foreground">Community base:</span> {site.base.full}
          </span>
          <span className="block">
            <span className="font-medium text-foreground">Office:</span> {site.location}
          </span>
        </span>
      ),
    },
  ];

  return (
    <ul className="space-y-4">
      {items.map(({ icon: Icon, label, tone, content }) => (
        <li key={label} className="flex items-start gap-4 rounded-2xl border bg-card p-5">
          <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tone}`}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{label}</p>
            <div className="mt-1 text-muted-foreground">{content}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
