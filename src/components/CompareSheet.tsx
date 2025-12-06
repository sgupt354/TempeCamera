import { X } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import { Product } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

interface CompareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

const conditionLabels: Record<string, string> = {
  'new': 'New',
  'used-excellent': 'Used - Excellent',
  'used-good': 'Used - Good',
  'used-fair': 'Used - Fair',
};

export function CompareSheet({
  isOpen,
  onClose,
  products,
  onRemove,
  onAddToCart,
}: CompareSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Compare Products ({products.length})</SheetTitle>
        </SheetHeader>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <p className="text-gray-500">No products to compare</p>
            <p className="text-sm text-gray-400 mt-2">
              Click the checkbox on product cards to add them
            </p>
          </div>
        ) : (
          <div className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {products.map((product) => (
                <div key={product.id} className="border rounded-lg overflow-hidden relative">
                  <button
                    onClick={() => onRemove(product.id)}
                    className="absolute top-2 right-2 z-10 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
                    aria-label={`Remove ${product.name} from comparison`}
                  >
                    <X className="size-4" />
                  </button>
                  
                  <ImageWithFallback 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  <div className="p-4 space-y-2">
                    <div>
                      <div className="text-xs text-gray-500">{product.brand}</div>
                      <h4 className="line-clamp-2">{product.name}</h4>
                    </div>
                    
                    <div className="flex gap-2">
                      <Badge variant="outline">{conditionLabels[product.condition]}</Badge>
                      {product.mount && product.mount !== 'N/A' && (
                        <Badge variant="outline">{product.mount}</Badge>
                      )}
                    </div>
                    
                    <div className="text-xl">${product.price.toLocaleString()}</div>
                    
                    <Button
                      size="sm"
                      onClick={() => onAddToCart(product)}
                      disabled={!product.inStock}
                      className="w-full bg-red-600 hover:bg-red-700"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {products.length >= 2 && (
              <div className="border rounded-lg p-4">
                <h3 className="mb-4">Specifications Comparison</h3>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4 text-sm pb-2 border-b">
                    <div className="font-medium">Spec</div>
                    {products.slice(0, 2).map((product) => (
                      <div key={product.id} className="font-medium truncate">
                        {product.name.split(' ').slice(0, 2).join(' ')}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-gray-600">Price</div>
                    {products.slice(0, 2).map((product) => (
                      <div key={product.id}>${product.price}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-gray-600">Condition</div>
                    {products.slice(0, 2).map((product) => (
                      <div key={product.id}>{conditionLabels[product.condition]}</div>
                    ))}
                  </div>

                  {products[0].weight && (
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-gray-600">Weight</div>
                      {products.slice(0, 2).map((product) => (
                        <div key={product.id}>{product.weight || 'N/A'}</div>
                      ))}
                    </div>
                  )}

                  {products[0].batteryIncluded !== undefined && (
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-gray-600">Battery Included</div>
                      {products.slice(0, 2).map((product) => (
                        <div key={product.id}>
                          {product.batteryIncluded ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700">Yes</Badge>
                          ) : (
                            <span className="text-gray-400">No</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {products[0].mount && (
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-gray-600">Mount</div>
                      {products.slice(0, 2).map((product) => (
                        <div key={product.id}>{product.mount || 'N/A'}</div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-gray-600">Stock</div>
                    {products.slice(0, 2).map((product) => (
                      <div key={product.id}>
                        {product.inStock ? (
                          <Badge variant="outline" className="bg-green-50 text-green-700">In Stock</Badge>
                        ) : (
                          <Badge variant="destructive">Out of Stock</Badge>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-gray-600">Warranty</div>
                    {products.slice(0, 2).map((product) => (
                      <div key={product.id} className="text-xs">{product.warranty || 'N/A'}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
