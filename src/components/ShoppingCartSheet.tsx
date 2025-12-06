import { X, Plus, Minus, Trash2, Info } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import { Separator } from './ui/separator';
import { CartItem } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { storePolicy } from '../data/policies';
import { Alert, AlertDescription } from './ui/alert';

interface ShoppingCartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export function ShoppingCartSheet({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: ShoppingCartSheetProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= storePolicy.shipping.freeThreshold ? 0 : storePolicy.shipping.standardCost;
  const tax = subtotal * 0.083; // 8.3% AZ tax
  const total = subtotal + shipping + tax;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col" aria-label="Shopping cart">
        <SheetHeader>
          <SheetTitle>Shopping Cart ({items.length})</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-gray-500">Your cart is empty</p>
              <Button className="mt-4 bg-red-600 hover:bg-red-700" onClick={onClose}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b">
                  <ImageWithFallback 
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="line-clamp-2 text-sm">{item.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      ${item.price.toLocaleString()}
                    </p>
                    {item.mount && item.mount !== 'N/A' && (
                      <p className="text-xs text-gray-500">Mount: {item.mount}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-7 focus:ring-2 focus:ring-red-600"
                        onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="text-sm w-8 text-center" aria-label={`Quantity: ${item.quantity}`}>
                        {item.quantity}
                      </span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-7 focus:ring-2 focus:ring-red-600"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="size-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 ml-auto hover:bg-red-50 focus:ring-2 focus:ring-red-600"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 className="size-3 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3 py-4">
              {subtotal < storePolicy.shipping.freeThreshold && (
                <Alert className="bg-yellow-50 border-yellow-200">
                  <Info className="size-4 text-yellow-600" />
                  <AlertDescription className="text-sm text-yellow-800">
                    Add ${(storePolicy.shipping.freeThreshold - subtotal).toFixed(2)} more for free shipping!
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated Tax (AZ)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-xl">${total.toFixed(2)}</span>
              </div>
              
              <div className="text-xs text-gray-500 space-y-1">
                <p>• 30-day returns on all items</p>
                <p>• {storePolicy.warranty.new} on new items</p>
                <p>• {storePolicy.warranty.used} on used items</p>
              </div>

              <Button 
                className="w-full bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-red-600 focus:ring-offset-2" 
                size="lg"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onClose}
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
