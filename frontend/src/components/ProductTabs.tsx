import { Star } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Product } from '../backend';

interface ProductTabsProps {
  product: Product;
}

const mockReviews = [
  { name: 'Priya S.', rating: 5, text: 'Absolutely love this tea! The aroma is incredible and the taste is so rich and smooth. Will definitely order again.' },
  { name: 'Rahul M.', rating: 4, text: 'Great quality tea. The packaging is beautiful and the flavor is authentic. Perfect for morning chai.' },
  { name: 'Anita K.', rating: 5, text: 'Best tea I\'ve ever had. The freshness is unmatched. Highly recommend to all tea lovers!' },
];

export default function ProductTabs({ product }: ProductTabsProps) {
  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="w-full justify-start bg-secondary/50 rounded-lg p-1 h-auto flex-wrap gap-1">
        <TabsTrigger value="description" className="font-sans text-sm">📝 Description</TabsTrigger>
        <TabsTrigger value="taste" className="font-sans text-sm">☕ Taste Profile</TabsTrigger>
        <TabsTrigger value="shipping" className="font-sans text-sm">📦 Shipping & Returns</TabsTrigger>
        <TabsTrigger value="reviews" className="font-sans text-sm">⭐ Reviews</TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="mt-6 prose prose-sm max-w-none">
        <h3 className="font-serif text-lg font-bold text-foreground mb-3">About This Tea</h3>
        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Origin</p>
            <p className="font-semibold text-foreground text-sm">Assam, India</p>
          </div>
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Harvest</p>
            <p className="font-semibold text-foreground text-sm">Second Flush, 2024</p>
          </div>
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Grade</p>
            <p className="font-semibold text-foreground text-sm">TGFOP (Tippy Golden)</p>
          </div>
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Caffeine</p>
            <p className="font-semibold text-foreground text-sm">Medium–High</p>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="taste" className="mt-6">
        <h3 className="font-serif text-lg font-bold text-foreground mb-4">Taste Profile</h3>
        <div className="space-y-4">
          {[
            { label: 'Aroma', value: 85, desc: 'Rich malty notes with hints of honey and dried fruit' },
            { label: 'Flavor Depth', value: 90, desc: 'Bold, full-bodied with a smooth, lingering finish' },
            { label: 'Body', value: 80, desc: 'Medium to full body, perfect for milk tea' },
            { label: 'Astringency', value: 60, desc: 'Mild astringency, pleasant and balanced' },
          ].map(({ label, value, desc }) => (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-sm text-foreground">{label}</span>
                <span className="text-xs text-muted-foreground">{value}/100</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-tea-gold rounded-full transition-all"
                  style={{ width: `${value}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 bg-secondary/40 rounded-lg p-4">
          <p className="text-sm font-semibold text-foreground mb-2">Brewing Suggestion</p>
          <p className="text-sm text-muted-foreground">Use 1 tsp per cup (200ml) at 95°C for 3–4 minutes. Add milk and sugar to taste.</p>
        </div>
      </TabsContent>

      <TabsContent value="shipping" className="mt-6">
        <h3 className="font-serif text-lg font-bold text-foreground mb-4">Shipping & Returns</h3>
        <div className="space-y-4 text-sm text-muted-foreground">
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="font-semibold text-foreground mb-2">🚚 Delivery</p>
            <ul className="space-y-1 list-disc list-inside">
              <li>Standard delivery: 3–5 business days across India</li>
              <li>Express delivery: 1–2 business days (select cities)</li>
              <li>Free shipping on orders above ₹499</li>
            </ul>
          </div>
          <div className="bg-secondary/40 rounded-lg p-4">
            <p className="font-semibold text-foreground mb-2">↩️ Returns</p>
            <ul className="space-y-1 list-disc list-inside">
              <li>7-day hassle-free return policy</li>
              <li>Full refund for damaged or incorrect items</li>
              <li>Contact support within 7 days of delivery</li>
            </ul>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="reviews" className="mt-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="text-center">
            <p className="font-serif text-4xl font-bold text-foreground">4.7</p>
            <div className="flex gap-0.5 justify-center my-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'fill-tea-gold text-tea-gold' : 'text-muted-foreground'}`} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Based on 47 reviews</p>
          </div>
          <div className="flex-1 space-y-1">
            {[5,4,3,2,1].map(stars => (
              <div key={stars} className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-3">{stars}</span>
                <Star className="w-3 h-3 fill-tea-gold text-tea-gold" />
                <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-tea-gold rounded-full"
                    style={{ width: stars === 5 ? '65%' : stars === 4 ? '25%' : stars === 3 ? '7%' : '3%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {mockReviews.map((review, i) => (
            <div key={i} className="bg-secondary/40 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-sm text-foreground">{review.name}</p>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-tea-gold text-tea-gold' : 'text-muted-foreground'}`} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{review.text}</p>
            </div>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
