import { Leaf, Truck, ShieldCheck, RotateCcw } from 'lucide-react';

const benefits = [
  { icon: Leaf, label: 'Premium handpicked tea', desc: 'Sourced from finest estates' },
  { icon: Truck, label: 'Fast delivery across India', desc: 'Delivered in 2–5 business days' },
  { icon: ShieldCheck, label: 'Secure payments', desc: '100% safe & encrypted' },
  { icon: RotateCcw, label: 'Easy returns', desc: '7-day hassle-free returns' },
];

export default function BenefitsStrip() {
  return (
    <section className="bg-tea-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center text-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-tea-gold/10 border border-tea-gold/20 flex items-center justify-center group-hover:bg-tea-gold/20 transition-colors">
                <Icon className="w-5 h-5 text-tea-gold" />
              </div>
              <div>
                <p className="font-semibold text-tea-cream text-sm leading-snug">{label}</p>
                <p className="text-tea-cream/50 text-xs mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
