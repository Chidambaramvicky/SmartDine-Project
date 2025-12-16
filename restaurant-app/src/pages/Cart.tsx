import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import { useApp } from '@/contexts/AppContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;

  // Group cart items by restaurant
  const cartByRestaurant = cart.reduce((acc, item) => {
    const restaurantId = item.restaurant.id;
    if (!acc[restaurantId]) {
      acc[restaurantId] = {
        restaurant: item.restaurant,
        items: []
      };
    }
    acc[restaurantId].items.push(item);
    return acc;
  }, {} as Record<string, { restaurant: typeof cart[0]['restaurant']; items: typeof cart }>);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen gradient-bg">
        <Navbar />
        <div className="container mx-auto px-4 py-20">
          <Card className="p-12 text-center bg-card max-w-md mx-auto">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Your Cart is Empty</h2>
            <p className="text-muted-foreground mb-6">
              Add some delicious items to your cart!
            </p>
            <Link to="/restaurants">
              <Button className="btn-primary-gradient">Browse Restaurants</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Your Cart</h1>
            <p className="text-muted-foreground">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</p>
          </div>
          <Button variant="ghost" onClick={clearCart} className="text-destructive hover:text-destructive hover:bg-destructive/10">
            Clear All
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {Object.values(cartByRestaurant).map(({ restaurant, items }) => (
              <Card key={restaurant.id} className="p-6 bg-card">
                <Link 
                  to={`/restaurant/${restaurant.id}`}
                  className="flex items-center gap-3 mb-4 pb-4 border-b border-border"
                >
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                    {restaurant.name}
                  </h3>
                </Link>

                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.menuItem.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-sm border-2 ${item.menuItem.isVeg ? 'border-success' : 'border-destructive'}`}>
                            <span className={`block w-1.5 h-1.5 m-0.5 rounded-full ${item.menuItem.isVeg ? 'bg-success' : 'bg-destructive'}`} />
                          </span>
                          <span className="font-medium text-foreground">{item.menuItem.name}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          ₹{item.menuItem.price} × {item.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                          <Button 
                            size="icon" 
                            variant="ghost"
                            className="h-7 w-7 hover:bg-background"
                            onClick={() => updateCartQuantity(item.menuItem.id, item.quantity - 1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-6 text-center font-medium text-foreground">
                            {item.quantity}
                          </span>
                          <Button 
                            size="icon" 
                            variant="ghost"
                            className="h-7 w-7 hover:bg-background"
                            onClick={() => updateCartQuantity(item.menuItem.id, item.quantity + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        <span className="font-semibold text-foreground w-16 text-right">
                          ₹{item.menuItem.price * item.quantity}
                        </span>

                        <Button 
                          size="icon" 
                          variant="ghost"
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeFromCart(item.menuItem.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 glass-card sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
              
              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes (5%)</span>
                  <span className="text-foreground">₹{taxes}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold py-4">
                <span className="text-foreground">Total</span>
                <span className="text-primary">₹{total}</span>
              </div>

              <Button 
                className="w-full btn-primary-gradient gap-2"
                size="lg"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                * Delivery charges may apply at checkout
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
