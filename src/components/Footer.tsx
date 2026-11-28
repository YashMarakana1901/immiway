import { siteConfig } from "@/config/site"; 

export default function Footer() {
  const { name, agent, contact } = siteConfig;

  return (
    <footer className="bg-slate-900 p-8 text-sm text-white">
      <p className="text-lg font-semibold">{name}</p>
      <p>{agent.name} | MARN: {agent.marn}</p>
      <p>{contact.address}</p>
      <p><a href={contact.phoneLink}>{contact.phone}</a></p>
      <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      <p className="mt-4">© {new Date().getFullYear()} {name}</p>
    </footer>
  );
}