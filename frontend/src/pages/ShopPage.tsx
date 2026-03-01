import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import FilterPanel, { FilterState } from '../components/FilterPanel';
import ProductGrid from '../components/ProductGrid';
import { useProductsByCategory } from '../hooks/useQueries';
import { Product } from '../backend';

const CATEGORIES = [
  { label: 'Classic Teas', value: 'Classic Teas' },
  { label: 'Premium Blends', value: 'Premium Blends' },
  { label: 'Gift Packs', value: 'Gift Packs' },
  { label: 'Combo Offers', value: 'Combo Offers' },
  { label: 'Tea Accessories', value: 'Tea Accessories' },
];

function CategoryProducts({ category, filters, sort }: { category: string; filters: FilterState; sort: string }) {
  const { data: products, isLoading } = useProductsByCategory(category);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-square rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  let filtered: Product[] = (products ?? []).filter(p => {
    const price = Number(p.price);
    return price >= filters.priceRange[0] && price <= filters.priceRange[1];
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  else if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  else if (sort === 'name') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return <ProductGrid products={filtered} />;
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].value);
  const [sort, setSort] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 10000],
    weights: [],
    popularity: [],
  });

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="bg-tea-dark py-12 text-center">
        <h1 className="font-serif text-4xl font-bold text-tea-cream mb-2">Our Tea Collection</h1>
        <p className="text-tea-cream/60 text-sm">Explore handpicked teas from India's finest estates</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <TabsList className="flex-wrap h-auto gap-1 bg-secondary/50 p-1">
              {CATEGORIES.map(cat => (
                <TabsTrigger key={cat.value} value={cat.value} className="text-xs sm:text-sm">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-40 h-9 text-sm">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Best Sellers</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name A–Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filter Sidebar */}
            {showFilters && (
              <aside className="w-56 shrink-0">
                <div className="bg-card rounded-xl border border-border p-5 sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif font-bold text-foreground">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="text-muted-foreground hover:text-foreground">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <FilterPanel filters={filters} onChange={setFilters} />
                </div>
              </aside>
            )}

            {/* Products */}
            <div className="flex-1 min-w-0">
              {CATEGORIES.map(cat => (
                <TabsContent key={cat.value} value={cat.value}>
                  <CategoryProducts category={cat.value} filters={filters} sort={sort} />
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
