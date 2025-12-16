import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, Baby, Table, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Calendar as CalendarComponent } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useToast } from '../hooks/use-toast';
import Navbar from '../components/Navbar';
import { getRestaurantById } from '../data/restaurants';
import { useApp } from '../contexts/AppContext';

const timeSlots = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
];

const TableBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useApp();
  
  const restaurant = getRestaurantById(id || '');
  
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [tables, setTables] = useState(1);
  const [children, setChildren] = useState(0);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [specialRequests, setSpecialRequests] = useState('');

  if (!restaurant) {
    return (
      <div className="min-h-screen gradient-bg">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Restaurant not found</h1>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !time || !name || !phone) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    // Calculate total amount (booking fee)
    const bookingFee = 100 * tables; // ₹100 per table
    
    // Navigate to payment with booking details
    navigate('/payment', {
      state: {
        restaurant,
        booking: {
          date: format(date, 'yyyy-MM-dd'),
          time,
          guests,
          tables,
          children,
          name,
          phone,
          email,
          specialRequests,
        },
        amount: bookingFee,
      }
    });
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6 gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Restaurant
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 lg:p-8 bg-card">
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                Book a Table at {restaurant.name}
              </h1>
              <p className="text-muted-foreground mb-8">
                Reserve your table and enjoy a great dining experience
              </p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Select Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start text-left font-normal h-12 input-styled"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {date ? format(date, 'PPP') : 'Pick a date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Time *</Label>
                    <Select value={time} onValueChange={setTime}>
                      <SelectTrigger className="h-12 input-styled">
                        <SelectValue placeholder="Select a time slot">
                          {time && (
                            <span className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              {time}
                            </span>
                          )}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(slot => (
                          <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Number of Guests *
                    </Label>
                    <Select value={guests.toString()} onValueChange={(v) => setGuests(Number(v))}>
                      <SelectTrigger className="h-12 input-styled">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'Guest' : 'Guests'}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Table className="w-4 h-4" />
                      Number of Tables *
                    </Label>
                    <Select value={tables.toString()} onValueChange={(v) => setTables(Number(v))}>
                      <SelectTrigger className="h-12 input-styled">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'Table' : 'Tables'}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Baby className="w-4 h-4" />
                      Children
                    </Label>
                    <Select value={children.toString()} onValueChange={(v) => setChildren(Number(v))}>
                      <SelectTrigger className="h-12 input-styled">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[0, 1, 2, 3, 4, 5].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  <h3 className="font-semibold text-foreground">Contact Details</h3>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Full Name *</Label>
                      <Input 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="h-12 input-styled"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number *</Label>
                      <Input 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                        type="tel"
                        className="h-12 input-styled"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Email (optional)</Label>
                    <Input 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email for confirmation"
                      type="email"
                      className="h-12 input-styled"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Special Requests (optional)</Label>
                    <Input 
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any dietary requirements, seating preferences, etc."
                      className="h-12 input-styled"
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full btn-primary-gradient">
                  Continue to Payment
                </Button>
              </form>
            </Card>
          </div>

          {/* Restaurant Summary */}
          <div>
            <Card className="p-6 glass-card sticky top-24">
              <div className="relative h-40 rounded-xl overflow-hidden mb-4">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-xl font-bold text-foreground">{restaurant.name}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" />
                {restaurant.address}
              </p>
              
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Booking Fee (per table)</span>
                  <span className="font-medium text-foreground">₹100</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Tables Selected</span>
                  <span className="font-medium text-foreground">{tables}</span>
                </div>
                <div className="flex items-center justify-between text-lg font-bold pt-2 border-t border-border mt-2">
                  <span className="text-foreground">Total Booking Fee</span>
                  <span className="text-primary">₹{100 * tables}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                * Booking fee is adjustable against your final bill at the restaurant
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableBooking;
