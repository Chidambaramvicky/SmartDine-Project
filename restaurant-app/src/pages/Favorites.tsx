import { Link } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import RestaurantCard from '@/components/RestaurantCard';
import { restaurants } from '@/data/restaurants';
import { useApp } from '@/contexts/AppContext';

const Favorites = () => {
  const { favorites, toggleFavorite } = useApp();

  const favoriteRestaurants = restaurants.filter(r => favorites.includes(r.id));

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Favorites</h1>
        <p className="text-muted-foreground mb-8">Your saved restaurants</p>

        {favoriteRestaurants.length === 0 ? (
          <Card className="p-12 text-center bg-card">
            <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Favorites Yet</h2>
            <p className="text-muted-foreground mb-6">
              Start exploring and save your favorite restaurants here!
            </p>
            <Link to="/restaurants">
              <Button className="btn-primary-gradient">Browse Restaurants</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
