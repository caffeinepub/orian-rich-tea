import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useFeaturedProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

interface FeaturedSectionProps {
  title: string;
  section: string;
  icon: string;
}

export default function FeaturedSection({ title, section, icon }: FeaturedSectionProps) {
  const { data: products, isLoading } = useFeaturedProducts(section);

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-sm text-primary hover:text-tea-amber font-semibold transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No products available in this section.</p>
        )}
      </div>
    </section>
  );
}
