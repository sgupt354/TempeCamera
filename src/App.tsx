import { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Breadcrumbs } from './components/Breadcrumbs';
import { ProductCard } from './components/ProductCard';
import { FilterSidebar } from './components/FilterSidebar';
import { FilterChips } from './components/FilterChips';
import { ShoppingCartSheet } from './components/ShoppingCartSheet';
import { CompareSheet } from './components/CompareSheet';
import { PoliciesDialog } from './components/PoliciesDialog';
import { CheckoutDialog } from './components/CheckoutDialog';
import { ProfileDialog } from './components/ProfileDialog';
import { ProductDetailDialog } from './components/ProductDetailDialog';
import { products } from './data/products';
import { Product, CartItem, ProductCondition, MountType } from './types/product';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [searchValue, setSearchValue] = useState('');
  const [selectedCondition, setSelectedCondition] = useState<ProductCondition | 'all'>('all');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMounts, setSelectedMounts] = useState<MountType[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showOnlyUsed, setShowOnlyUsed] = useState(false);
  
  const maxPrice = Math.max(...products.map((p) => p.price));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Search filter
      if (searchValue) {
        const search = searchValue.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(search) ||
          product.brand.toLowerCase().includes(search) ||
          product.mount?.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Condition filter
      const matchesCondition =
        selectedCondition === 'all' || product.condition === selectedCondition;
      
      // Used filter
      const matchesUsedFilter =
        selectedCondition === 'all' || product.condition !== 'new';
      
      // Category filter
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      
      // Mount filter
      const matchesMount =
        selectedMounts.length === 0 || 
        (product.mount && selectedMounts.includes(product.mount));
      
      // Brand filter
      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      
      // Price filter
      const matchesPrice = 
        product.price >= priceRange[0] && product.price <= priceRange[1];
      
      // Stock filter
      const matchesStock = !inStockOnly || product.inStock;

      return matchesCondition && matchesUsedFilter && matchesCategory && matchesMount && 
             matchesBrand && matchesPrice && matchesStock;
    });
  }, [searchValue, selectedCondition, selectedCategories, selectedMounts, 
      selectedBrands, priceRange, inStockOnly, maxPrice]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        toast.success(`Updated ${product.name}`, {
          description: `Quantity increased to ${existing.quantity + 1}`,
        });
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      toast.success('Added to cart', {
        description: product.name,
        action: {
          label: 'View Cart',
          onClick: () => setIsCartOpen(true),
        },
      });
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    const item = cartItems.find((i) => i.id === productId);
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    if (item) {
      toast.info('Removed from cart', {
        description: item.name,
      });
    }
  };

  const handleCompareToggle = (product: Product) => {
    setCompareProducts((prev) => {
      const isInCompare = prev.find((p) => p.id === product.id);
      if (isInCompare) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        if (prev.length >= 4) {
          toast.error('Maximum 4 products', {
            description: 'Remove a product before adding another',
          });
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleMountChange = (mount: MountType) => {
    setSelectedMounts((prev) =>
      prev.includes(mount)
        ? prev.filter((m) => m !== mount)
        : [...prev, mount]
    );
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };

  const handleNavigationFilter = (condition: 'new' | 'used' | 'all', category?: string) => {
    // Clear existing filters first for a clean start
    setSearchValue('');
    
    // Set condition filter based on navigation
    if (condition === 'new') {
      setSelectedCondition('new');
    } else if (condition === 'used') {
      // For used, we need to show all used conditions (excellent, good, fair)
      // So we set a flag or handle this differently
      // For now, let's set to 'all' and filter only the category
      setSelectedCondition('all');
    } else {
      setSelectedCondition('all');
    }
    
    // Set category filter if provided
    if (category) {
      setSelectedCategories([category]);
    } else {
      setSelectedCategories([]);
    }
    
    // Clear other filters for cleaner UX
    setSelectedMounts([]);
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    
    // For used items, also set condition filter to show only used items
    if (condition === 'used') {
      // We'll need to modify the filter logic to handle "any used condition"
      // For now, let's use a different approach
    }
  };

  const handleBrandFilter = (brand: string) => {
    setSearchValue('');
    setSelectedCondition('all');
    setSelectedCategories([]);
    setSelectedMounts([]);
    setSelectedBrands([brand]);
    setPriceRange([0, maxPrice]);
    setInStockOnly(false);
    setShowOnlyUsed(false);
  };

  const handleMountFilter = (mount: MountType) => {
    setSearchValue('');
    setSelectedCondition('all');
    setSelectedCategories([]);
    setSelectedMounts([mount]);
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setInStockOnly(false);
    setShowOnlyUsed(false);
  };

  const handleHomeClick = () => {
    // Reset all filters to show all products
    setSearchValue('');
    setSelectedCondition('all');
    setSelectedCategories([]);
    setSelectedMounts([]);
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setInStockOnly(false);
    setShowOnlyUsed(false);
  };

  const handleClearFilters = () => {
    setSelectedCondition('all');
    setSelectedCategories([]);
    setSelectedMounts([]);
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setInStockOnly(false);
    setSearchValue('');
    setShowOnlyUsed(false);
  };

  const activeFilterCount = 
    (selectedCondition !== 'all' ? 1 : 0) +
    (showOnlyUsed ? 1 : 0) +
    selectedCategories.length +
    selectedMounts.length +
    selectedBrands.length +
    (priceRange[0] !== 0 || priceRange[1] !== maxPrice ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchValue ? 1 : 0);

  const filterChips = useMemo(() => {
    const chips: Array<{ id: string; label: string; onRemove: () => void }> = [];
    
    if (searchValue) {
      chips.push({
        id: 'search',
        label: `Search: "${searchValue}"`,
        onRemove: () => setSearchValue(''),
      });
    }

    if (selectedCondition !== 'all') {
      chips.push({
        id: 'condition',
        label: `Condition: ${selectedCondition}`,
        onRemove: () => setSelectedCondition('all'),
      });
    }

    if (inStockOnly) {
      chips.push({
        id: 'stock',
        label: 'In Stock Only',
        onRemove: () => setInStockOnly(false),
      });
    }

    if (showOnlyUsed) {
      chips.push({
        id: 'used-only',
        label: 'Used Items Only',
        onRemove: () => setShowOnlyUsed(false),
      });
    }

    selectedCategories.forEach((cat) => {
      chips.push({
        id: `cat-${cat}`,
        label: cat.replace('-', ' '),
        onRemove: () => handleCategoryChange(cat),
      });
    });

    selectedMounts.forEach((mount) => {
      chips.push({
        id: `mount-${mount}`,
        label: mount,
        onRemove: () => handleMountChange(mount),
      });
    });

    selectedBrands.forEach((brand) => {
      chips.push({
        id: `brand-${brand}`,
        label: brand,
        onRemove: () => handleBrandChange(brand),
      });
    });

    if (priceRange[0] !== 0 || priceRange[1] !== maxPrice) {
      chips.push({
        id: 'price',
        label: `$${priceRange[0]} - $${priceRange[1]}`,
        onRemove: () => setPriceRange([0, maxPrice]),
      });
    }

    return chips;
  }, [searchValue, selectedCondition, selectedCategories, selectedMounts, 
      selectedBrands, priceRange, inStockOnly, maxPrice]);

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      
      <Navbar 
        cartItemCount={totalCartItems} 
        compareCount={compareProducts.length}
        onCartClick={() => setIsCartOpen(true)}
        onCompareClick={() => setIsCompareOpen(true)}
        onPoliciesClick={() => setIsPoliciesOpen(true)}
        onSearchChange={setSearchValue}
        searchValue={searchValue}
        onNavigationFilter={handleNavigationFilter}
        onBrandFilter={handleBrandFilter}
        onMountFilter={handleMountFilter}
        onProfileClick={() => setIsProfileOpen(true)}
        onHomeClick={handleHomeClick}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'Shop All' }]} />

        <div className="flex flex-col lg:flex-row gap-8 mt-4">
          {/* Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg border sticky top-24">
              <FilterSidebar
                selectedCondition={selectedCondition}
                onConditionChange={setSelectedCondition}
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
                selectedMounts={selectedMounts}
                onMountChange={handleMountChange}
                selectedBrands={selectedBrands}
                onBrandChange={handleBrandChange}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                maxPrice={maxPrice}
                inStockOnly={inStockOnly}
                onInStockOnlyChange={setInStockOnly}
                onClearFilters={handleClearFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h1>{filteredProducts.length} Products</h1>
            </div>

            <FilterChips chips={filterChips} onClearAll={handleClearFilters} />
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onCompareToggle={handleCompareToggle}
                  isInCompare={compareProducts.some((p) => p.id === product.id)}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg border">
                <p className="text-gray-500 mb-4">No products found matching your filters.</p>
                <button 
                  onClick={handleClearFilters}
                  className="text-red-600 hover:text-red-700 underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Shopping Cart */}
      <ShoppingCartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Compare Sheet */}
      <CompareSheet
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        products={compareProducts}
        onRemove={(id) => setCompareProducts((prev) => prev.filter((p) => p.id !== id))}
        onAddToCart={handleAddToCart}
      />

      {/* Policies Dialog */}
      <PoliciesDialog
        isOpen={isPoliciesOpen}
        onClose={() => setIsPoliciesOpen(false)}
      />

      {/* Checkout Dialog */}
      <CheckoutDialog
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
      />

      {/* Profile Dialog */}
      <ProfileDialog
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Product Detail Dialog */}
      <ProductDetailDialog
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}