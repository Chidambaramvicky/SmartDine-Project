import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Restaurant } from '@/data/restaurants';
import { useApp } from '@/contexts/AppContext';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(restaurant.id);

  const priceSymbol = '₹'.repeat(restaurant.priceRange);

  return (
    <Card className="overflow-hidden hover-lift bg-card border-border group">
      {/* Image Container */}
      <Link to={`/restaurant/${restaurant.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Price Badge */}
          <div className="absolute top-3 left-3">
            <Badge className="price-badge bg-card/90 backdrop-blur-sm">
              {priceSymbol}
            </Badge>
          </div>

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm hover:bg-card/95 rounded-full w-9 h-9"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(restaurant.id);
            }}
          >
            <Heart 
              className={`w-5 h-5 transition-colors ${isFavorite ? 'fill-accent text-accent' : 'text-muted-foreground'}`} 
            />
          </Button>

          {/* Rating & Time */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <Badge className="rating-badge bg-card/90 backdrop-blur-sm text-success">
              <Star className="w-3 h-3 fill-current" />
              <span>{restaurant.rating}</span>
              <span className="text-muted-foreground font-normal">({restaurant.reviewCount})</span>
            </Badge>
            <Badge className="bg-card/90 backdrop-blur-sm text-foreground">
              <Clock className="w-3 h-3 mr-1" />
              {restaurant.deliveryTime}
            </Badge>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/restaurant/${restaurant.id}`}>
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
          <MapPin className="w-3 h-3" />
          <span>{restaurant.distance} km</span>
          <span className="mx-1">•</span>
          <span>{restaurant.cuisine.join(', ')}</span>
        </div>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {restaurant.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {restaurant.tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="secondary" className="tag-chip text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default RestaurantCard;
