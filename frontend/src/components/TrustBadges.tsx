import { ShieldCheck, Lock, CreditCard, Award } from 'lucide-react';

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {[
        { icon: ShieldCheck, label: 'PCI Compliant', sub: 'Secure checkout' },
        { icon: Lock, label: 'SSL Secured', sub: '256-bit encryption' },
        { icon: CreditCard, label: 'Safe Payments', sub: 'Multiple options' },
        { icon: Award, label: 'Trusted Brand', sub: '10,000+ customers' },
      ].map(({ icon: Icon, label, sub }) => (
        <div key={label} className="flex items-center gap-2 bg-secondary/50 rounded-lg px-3 py-2 border border-border">
          <Icon className="w-4 h-4 text-primary shrink-0" />
          <div>
            <p className="text-xs font-bold text-foreground leading-none">{label}</p>
            <p className="text-xs text-muted-foreground leading-none mt-0.5">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
