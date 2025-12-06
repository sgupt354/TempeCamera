import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Product } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingCart, Star, Package, RotateCcw, Shield, Truck, Info } from 'lucide-react';
import { storePolicy } from '../data/policies';
import { Alert, AlertDescription } from './ui/alert';

interface ProductDetailDialogProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const conditionLabels: Record<string, string> = {
  'new': 'New',
  'used-excellent': 'Used - Excellent',
  'used-good': 'Used - Good',
  'used-fair': 'Used - Fair',
};

export function ProductDetailDialog({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: ProductDetailDialogProps) {
  if (!product) return null;

  const isUsed = product.condition !== 'new';
  const shippingCost = product.price >= storePolicy.shipping.freeThreshold 
    ? 0 
    : storePolicy.shipping.standardCost;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl pr-8">{product.name}</DialogTitle>
              <p className="text-sm text-gray-500 mt-1">{product.brand}</p>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <Badge variant={product.condition === 'new' ? 'default' : 'secondary'}>
                {conditionLabels[product.condition]}
              </Badge>
              {!product.inStock && (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
              {product.inStock && product.stockCount && product.stockCount <= 5 && (
                <Badge variant="outline" className="bg-yellow-50 border-yellow-600 text-yellow-800">
                  Only {product.stockCount} left
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8 mt-4">
          {/* Left column - Image */}
          <div>
            <ImageWithFallback 
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg border"
            />
          </div>

          {/* Right column - Details */}
          <div className="space-y-6">
            {/* Price */}
            <div>
              <div className="flex items-baseline gap-3">
                <div className="text-4xl">${product.price.toLocaleString()}</div>
                {product.originalPrice && (
                  <div className="text-xl text-gray-500 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </div>
                )}
              </div>
              {product.originalPrice && (
                <p className="text-sm text-green-600 mt-1">
                  Save ${(product.originalPrice - product.price).toLocaleString()}
                </p>
              )}
            </div>

            {/* Key Info Badges */}
            <div className="flex flex-wrap gap-2">
              {product.mount && product.mount !== 'N/A' && (
                <Badge variant="outline" className="text-sm">
                  Mount: {product.mount}
                </Badge>
              )}
              {product.weight && (
                <Badge variant="outline" className="text-sm">
                  Weight: {product.weight}
                </Badge>
              )}
              {product.batteryIncluded && (
                <Badge variant="outline" className="text-sm bg-green-50 text-green-700 border-green-300">
                  Battery Included
                </Badge>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-2">Description</h3>
              <p className="text-sm text-gray-700">{product.description}</p>
            </div>

            {/* Professional Review */}
            {product.professionalReview && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm mb-2">Professional Review</h4>
                <p className="text-sm text-gray-700 italic">
                  {product.professionalReview}
                </p>
              </div>
            )}

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="size-5 fill-yellow-400 text-yellow-400" />
                  <span>{product.rating}</span>
                </div>
                {product.reviews && (
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                )}
              </div>
            )}

            {/* Add to Cart */}
            <Button 
              size="lg"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              disabled={!product.inStock}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              <ShoppingCart className="size-5 mr-2" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </div>
        </div>

        <Separator className="my-6" />

        {/* IMPORTANT: Shipping, Returns, and Warranty Info - Prominently Displayed */}
        <div className="bg-gray-50 border rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="size-5 text-red-600" />
            <h3>Important Purchase Information</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Shipping */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-red-100 p-2 rounded">
                  <Truck className="size-4 text-red-600" />
                </div>
                <h4 className="text-sm">Shipping</h4>
              </div>
              <div className="text-sm space-y-1 ml-10">
                {shippingCost === 0 ? (
                  <p className="text-green-600">
                    <strong>FREE Standard Shipping</strong>
                  </p>
                ) : (
                  <>
                    <p>
                      <strong>${shippingCost.toFixed(2)}</strong> Standard Shipping
                    </p>
                    <p className="text-xs text-gray-600">
                      Free shipping on orders over ${storePolicy.shipping.freeThreshold}
                    </p>
                  </>
                )}
                <p className="text-xs text-gray-600">
                  Estimated delivery: {storePolicy.shipping.estimatedDays}
                </p>
              </div>
            </div>

            {/* Returns */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-red-100 p-2 rounded">
                  <RotateCcw className="size-4 text-red-600" />
                </div>
                <h4 className="text-sm">Returns</h4>
              </div>
              <div className="text-sm space-y-1 ml-10">
                <p>
                  <strong>{storePolicy.returns.window}-Day Return Window</strong>
                </p>
                <p className="text-xs text-gray-600">
                  No restocking fee
                </p>
                <p className="text-xs text-gray-600">
                  Must be in original condition
                </p>
              </div>
            </div>

            {/* Warranty */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-red-100 p-2 rounded">
                  <Shield className="size-4 text-red-600" />
                </div>
                <h4 className="text-sm">Warranty</h4>
              </div>
              <div className="text-sm space-y-1 ml-10">
                <p>
                  <strong>{isUsed ? 'Used Item' : 'New Item'}</strong>
                </p>
                <p className="text-xs text-gray-600">
                  {product.warranty || (isUsed ? storePolicy.warranty.used : storePolicy.warranty.new)}
                </p>
              </div>
            </div>
          </div>

          <Alert className="mt-4 bg-blue-50 border-blue-200">
            <Info className="size-4 text-blue-600" />
            <AlertDescription className="text-sm text-blue-800">
              All costs including shipping and tax will be calculated before payment during checkout.
            </AlertDescription>
          </Alert>
        </div>

        <Separator className="my-6" />

        {/* Specifications */}
        <div>
          <h3 className="mb-4">Specifications</h3>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">{key}</span>
                <span className="text-sm">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
