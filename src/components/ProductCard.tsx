import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { ShoppingCart, Star, GitCompare, Check } from 'lucide-react';
import { Product } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onCompareToggle: (product: Product) => void;
  isInCompare: boolean;
  onViewDetails: (product: Product) => void;
}

const conditionLabels: Record<string, string> = {
  'new': 'New',
  'used-excellent': 'Used - Excellent',
  'used-good': 'Used - Good',
  'used-fair': 'Used - Fair',
};

export function ProductCard({ product, onAddToCart, onCompareToggle, isInCompare, onViewDetails }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow relative group">
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <Checkbox
          checked={isInCompare}
          onCheckedChange={() => onCompareToggle(product)}
          className="bg-white"
          aria-label={`Compare ${product.name}`}
        />
        <span className="text-xs text-white bg-black/70 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Compare
        </span>
      </div>

      <div className="relative">
        <button onClick={() => onViewDetails(product)} className="w-full text-left">
          <ImageWithFallback 
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover"
          />
        </button>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <Button
            size="icon"
            variant="secondary"
            onClick={() => onCompareToggle(product)}
            className={`bg-white hover:bg-gray-100 ${isInCompare ? 'ring-2 ring-red-600' : ''}`}
            title={isInCompare ? 'Remove from compare' : 'Add to compare'}
          >
            {isInCompare ? (
              <Check className="size-4 text-red-600" />
            ) : (
              <GitCompare className="size-4" />
            )}
          </Button>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <button onClick={() => onViewDetails(product)} className="w-full text-left">
          <div className="text-xs text-gray-500 mb-1">{product.brand}</div>
          <h3 className="line-clamp-2 min-h-[3rem]">{product.name}</h3>
          
          {/* Key specs badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {product.mount && product.mount !== 'N/A' && (
              <Badge variant="outline" className="text-xs">
                {product.mount}
              </Badge>
            )}
            {product.weight && (
              <Badge variant="outline" className="text-xs">
                {product.weight}
              </Badge>
            )}
            {product.batteryIncluded && (
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-300">
                Battery Included
              </Badge>
            )}
          </div>
        </button>

        {product.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{product.rating}</span>
            </div>
            {product.reviews && (
              <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
            )}
          </div>
        )}

        {!product.rating && product.professionalReview && (
          <div className="text-xs text-gray-600 italic line-clamp-2">
            {product.professionalReview.split(':')[0]}: ★★★★½
          </div>
        )}

        <div className="pt-2 space-y-2">
          <div className="flex items-baseline gap-2">
            <div className="text-2xl">${product.price.toLocaleString()}</div>
            {product.originalPrice && (
              <div className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>
          
          <Button 
            size="sm"
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className="w-full bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="size-4 mr-2" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </Card>
  );
}