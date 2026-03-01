import { useNavigate } from '@tanstack/react-router';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

function getProductImage(item: { product?: { images: any[]; category: string } }): string {
  if (item.product?.images && item.product.images.length > 0) {
    return item.product.images[0].getDirectURL();
  }
  if (item.product?.category === 'Gift Packs') return '/assets/generated/product-gift-pack.dim_800x800.png';
  return '/assets/generated/product-classic-blend.dim_800x800.png';
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate({ to: '/checkout' });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-tea-dark/50 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm z-[70] bg-card shadow-tea-lg flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-lg font-bold text-foreground">
              Your Cart {totalItems > 0 && <span className="text-primary">({totalItems})</span>}
            </h2>
          </div>
          <button onClick={closeCart} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
            <p className="font-serif text-lg text-muted-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">Add some teas to get started!</p>
            <Button onClick={closeCart} variant="outline" className="mt-2">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.productId} className="flex gap-3 bg-secondary/30 rounded-lg p-3">
                    <img
                      src={getProductImage(item)}
                      alt={item.product?.name ?? 'Product'}
                      className="w-16 h-16 object-cover rounded-md shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-semibold text-foreground line-clamp-2 leading-snug">
                        {item.product?.name ?? `Product #${item.productId}`}
                      </p>
                      <p className="text-primary font-bold text-sm mt-1">
                        ₹{item.product
                          ? (Number(item.product.price) * item.quantity).toLocaleString('en-IN')
                          : '—'}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-6 h-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="p-5 border-t border-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground font-sans">Subtotal</span>
                <span className="font-bold text-foreground text-lg font-serif">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Shipping & taxes calculated at checkout</p>
              <Button
                onClick={handleCheckout}
                className="w-full bg-primary text-primary-foreground hover:bg-tea-amber font-bold py-3"
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
