import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { favorites, cart, user, logout } = useApp();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/restaurants', label: 'Restaurants' },
    { path: '/favorites', label: 'Favorites', badge: favorites.length },
    { path: '/reservations', label: 'My Orders' },
  ];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Utensils className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">SmartDine</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex gap-2">
          {navLinks.map(link => (
            <Link key={link.path} to={link.path}>
              <Button variant={isActive(link.path) ? "default" : "ghost"} size="sm">
                {link.label}
                {link.badge && link.badge > 0 && (
                  <Badge className="ml-1">{link.badge}</Badge>
                )}
              </Button>
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <Link to="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingCart />
              {cartCount > 0 && <Badge>{cartCount}</Badge>}
            </Button>
          </Link>

          {/* Auth */}
          {user ? (
            <>
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                {user.name}
              </Button>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button size="sm" className="btn-primary-gradient gap-2">
                <User className="w-4 h-4" />
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
