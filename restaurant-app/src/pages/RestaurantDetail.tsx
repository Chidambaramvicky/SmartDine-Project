import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, MapPin, Heart, Plus, Minus, Calendar, Users, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import { getRestaurantById, MenuItem } from '@/data/restaurants';
import { useApp } from '@/contexts/AppContext';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { favorites, toggleFavorite, addToCart, cart, updateCartQuantity } = useApp();
  
  const restaurant = getRestaurantById(id || '');

  if (!restaurant) {
    return (
      <div className="min-h-screen gradient-bg">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Restaurant not found</h1>
          <Link to="/restaurants">
            <Button className="mt-4">Back to Restaurants</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(restaurant.id);
  const priceSymbol = '₹'.repeat(restaurant.priceRange);

  // Group menu by category
  const menuByCategory = restaurant.menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const getItemQuantity = (itemId: string) => {
    const cartItem = cart.find(c => c.menuItem.id === itemId);
    return cartItem?.quantity || 0;
  };

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item, restaurant);
    toast({
      title: 'Added to cart',
      description: `${item.name} has been added to your cart`,
    });
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        
        {/* Back Button */}
        <Button 
          variant="ghost" 
          size="icon"
          className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm hover:bg-card"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        {/* Favorite Button */}
        <Button 
          variant="ghost" 
          size="icon"
          className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm hover:bg-card"
          onClick={() => toggleFavorite(restaurant.id)}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-accent text-accent' : ''}`} />
        </Button>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <Badge className="rating-badge bg-card/90 text-success">
                <Star className="w-3 h-3 fill-current" />
                {restaurant.rating} ({restaurant.reviewCount})
              </Badge>
              <Badge className="bg-card/90 text-foreground">
                <Clock className="w-3 h-3 mr-1" />
                {restaurant.deliveryTime}
              </Badge>
              <Badge className="bg-card/90 text-foreground">
                <MapPin className="w-3 h-3 mr-1" />
                {restaurant.distance} km
              </Badge>
              <Badge className="bg-card/90 text-foreground">
                {priceSymbol}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Menu */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden bg-card">
              <Tabs defaultValue="menu" className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto p-0">
                  <TabsTrigger 
                    value="menu" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                  >
                    Menu
                  </TabsTrigger>
                  <TabsTrigger 
                    value="info" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                  >
                    Info
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="menu" className="p-6 space-y-8">
                  {Object.entries(menuByCategory).map(([category, items]) => (
                    <div key={category}>
                      <h3 className="text-lg font-semibold text-foreground mb-4">{category}</h3>
                      <div className="space-y-4">
                        {items.map(item => (
                          <div 
                            key={item.id}
                            className="flex items-start justify-between p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className={`w-3 h-3 rounded-sm border-2 ${item.isVeg ? 'border-success' : 'border-destructive'}`}>
                                  <span className={`block w-1.5 h-1.5 m-0.5 rounded-full ${item.isVeg ? 'bg-success' : 'bg-destructive'}`} />
                                </span>
                                <h4 className="font-medium text-foreground">{item.name}</h4>
                                {item.isPopular && (
                                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                              <p className="text-base font-semibold text-foreground mt-2">₹{item.price}</p>
                            </div>
                            
                            <div className="ml-4">
                              {getItemQuantity(item.id) > 0 ? (
                                <div className="flex items-center gap-2 bg-primary text-primary-foreground rounded-lg p-1">
                                <Button 
                                  size="icon" 
                                  variant="ghost"
                                  className="h-7 w-7 hover:bg-primary-foreground/20"
                                  onClick={() => {
                                    updateCartQuantity(item.id, getItemQuantity(item.id) - 1);
                                    }}
                                  >
                                    <Minus className="w-4 h-4" />
                                  </Button>
                                  <span className="w-6 text-center font-medium">
                                    {getItemQuantity(item.id)}
                                  </span>
                                  <Button 
                                    size="icon" 
                                    variant="ghost"
                                    className="h-7 w-7 hover:bg-primary-foreground/20"
                                    onClick={() => handleAddToCart(item)}
                                  >
                                    <Plus className="w-4 h-4" />
                                  </Button>
                                </div>
                              ) : (
                                <Button 
                                  variant="outline"
                                  size="sm"
                                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                                  onClick={() => handleAddToCart(item)}
                                >
                                  Add
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="info" className="p-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">About</h3>
                      <p className="text-muted-foreground">{restaurant.description}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Cuisine</h3>
                      <div className="flex flex-wrap gap-2">
                        {restaurant.cuisine.map(c => (
                          <Badge key={c} variant="secondary">{c}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Address</h3>
                      <p className="text-muted-foreground">{restaurant.address}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {restaurant.tags.map(tag => (
                          <Badge key={tag} variant="outline">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Column - Booking Card */}
          <div className="space-y-6">
            <Card className="p-6 glass-card sticky top-24">
              <h3 className="text-xl font-bold text-foreground mb-4">Book a Table</h3>
              <p className="text-muted-foreground mb-6">
                Reserve your spot and enjoy dining at {restaurant.name}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Select Date & Time</p>
                    <p className="text-xs text-muted-foreground">Choose your preferred slot</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Number of Guests</p>
                    <p className="text-xs text-muted-foreground">Tell us how many people</p>
                  </div>
                </div>
              </div>

              <Link to={`/booking/${restaurant.id}`}>
                <Button className="w-full mt-6 btn-primary-gradient gap-2">
                  <Calendar className="w-4 h-4" />
                  Reserve Table
                </Button>
              </Link>
            </Card>

            {/* Cart Preview */}
            {cart.length > 0 && (
              <Card className="p-4 bg-card border-primary/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {cart.reduce((sum, item) => sum + item.quantity, 0)} items in cart
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ₹{cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0)}
                      </p>
                    </div>
                  </div>
                  <Link to="/cart">
                    <Button size="sm" className="btn-primary-gradient">
                      View Cart
                    </Button>
                  </Link>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
