import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ShieldCheck, CreditCard, Smartphone, Wallet, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import CheckoutStepIndicator from '../components/CheckoutStepIndicator';
import TrustBadges from '../components/TrustBadges';
import { useCart } from '../context/CartContext';

const STEPS = ['Contact', 'Address', 'Payment', 'Review'];

function getProductImage(item: { product?: { images: any[]; category: string } }): string {
  if (item.product?.images && item.product.images.length > 0) {
    return item.product.images[0].getDirectURL();
  }
  if (item.product?.category === 'Gift Packs') return '/assets/generated/product-gift-pack.dim_800x800.png';
  return '/assets/generated/product-classic-blend.dim_800x800.png';
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, totalItems } = useCart();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [address, setAddress] = useState({ line1: '', city: '', state: '', pincode: '', delivery: 'standard' });

  const shipping = subtotal > 49900 ? 0 : 4900;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-tea-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-tea-gold" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-3">Order Placed!</h1>
          <p className="text-muted-foreground mb-2">Thank you for your order, {contact.name || 'valued customer'}!</p>
          <p className="text-sm text-muted-foreground mb-8">
            You'll receive a confirmation email at {contact.email || 'your email'} shortly.
          </p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground hover:bg-tea-amber font-bold">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-tea-dark py-8 text-center">
        <h1 className="font-serif text-3xl font-bold text-tea-cream mb-4">Checkout</h1>
        <CheckoutStepIndicator currentStep={step} steps={STEPS} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">

            {/* Step 1: Contact */}
            {step === 1 && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-foreground">Contact Information</h2>
                <p className="text-sm text-muted-foreground">No account needed — checkout as guest</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Priya Sharma" value={contact.name} onChange={e => setContact({...contact, name: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 98765 43210" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="priya@example.com" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} />
                  </div>
                </div>
                <Button onClick={() => setStep(2)} className="w-full bg-primary text-primary-foreground hover:bg-tea-amber font-bold">
                  Continue to Address
                </Button>
              </div>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-foreground">Delivery Address</h2>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="line1">Address Line</Label>
                    <Input id="line1" placeholder="House/Flat No., Street, Area" value={address.line1} onChange={e => setAddress({...address, line1: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" placeholder="Mumbai" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" placeholder="Maharashtra" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pincode">PIN Code</Label>
                    <Input id="pincode" placeholder="400001" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Delivery Option</Label>
                    <RadioGroup value={address.delivery} onValueChange={v => setAddress({...address, delivery: v})} className="space-y-2">
                      <div className="flex items-center gap-3 border border-border rounded-lg p-3 cursor-pointer hover:border-primary/40 transition-colors">
                        <RadioGroupItem value="standard" id="standard" />
                        <Label htmlFor="standard" className="cursor-pointer flex-1">
                          <span className="font-semibold">Standard Delivery</span>
                          <span className="text-muted-foreground text-sm ml-2">3–5 days · Free above ₹499</span>
                        </Label>
                      </div>
                      <div className="flex items-center gap-3 border border-border rounded-lg p-3 cursor-pointer hover:border-primary/40 transition-colors">
                        <RadioGroupItem value="express" id="express" />
                        <Label htmlFor="express" className="cursor-pointer flex-1">
                          <span className="font-semibold">Express Delivery</span>
                          <span className="text-muted-foreground text-sm ml-2">1–2 days · ₹99</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                  <Button onClick={() => setStep(3)} className="flex-1 bg-primary text-primary-foreground hover:bg-tea-amber font-bold">
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-foreground">Payment Method</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  {[
                    { value: 'upi', icon: Smartphone, label: 'UPI', sub: 'Google Pay, PhonePe, Paytm' },
                    { value: 'card', icon: CreditCard, label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
                    { value: 'wallet', icon: Wallet, label: 'Wallet', sub: 'Paytm, Amazon Pay, Mobikwik' },
                  ].map(({ value, icon: Icon, label, sub }) => (
                    <div key={value} className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === value ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'}`}>
                      <RadioGroupItem value={value} id={value} />
                      <Icon className="w-5 h-5 text-primary shrink-0" />
                      <Label htmlFor={value} className="cursor-pointer flex-1">
                        <span className="font-semibold block">{label}</span>
                        <span className="text-muted-foreground text-xs">{sub}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="mt-4">
                  <TrustBadges />
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
                  <Button onClick={() => setStep(4)} className="flex-1 bg-primary text-primary-foreground hover:bg-tea-amber font-bold">
                    Review Order
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-5">
                <h2 className="font-serif text-xl font-bold text-foreground">Order Review</h2>

                {/* Items */}
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={item.productId} className="flex gap-3 items-center">
                      <img
                        src={getProductImage(item)}
                        alt={item.product?.name}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground line-clamp-1">{item.product?.name ?? `Product #${item.productId}`}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-sm text-foreground">
                        ₹{item.product ? (Number(item.product.price) / 100 * item.quantity).toFixed(0) : '—'}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Summary */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₹{(subtotal / 100).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${(shipping / 100).toFixed(0)}`}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-base text-foreground">
                    <span>Total</span>
                    <span>₹{(total / 100).toFixed(0)}</span>
                  </div>
                </div>

                <TrustBadges />

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(3)} className="flex-1">Back</Button>
                  <Button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-tea-amber font-bold"
                  >
                    <ShieldCheck className="w-4 h-4 mr-2" />
                    Place Order Securely
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-5 sticky top-24">
              <h3 className="font-serif font-bold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.slice(0, 3).map(item => (
                  <div key={item.productId} className="flex gap-2 items-center">
                    <img
                      src={getProductImage(item)}
                      alt={item.product?.name}
                      className="w-10 h-10 object-cover rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground line-clamp-1">{item.product?.name ?? `Product #${item.productId}`}</p>
                      <p className="text-xs text-muted-foreground">×{item.quantity}</p>
                    </div>
                  </div>
                ))}
                {items.length > 3 && (
                  <p className="text-xs text-muted-foreground">+{items.length - 3} more items</p>
                )}
              </div>
              <Separator className="mb-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{(subtotal / 100).toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-tea-gold font-semibold' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${(shipping / 100).toFixed(0)}`}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-foreground">
                  <span>Total</span>
                  <span>₹{(total / 100).toFixed(0)}</span>
                </div>
              </div>
              {subtotal < 49900 && (
                <p className="text-xs text-muted-foreground mt-3 bg-secondary/50 rounded p-2">
                  Add ₹{((49900 - subtotal) / 100).toFixed(0)} more for free shipping!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
