import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import AIChat from '@/components/AIChat';
import SurpriseMe from '@/components/SurpriseMe';
import RestaurantCard from '@/components/RestaurantCard';
// import LocationPrompt from '@/components/LocationPrompt';
import { restaurants } from '@/data/restaurants';
import { useApp } from '@/contexts/AppContext';

const Index = () => {
  const { isLocationEnabled } = useApp();
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);

  useEffect(() => {
    // Show location prompt after a delay if not already enabled
    if (!isLocationEnabled) {
      const timer = setTimeout(() => {
        setShowLocationPrompt(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isLocationEnabled]);

  const featuredRestaurants = restaurants.slice(0, 6);
  const topRated = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />
{/*       
      {showLocationPrompt && !isLocationEnabled && (
        <LocationPrompt onClose={() => setShowLocationPrompt(false)} />
      )} */}

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-foreground">
                Hungry? Just{' '}
                <span className="text-gradient">describe</span>{' '}
                what you want
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Tell us your cravings in plain English. Our AI understands "something cheesy" or "comfort food after a rough day" and finds the perfect spot.
              </p>
            </div>

            <SurpriseMe />

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">16+</p>
                <p className="text-sm text-muted-foreground">Restaurants</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">4.5</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">20min</p>
                <p className="text-sm text-muted-foreground">Avg Delivery</p>
              </div>
            </div>
          </div>

          {/* Right Column - AI Chat */}
          <div className="lg:pl-8">
            <AIChat />
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Popular Near You</h2>
            <p className="text-muted-foreground mt-1">Discover the most loved spots in your area</p>
          </div>
          <Link to="/restaurants">
            <Button variant="ghost" className="gap-2 hover:bg-secondary">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* Top Rated Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Top Rated</h2>
            <p className="text-muted-foreground mt-1">Highest rated restaurants by our users</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRated.map((restaurant, index) => (
            <Link 
              key={restaurant.id} 
              to={`/restaurant/${restaurant.id}`}
              className="group"
            >
              <div className="relative h-40 rounded-2xl overflow-hidden hover-lift">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-gold text-foreground font-bold">
                    #{index + 1}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-semibold text-primary-foreground truncate">{restaurant.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="rating-badge bg-card/90 text-success text-xs">
                      <Star className="w-3 h-3 fill-current" />
                      {restaurant.rating}
                    </Badge>
                    <span className="text-xs text-primary-foreground/80">
                      {restaurant.cuisine[0]}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12 mb-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary to-accent p-8 lg:p-12">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl lg:text-4xl font-bold text-primary-foreground">
              Book a Table & Dine In
            </h2>
            <p className="mt-3 text-primary-foreground/90">
              Reserve your table at your favorite restaurant. Pre-book and enjoy a seamless dining experience!
            </p>
            <Link to="/restaurants">
              <Button 
                size="lg" 
                variant="secondary"
                className="mt-6 gap-2 bg-card text-foreground hover:bg-card/90"
              >
                <MapPin className="w-4 h-4" />
                Explore Restaurants
              </Button>
            </Link>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
          <div className="absolute right-20 top-10 w-32 h-32 bg-primary-foreground/5 rounded-full blur-2xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gradient">SmartDine</span>
              <span className="text-muted-foreground">© 2024</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
