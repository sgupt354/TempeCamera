import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-black to-gray-900 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl">Premium Camera Equipment</h1>
            <p className="text-xl text-gray-300">
              New and certified pre-owned cameras, lenses, and accessories. 
              Quality gear for every photographer.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Shop New
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                Browse Used
              </Button>
            </div>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl">1000+</div>
                <div className="text-gray-400 text-sm">Products</div>
              </div>
              <div>
                <div className="text-3xl">98%</div>
                <div className="text-gray-400 text-sm">Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl">30 Day</div>
                <div className="text-gray-400 text-sm">Returns</div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1496598894108-068941485c21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYzNzkwMjMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Professional camera equipment"
              className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}