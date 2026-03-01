import { Link } from '@tanstack/react-router';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../backend';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

function getProductImage(product: Product): string {
  if (product.images && product.images.length > 0) {
    return product.images[0].getDirectURL();
  }
  if (product.category === 'Gift Packs') return '/assets/generated/product-gift-pack.dim_800x800.png';
  return '/assets/generated/product-classic-blend.dim_800x800.png';
}

function formatPrice(price: bigint): string {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addItem, isAdding } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link
      to="/product/$productId"
      params={{ productId: String(product.id) }}
      className="group block bg-card rounded-lg overflow-hidden shadow-xs hover:shadow-tea transition-all duration-300 border border-border hover:border-tea-gold/30"
    >
      <div className="relative overflow-hidden aspect-square bg-secondary">
        <img
          src={getProductImage(product)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.featuredSection === 'Special Offers' && (
          <span className="absolute top-2 left-2 bg-tea-amber text-tea-light text-xs font-bold px-2 py-1 rounded">
            OFFER
          </span>
        )}
      </div>
      <div className={`p-4 ${compact ? 'p-3' : ''}`}>
        <div className="flex items-center gap-1 mb-1">
          {[1,2,3,4,5].map(i => (
            <Star key={i} className={`w-3 h-3 ${i <= 4 ? 'fill-tea-gold text-tea-gold' : 'text-muted-foreground'}`} />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(24)</span>
        </div>
        <h3 className="font-serif text-sm font-semibold text-foreground leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-1">{product.description}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-primary text-base">{formatPrice(product.price)}</span>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded hover:bg-tea-amber transition-colors disabled:opacity-60"
          >
            <ShoppingCart className="w-3 h-3" />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
}
