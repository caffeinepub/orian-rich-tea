import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, Calendar, Clock, Leaf } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useBlogPost } from '../hooks/useQueries';

const blogCovers: Record<number, string> = {
  1: '/assets/generated/blog-benefits.dim_800x400.png',
  2: '/assets/generated/blog-brew.dim_800x400.png',
  3: '/assets/generated/blog-pairing.dim_800x400.png',
};

const blogFullContent: Record<number, string[]> = {
  1: [
    'Rich tea is more than just a comforting beverage — it\'s a powerhouse of health benefits that have been celebrated for centuries across India and beyond.',
    '**Antioxidant Rich** — Rich tea contains high levels of polyphenols and catechins, powerful antioxidants that help protect your cells from damage caused by free radicals. Regular consumption has been linked to reduced risk of chronic diseases.',
    '**Boosts Mental Alertness** — The natural caffeine in rich tea, combined with the amino acid L-theanine, creates a unique synergy that improves focus, alertness, and cognitive performance without the jittery side effects of coffee.',
    '**Supports Digestive Health** — Traditional Ayurvedic wisdom has long recognized tea\'s role in supporting digestion. The tannins in rich tea help soothe the digestive tract and can reduce inflammation.',
    '**Heart Health** — Studies suggest that regular tea consumption may help lower LDL cholesterol levels and reduce the risk of cardiovascular disease. The flavonoids in tea support healthy blood vessel function.',
    '**Immune System Support** — Rich tea contains compounds that have antimicrobial properties, helping to strengthen your immune system and fight off common infections.',
    'Start your day with a cup of Orian Rich Tea and experience these benefits firsthand!',
  ],
  2: [
    'Brewing the perfect cup of tea is both an art and a science. Follow these steps to unlock the full potential of your Orian Rich Tea.',
    '**Step 1: Choose Quality Water** — Always use fresh, filtered water. The mineral content of your water significantly affects the taste of your tea. Avoid distilled water as it can make tea taste flat.',
    '**Step 2: Heat to the Right Temperature** — For rich black teas, bring water to a full boil at 95–100°C. Green teas prefer cooler water at 75–85°C to avoid bitterness. Using the right temperature is crucial.',
    '**Step 3: Measure Your Tea** — Use approximately 1 teaspoon (2–3g) of loose leaf tea per 200ml of water. Adjust to your taste preference — more tea for a stronger brew, less for a lighter cup.',
    '**Step 4: Steep with Patience** — Pour the hot water over the tea leaves and steep for 3–4 minutes for black tea. Avoid over-steeping as it can introduce bitterness. Use a timer for consistency.',
    '**Step 5: Strain and Serve** — Remove the tea leaves promptly after steeping. Pour into a pre-warmed cup to maintain temperature. Add milk, sugar, or honey to taste.',
    '**Pro Tip** — For the best chai experience, simmer your Orian Rich Tea directly in a mixture of water and milk with cardamom, ginger, and cinnamon for 5 minutes. Strain and sweeten to taste.',
  ],
  3: [
    'Tea is one of the most versatile beverages in the world, and pairing it with the right foods can elevate both the tea and the food to new heights.',
    '**Classic Biscuits & Cookies** — The bold, malty flavour of Orian Rich Tea pairs beautifully with buttery shortbread, digestive biscuits, or Marie biscuits. The slight sweetness of the biscuit complements the tea\'s natural astringency.',
    '**Spiced Snacks** — Masala chai and spiced teas pair wonderfully with samosas, pakoras, and other fried snacks. The spices in the tea echo the flavours in the food, creating a harmonious combination.',
    '**Dried Fruits & Nuts** — Premium Assam teas pair elegantly with dried apricots, figs, and almonds. The fruity notes in the tea are enhanced by the natural sweetness of dried fruits.',
    '**Cheese Pairings** — Darjeeling\'s floral, muscatel notes pair surprisingly well with mild cheeses like paneer or fresh cottage cheese. The delicate flavour of the tea doesn\'t overpower the cheese.',
    '**Chocolate** — Dark chocolate with 70%+ cocoa content is a match made in heaven with robust black teas. The bitterness of the chocolate and the tannins in the tea create a complex, satisfying pairing.',
    '**Sandwiches & Light Bites** — Afternoon tea wouldn\'t be complete without finger sandwiches. Cucumber, cream cheese, or egg salad sandwiches pair perfectly with a light, aromatic blend.',
    'Experiment with these pairings and discover your own favourite combinations. The world of tea pairing is as vast and exciting as the world of wine pairing!',
  ],
};

export default function BlogPostPage() {
  const { postId } = useParams({ from: '/blog/$postId' });
  const id = parseInt(postId, 10);
  const { data: post, isLoading, error } = useBlogPost(id);

  const coverSrc = post?.coverImage
    ? post.coverImage.getDirectURL()
    : (blogCovers[id] ?? blogCovers[1]);

  const contentParagraphs = blogFullContent[id] ?? (post ? [post.content] : []);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="aspect-[2/1] rounded-xl w-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="font-serif text-2xl text-muted-foreground">Post not found.</p>
        <Link to="/blog" className="text-primary hover:underline mt-4 inline-block">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Image */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={coverSrc}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-tea-dark/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-tea-cream/70 hover:text-tea-cream text-sm mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Journal
            </Link>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-tea-cream leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>March 2026</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>5 min read</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium">Orian Tea Journal</span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5">
          {contentParagraphs.map((para, i) => {
            const isBold = para.startsWith('**');
            if (isBold) {
              const colonIdx = para.indexOf('**', 2);
              const heading = para.slice(2, colonIdx);
              const rest = para.slice(colonIdx + 2).replace(/^[\s—–-]+/, '');
              return (
                <div key={i} className="bg-secondary/30 rounded-lg p-5 border-l-4 border-primary">
                  <p className="font-serif font-bold text-foreground text-base mb-1">{heading}</p>
                  {rest && <p className="text-muted-foreground leading-relaxed text-sm">{rest}</p>}
                </div>
              );
            }
            return (
              <p key={i} className="text-foreground leading-relaxed">
                {para}
              </p>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 bg-tea-dark rounded-2xl p-8 text-center">
          <Leaf className="w-8 h-8 text-tea-gold mx-auto mb-3" />
          <h3 className="font-serif text-2xl font-bold text-tea-cream mb-2">
            Ready to experience Orian Rich Tea?
          </h3>
          <p className="text-tea-cream/60 text-sm mb-5">
            Shop our premium collection and taste the difference.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-tea-gold text-tea-dark font-bold px-8 py-3 rounded hover:bg-tea-amber transition-colors"
          >
            Shop Now
          </Link>
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-tea-amber font-semibold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to The Orian Tea Journal
          </Link>
        </div>
      </div>
    </div>
  );
}
