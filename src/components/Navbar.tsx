import { ShoppingCart, Search, Menu, Camera, User, Info, GitCompare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';
import logo from 'figma:asset/d8c9b366e4f17fc19f429ec214f89e4ba3f0b5ab.png';

interface NavbarProps {
  cartItemCount: number;
  compareCount: number;
  onCartClick: () => void;
  onCompareClick: () => void;
  onPoliciesClick: () => void;
  onSearchChange: (value: string) => void;
  searchValue: string;
  onNavigationFilter: (condition: 'new' | 'used' | 'all', category?: string) => void;
  onBrandFilter: (brand?: string) => void;
  onMountFilter: (mount?: string) => void;
  onProfileClick: () => void;
  onHomeClick: () => void;
}

export function Navbar({ 
  cartItemCount, 
  compareCount,
  onCartClick, 
  onCompareClick,
  onPoliciesClick,
  onSearchChange,
  searchValue,
  onNavigationFilter,
  onBrandFilter,
  onMountFilter,
  onProfileClick,
  onHomeClick,
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-gray-800">
      {/* Top bar with policies */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm text-gray-300">
            <div className="flex items-center gap-6">
              <button onClick={onPoliciesClick} className="flex items-center gap-1 hover:text-white transition-colors">
                <Info className="size-3" />
                <span>Free Shipping Over $200 • 30-Day Returns</span>
              </button>
            </div>
            <div className="hidden md:block text-gray-400">
              Tempe, Arizona • (480) 968-4451
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <button onClick={onHomeClick} className="flex items-center" aria-label="Tempe Camera Home">
            <img 
              src={logo} 
              alt="Tempe Camera" 
              className="h-12 w-auto"
            />
          </button>

          <NavigationMenu className="hidden lg:block">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white bg-transparent hover:bg-gray-900 focus:bg-gray-900 data-[state=open]:bg-gray-900">
                  Shop New
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <button 
                        onClick={() => onNavigationFilter('new', 'cameras')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Cameras</div>
                        <div className="text-sm text-gray-600">DSLRs & Mirrorless</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('new', 'lenses')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Lenses</div>
                        <div className="text-sm text-gray-600">All Mounts & Focal Lengths</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('new', 'accessories')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Accessories</div>
                        <div className="text-sm text-gray-600">Tripods, Bags & More</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('new', 'memory-cards')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Memory Cards</div>
                        <div className="text-sm text-gray-600">SD, CF, MicroSD</div>
                      </button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white bg-transparent hover:bg-gray-900 focus:bg-gray-900 data-[state=open]:bg-gray-900">
                  Shop Used
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <button 
                        onClick={() => onNavigationFilter('used', 'cameras')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Cameras</div>
                        <div className="text-sm text-gray-600">DSLRs & Mirrorless</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('used', 'lenses')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Lenses</div>
                        <div className="text-sm text-gray-600">All Mounts & Focal Lengths</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('used', 'accessories')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Accessories</div>
                        <div className="text-sm text-gray-600">Tripods, Bags & More</div>
                      </button>
                      <button 
                        onClick={() => onNavigationFilter('used', 'memory-cards')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        <div>Memory Cards</div>
                        <div className="text-sm text-gray-600">SD, CF, MicroSD</div>
                      </button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white bg-transparent hover:bg-gray-900 focus:bg-gray-900 data-[state=open]:bg-gray-900">
                  By Brand
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => onBrandFilter('Canon')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Canon
                      </button>
                      <button 
                        onClick={() => onBrandFilter('Nikon')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Nikon
                      </button>
                      <button 
                        onClick={() => onBrandFilter('Sony')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Sony
                      </button>
                      <button 
                        onClick={() => onBrandFilter('Fujifilm')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Fujifilm
                      </button>
                      <button 
                        onClick={() => onBrandFilter('SanDisk')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        SanDisk
                      </button>
                      <button 
                        onClick={() => onBrandFilter('Manfrotto')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Manfrotto
                      </button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white bg-transparent hover:bg-gray-900 focus:bg-gray-900 data-[state=open]:bg-gray-900">
                  By Mount
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => onMountFilter('Canon EF')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Canon EF
                      </button>
                      <button 
                        onClick={() => onMountFilter('Canon RF')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Canon RF
                      </button>
                      <button 
                        onClick={() => onMountFilter('Nikon F')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Nikon F
                      </button>
                      <button 
                        onClick={() => onMountFilter('Nikon Z')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Nikon Z
                      </button>
                      <button 
                        onClick={() => onMountFilter('Sony E')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Sony E
                      </button>
                      <button 
                        onClick={() => onMountFilter('Micro 4/3')}
                        className="block px-4 py-2 hover:bg-gray-100 rounded text-left"
                      >
                        Micro 4/3
                      </button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input 
                  placeholder="Search by product, brand, or mount..." 
                  className="pl-10 bg-gray-900 border-gray-700 text-white focus:border-red-600"
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label="Search products"
                />
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-white hover:text-red-600 hover:bg-gray-900"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative text-white hover:text-red-600 hover:bg-gray-900"
              onClick={onCompareClick}
              aria-label={`Compare products (${compareCount} selected)`}
            >
              <GitCompare className="size-5" />
              {compareCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 bg-red-600"
                  variant="default"
                >
                  {compareCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative text-white hover:text-red-600 hover:bg-gray-900"
              onClick={onProfileClick}
              aria-label="Account profile"
            >
              <User className="size-5" />
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="relative text-white hover:text-red-600 hover:bg-gray-900"
              onClick={onCartClick}
              aria-label={`Shopping cart (${cartItemCount} items)`}
            >
              <ShoppingCart className="size-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 bg-red-600"
                  variant="default"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}