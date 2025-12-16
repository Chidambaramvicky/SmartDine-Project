import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, MapPin, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import { useApp } from '@/contexts/AppContext';

const Reservations = () => {
  const { reservations, user } = useApp();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-destructive" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-gold" />;
      default:
        return <CheckCircle className="w-5 h-5 text-success" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-success/10 text-success border-success/20">Confirmed</Badge>;
      case 'cancelled':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Cancelled</Badge>;
      case 'pending':
        return <Badge className="bg-gold/10 text-gold border-gold/20">Pending</Badge>;
      case 'completed':
        return <Badge className="bg-primary/10 text-primary border-primary/20">Completed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">My Reservations</h1>
        <p className="text-muted-foreground mb-8">View and manage your table bookings</p>

        {!user && (
          <Card className="p-8 text-center bg-card mb-8">
            <p className="text-muted-foreground mb-4">Sign in to view your reservations</p>
            <Link to="/auth">
              <Button className="btn-primary-gradient">Sign In</Button>
            </Link>
          </Card>
        )}

        {reservations.length === 0 ? (
          <Card className="p-12 text-center bg-card">
            <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Reservations Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't made any table reservations. Explore restaurants and book your table!
            </p>
            <Link to="/restaurants">
              <Button className="btn-primary-gradient">Browse Restaurants</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservations.map(reservation => (
              <Card key={reservation.id} className="p-6 bg-card hover-lift">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Restaurant Image */}
                  <Link to={`/restaurant/${reservation.restaurant.id}`}>
                    <img 
                      src={reservation.restaurant.image}
                      alt={reservation.restaurant.name}
                      className="w-full lg:w-32 h-32 rounded-xl object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <Link 
                          to={`/restaurant/${reservation.restaurant.id}`}
                          className="font-semibold text-lg text-foreground hover:text-primary transition-colors"
                        >
                          {reservation.restaurant.name}
                        </Link>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {reservation.restaurant.address}
                        </p>
                      </div>
                      {getStatusBadge(reservation.status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-foreground">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{format(new Date(reservation.date), 'PPP')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{reservation.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{reservation.guests} guests, {reservation.tables} tables</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-muted-foreground">
                        Booked on {format(new Date(reservation.createdAt), 'PP')}
                        {reservation.paymentMethod && (
                          <span> • Paid via {reservation.paymentMethod.toUpperCase()}</span>
                        )}
                      </div>
                      {reservation.totalAmount && (
                        <p className="font-semibold text-primary">₹{reservation.totalAmount} paid</p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Link to={`/restaurant/${reservation.restaurant.id}`} className="flex-1 lg:flex-none">
                      <Button variant="outline" className="w-full">View Menu</Button>
                    </Link>
                    {reservation.status === 'confirmed' && (
                      <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reservations;
