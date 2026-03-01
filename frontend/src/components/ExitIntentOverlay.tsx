import { useState, useEffect } from 'react';
import { X, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SESSION_KEY = 'orian_exit_intent_dismissed';

export default function ExitIntentOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !sessionStorage.getItem(SESSION_KEY)) {
        setVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-tea-dark/70 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-card rounded-2xl shadow-tea-lg max-w-sm w-full p-8 border border-tea-gold/30 text-center">
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 bg-tea-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Tag className="w-7 h-7 text-tea-gold" />
        </div>

        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Wait!</h2>
        <p className="text-primary font-bold text-xl mb-2">Here's 15% OFF your first order.</p>
        <p className="text-muted-foreground text-sm mb-6">
          Use code <span className="font-bold text-foreground bg-secondary px-2 py-0.5 rounded">ORIAN15</span> at checkout.
        </p>

        <div className="space-y-2">
          <Button
            onClick={dismiss}
            className="w-full bg-primary text-primary-foreground hover:bg-tea-amber font-bold"
          >
            Claim My 15% OFF
          </Button>
          <button
            onClick={dismiss}
            className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
          >
            No thanks, I don't want a discount
          </button>
        </div>
      </div>
    </div>
  );
}
