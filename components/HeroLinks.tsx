import { FileText, Linkedin, Mail } from 'lucide-react';

const links = [
  { label: 'Resume', href: 'https://docs.google.com/document/d/1gLM75D9JQrzzoJa5HI1I2e3mks1qd_DHFUjUwPR-czA/edit?usp=sharing', icon: FileText, external: true },
  { label: 'Email', href: 'mailto:raniakha@usc.edu', icon: Mail, external: false },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raniakhan/', icon: Linkedin, external: true },
];

export function HeroLinks() {
  return (
    <div className="hero-links">
      {links.map(({ label, href, icon: Icon, external }) => (
        <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
