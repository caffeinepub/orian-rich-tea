import { useState, useEffect } from 'react';
import { X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const SESSION_KEY = 'orian_newsletter_dismissed';

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(dismiss, 2000);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-tea-dark/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-card rounded-2xl shadow-tea-lg max-w-md w-full p-8 border border-tea-gold/20">
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-tea-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-7 h-7 text-tea-gold" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
            Join the Orian Tea Club
          </h2>
          <p className="text-primary font-bold text-lg">Get 10% OFF + Exclusive Offers!</p>
          <p className="text-muted-foreground text-sm mt-1">
            Be the first to know about new blends, seasonal offers, and brewing tips.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-4">
            <p className="text-primary font-semibold font-serif text-lg">🍃 Welcome to the club!</p>
            <p className="text-muted-foreground text-sm mt-1">Check your inbox for your discount code.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="border-border focus:border-tea-gold/50"
            />
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-tea-amber font-bold">
              Subscribe & Get 10% OFF
            </Button>
            <button
              type="button"
              onClick={dismiss}
              className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              No thanks, I'll pay full price
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
