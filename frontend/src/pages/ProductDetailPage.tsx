import { useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { ShoppingCart, Heart, Star, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import ImageGallery from '../components/ImageGallery';
import QuantitySelector from '../components/QuantitySelector';
import ProductTabs from '../components/ProductTabs';
import RecommendationsSection from '../components/RecommendationsSection';
import ProductCard from '../components/ProductCard';
import { useProduct, useBrowsingRecommendations } from '../hooks/useQueries';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const id = parseInt(productId, 10);
  const { data: product, isLoading, error } = useProduct(id);
  const { data: recommendations } = useBrowsingRecommendations(id);
  const { addItem, isAdding } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    if (!product) return;
    await addItem(product, quantity);
  };

  const images = product?.images?.map(img => img.getDirectURL()) ?? [];

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="font-serif text-2xl text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="text-primary hover:underline mt-4 inline-block">Browse all products</Link>
      </div>
    );
  }

  const priceNum = Number(product.price);
  const originalPrice = Math.round(priceNum * 1.2);

  return (
    <div className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div>
            <ImageGallery images={images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            <div>
              <Badge variant="secondary" className="mb-2 text-xs">{product.category}</Badge>
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'fill-tea-gold text-tea-gold' : 'text-muted-foreground'}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">4.7 (47 reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-primary">
                ₹{priceNum.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
              <Badge className="bg-tea-gold/20 text-tea-brown border-tea-gold/30 text-xs">Save 20%</Badge>
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/40 rounded-lg p-3">
              <Package className="w-4 h-4 text-primary shrink-0" />
              <span>In stock · Ships within 24 hours</span>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-foreground">Quantity:</span>
                <QuantitySelector value={quantity} onChange={setQuantity} />
              </div>

              {/* Desktop Add to Cart */}
              <div className="hidden md:flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-tea-amber font-bold py-3 h-auto text-base"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {isAdding ? 'Adding...' : 'Add to Cart'}
                </Button>
                <Button variant="outline" size="icon" className="h-auto py-3 px-3">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              {['Free shipping above ₹499', '7-day easy returns', 'Authentic & fresh', 'Secure checkout'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-tea-gold shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14">
          <ProductTabs product={product} />
        </div>

        {/* Frequently Bought Together */}
        {recommendations && recommendations.length > 0 && (
          <div className="mt-14">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Frequently Bought Together</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recommendations.slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* You May Also Like */}
        <RecommendationsSection label="You May Also Like" productId={id} />
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border p-4 shadow-tea-lg">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full bg-primary text-primary-foreground hover:bg-tea-amber font-bold py-3 h-auto text-base"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          {isAdding ? 'Adding...' : `Add to Cart — ₹${(priceNum * quantity).toLocaleString('en-IN')}`}
        </Button>
      </div>
    </div>
  );
}
