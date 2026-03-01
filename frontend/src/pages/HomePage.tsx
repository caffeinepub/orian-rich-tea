import { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BenefitsStrip from '../components/BenefitsStrip';
import FeaturedSection from '../components/FeaturedSection';
import RecommendationsSection from '../components/RecommendationsSection';
import SocialFeedGrid from '../components/SocialFeedGrid';
import NewsletterPopup from '../components/NewsletterPopup';
import { useInitializeData } from '../hooks/useQueries';

export default function HomePage() {
  const { mutate: initialize } = useInitializeData();

  useEffect(() => {
    // Try to initialize data (will fail silently if already done)
    initialize();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/hero-tea-steam.dim_1920x1080.png"
          alt="Steam rising from a cup of rich golden tea"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in">
          <p className="text-tea-gold/80 text-sm tracking-[0.3em] uppercase mb-4 font-sans">
            Premium Indian Tea
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-tea-cream leading-tight mb-6">
            Taste the Richness.<br />
            <span className="text-tea-gold italic">Sip the Tradition.</span>
          </h1>
          <p className="text-tea-cream/70 text-lg mb-8 font-sans max-w-xl mx-auto">
            Handpicked from the finest estates of Assam and Darjeeling. Every cup tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button className="bg-tea-gold text-tea-dark hover:bg-tea-amber font-bold text-base px-8 py-3 h-auto rounded-none">
                Shop Now
              </Button>
            </Link>
            <Link to="/blog">
              <Button variant="outline" className="border-tea-cream/40 text-tea-cream hover:bg-tea-cream/10 font-semibold text-base px-8 py-3 h-auto rounded-none">
                Our Story
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-tea-cream/50 animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* Benefits Strip */}
      <BenefitsStrip />

      {/* Featured Sections */}
      <div className="bg-background">
        <FeaturedSection title="Best Sellers" section="Best Sellers" icon="🌿" />
        <div className="bg-secondary/20">
          <FeaturedSection title="Tea Gift Packs" section="Tea Gift Packs" icon="🎁" />
        </div>
        <FeaturedSection title="Customer Favorites" section="Customer Favorites" icon="⭐" />
        <div className="bg-secondary/20">
          <FeaturedSection title="Special Offers" section="Special Offers" icon="📦" />
        </div>
      </div>

      {/* Lifestyle Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="/assets/generated/lifestyle-pour.dim_1200x600.png"
          alt="Pouring golden tea"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-tea-dark/50 flex items-center justify-center">
          <div className="text-center text-tea-cream">
            <p className="font-serif text-3xl md:text-4xl font-bold mb-3">Every Sip, A Ritual.</p>
            <p className="text-tea-cream/70 text-sm">Discover the art of brewing with Orian Rich Tea</p>
          </div>
        </div>
      </section>

      {/* Personalized Recommendations */}
      <div className="bg-background">
        <RecommendationsSection label="Popular with customers like you" />
      </div>

      {/* Social Feed */}
      <SocialFeedGrid />

      {/* Newsletter Popup */}
      <NewsletterPopup />
    </div>
  );
}
