import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../backend';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="font-serif text-xl text-muted-foreground">No products found in this category.</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
