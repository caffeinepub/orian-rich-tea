import { usePersonalizedRecommendations, useBrowsingRecommendations } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface RecommendationsSectionProps {
  label: string;
  productId?: number;
}

export default function RecommendationsSection({ label, productId }: RecommendationsSectionProps) {
  const personalizedQuery = usePersonalizedRecommendations();
  const browsingQuery = useBrowsingRecommendations(productId ?? 0);

  const query = productId ? browsingQuery : personalizedQuery;
  const { data: products, isLoading } = query;

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-6">{label}</h2>
        {isLoading ? (
          <div className="flex gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-48 shrink-0 space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-4">
              {products.map(product => (
                <div key={product.id} className="w-52 shrink-0">
                  <ProductCard product={product} compact />
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : null}
      </div>
    </section>
  );
}
