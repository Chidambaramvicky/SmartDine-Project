import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/Navbar';
import RestaurantCard from '@/components/RestaurantCard';
import { restaurants, cuisineTypes } from '@/data/restaurants';

const Restaurants = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [priceFilters, setPriceFilters] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<'rating' | 'distance' | 'time'>('rating');

  const filteredRestaurants = useMemo(() => {
    let filtered = [...restaurants];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(query) ||
        r.cuisine.some(c => c.toLowerCase().includes(query)) ||
        r.tags.some(t => t.toLowerCase().includes(query)) ||
        r.menu.some(m => m.name.toLowerCase().includes(query))
      );
    }

    // Cuisine filter
    if (selectedCuisine !== 'All') {
      filtered = filtered.filter(r => 
        r.cuisine.some(c => c.toLowerCase().includes(selectedCuisine.toLowerCase()))
      );
    }

    // Price filter
    if (priceFilters.length > 0) {
      filtered = filtered.filter(r => priceFilters.includes(r.priceRange));
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        filtered.sort((a, b) => a.distance - b.distance);
        break;
      case 'time':
        filtered.sort((a, b) => {
          const aTime = parseInt(a.deliveryTime.split('-')[0]);
          const bTime = parseInt(b.deliveryTime.split('-')[0]);
          return aTime - bTime;
        });
        break;
    }

    return filtered;
  }, [searchQuery, selectedCuisine, priceFilters, sortBy]);

  const togglePriceFilter = (price: number) => {
    setPriceFilters(prev => 
      prev.includes(price) 
        ? prev.filter(p => p !== price)
        : [...prev, price]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCuisine('All');
    setPriceFilters([]);
    setSortBy('rating');
  };

  const hasActiveFilters = searchQuery || selectedCuisine !== 'All' || priceFilters.length > 0;

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search restaurants or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 input-styled text-base"
            />
            {searchQuery && (
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={() => setSearchQuery('')}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Filters Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="h-12 gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">More Filters</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                {/* Price Range */}
                <div>
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {[1, 2, 3].map(price => (
                      <div key={price} className="flex items-center gap-2">
                        <Checkbox 
                          id={`price-${price}`}
                          checked={priceFilters.includes(price)}
                          onCheckedChange={() => togglePriceFilter(price)}
                        />
                        <Label htmlFor={`price-${price}`} className="cursor-pointer">
                          {'₹'.repeat(price)} - {price === 1 ? 'Budget' : price === 2 ? 'Moderate' : 'Premium'}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sort By */}
                <div>
                  <h4 className="font-medium mb-3">Sort By</h4>
                  <div className="space-y-2">
                    {[
                      { value: 'rating', label: 'Highest Rated' },
                      { value: 'distance', label: 'Nearest First' },
                      { value: 'time', label: 'Fastest Delivery' },
                    ].map(option => (
                      <div key={option.value} className="flex items-center gap-2">
                        <Checkbox 
                          id={`sort-${option.value}`}
                          checked={sortBy === option.value}
                          onCheckedChange={() => setSortBy(option.value as any)}
                        />
                        <Label htmlFor={`sort-${option.value}`} className="cursor-pointer">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {hasActiveFilters && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">
                    Clear All Filters
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Cuisine Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {cuisineTypes.map(cuisine => (
            <Button
              key={cuisine}
              variant={selectedCuisine === cuisine ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCuisine(cuisine)}
              className={`shrink-0 ${selectedCuisine === cuisine ? 'btn-primary-gradient' : ''}`}
            >
              {cuisine}
            </Button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-muted-foreground mb-6">
          Showing <span className="font-semibold text-foreground">{filteredRestaurants.length}</span> restaurants
        </p>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl font-medium text-muted-foreground">No restaurants found</p>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
