import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Slider } from './ui/slider';
import { Button } from './ui/button';
import { X } from 'lucide-react';
import { ProductCondition, MountType } from '../types/product';

interface FilterSidebarProps {
  selectedCondition: ProductCondition | 'all';
  onConditionChange: (condition: ProductCondition | 'all') => void;
  selectedCategories: string[];
  onCategoryChange: (category: string) => void;
  selectedMounts: MountType[];
  onMountChange: (mount: MountType) => void;
  selectedBrands: string[];
  onBrandChange: (brand: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  maxPrice: number;
  inStockOnly: boolean;
  onInStockOnlyChange: (value: boolean) => void;
  onClearFilters: () => void;
  activeFilterCount: number;
}

export function FilterSidebar({
  selectedCondition,
  onConditionChange,
  selectedCategories,
  onCategoryChange,
  selectedMounts,
  onMountChange,
  selectedBrands,
  onBrandChange,
  priceRange,
  onPriceRangeChange,
  maxPrice,
  inStockOnly,
  onInStockOnlyChange,
  onClearFilters,
  activeFilterCount,
}: FilterSidebarProps) {
  const categories = [
    { id: 'cameras', label: 'Cameras' },
    { id: 'lenses', label: 'Lenses' },
    { id: 'memory-cards', label: 'Memory Cards' },
    { id: 'tripods', label: 'Tripods' },
    { id: 'lighting', label: 'Lighting' },
  ];

  const mounts: MountType[] = ['Canon EF', 'Canon RF', 'Nikon F', 'Nikon Z', 'Sony E', 'Micro 4/3'];
  const brands = ['Canon', 'Nikon', 'Sony', 'Fujifilm', 'SanDisk', 'Manfrotto', 'Godox'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>Filters</h2>
        {activeFilterCount > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClearFilters}
            className="text-red-600 hover:text-red-700"
          >
            Clear All ({activeFilterCount})
          </Button>
        )}
      </div>

      {/* Availability */}
      <div>
        <h3 className="mb-3">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={onInStockOnlyChange}
          />
          <Label htmlFor="in-stock" className="cursor-pointer">
            In Stock Only
          </Label>
        </div>
      </div>

      <Separator />

      {/* Condition */}
      <div>
        <h3 className="mb-3">Condition</h3>
        <RadioGroup value={selectedCondition} onValueChange={onConditionChange}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="cursor-pointer">All Items</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="new" id="new" />
            <Label htmlFor="new" className="cursor-pointer">New</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="used-excellent" id="used-excellent" />
            <Label htmlFor="used-excellent" className="cursor-pointer">Used - Excellent</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="used-good" id="used-good" />
            <Label htmlFor="used-good" className="cursor-pointer">Used - Good</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="used-fair" id="used-fair" />
            <Label htmlFor="used-fair" className="cursor-pointer">Used - Fair</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h3 className="mb-3">Price Range</h3>
        <div className="space-y-4">
          <Slider
            min={0}
            max={maxPrice}
            step={50}
            value={priceRange}
            onValueChange={(value) => onPriceRangeChange(value as [number, number])}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Categories */}
      <div>
        <h3 className="mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => onCategoryChange(category.id)}
              />
              <Label 
                htmlFor={category.id}
                className="cursor-pointer"
              >
                {category.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Mount Type */}
      <div>
        <h3 className="mb-3">Mount Type</h3>
        <div className="space-y-2">
          {mounts.map((mount) => (
            <div key={mount} className="flex items-center space-x-2">
              <Checkbox
                id={mount}
                checked={selectedMounts.includes(mount)}
                onCheckedChange={() => onMountChange(mount)}
              />
              <Label 
                htmlFor={mount}
                className="cursor-pointer"
              >
                {mount}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Brand */}
      <div>
        <h3 className="mb-3">Brand</h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={brand}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => onBrandChange(brand)}
              />
              <Label 
                htmlFor={brand}
                className="cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
