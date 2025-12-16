import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Building, Tag, Check, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Badge } from '../components/ui/badge';
import { useToast } from '../hooks/use-toast';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Restaurant } from '../data/restaurants';

interface BookingDetails {
  date: string;
  time: string;
  guests: number;
  tables: number;
  children: number;
  name: string;
  phone: string;
  email: string;
  specialRequests: string;
}

const debitCardOffers = [
  { bank: 'HDFC Bank', discount: '15% off', code: 'HDFC15', maxDiscount: 100 },
  { bank: 'ICICI Bank', discount: '10% off', code: 'ICICI10', maxDiscount: 75 },
  { bank: 'SBI Card', discount: '20% off', code: 'SBI20', maxDiscount: 150 },
  { bank: 'Axis Bank', discount: '12% off', code: 'AXIS12', maxDiscount: 80 },
];

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addReservation } = useApp();

  const { restaurant, booking, amount } = location.state as {
    restaurant: Restaurant;
    booking: BookingDetails;
    amount: number;
  } || {};

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [selectedOffer, setSelectedOffer] = useState<typeof debitCardOffers[0] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!restaurant || !booking) {
    return (
      <div className="min-h-screen gradient-bg">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Invalid booking</h1>
          <Button onClick={() => navigate('/restaurants')} className="mt-4">
            Browse Restaurants
          </Button>
        </div>
      </div>
    );
  }

  const calculateDiscount = () => {
    if (!selectedOffer) return 0;
    const discountPercent = parseInt(selectedOffer.discount);
    const discount = (amount * discountPercent) / 100;
    return Math.min(discount, selectedOffer.maxDiscount);
  };

  const finalAmount = amount - calculateDiscount();

  const handlePayment = async () => {
    if (paymentMethod === 'upi' && !upiId) {
      toast({ title: 'Please enter UPI ID', variant: 'destructive' });
      return;
    }
    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv || !cardName)) {
      toast({ title: 'Please fill all card details', variant: 'destructive' });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Add reservation
    addReservation({
      restaurant,
      date: booking.date,
      time: booking.time,
      guests: booking.guests,
      tables: booking.tables,
      children: booking.children,
      status: 'confirmed',
      paymentMethod,
      totalAmount: finalAmount,
    });

    setIsProcessing(false);

    toast({
      title: 'Payment Successful!',
      description: 'Your table has been reserved.',
    });

    // Navigate to restaurant menu
    navigate(`/restaurant/${restaurant.id}?booked=true`);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          className="mb-6 gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Booking
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 lg:p-8 bg-card">
              <h1 className="text-2xl font-bold text-foreground mb-6">Payment</h1>

              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                {/* UPI */}
                <div 
                  className={`p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                    paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Smartphone className="w-5 h-5 text-primary" />
                      <span className="font-medium">UPI</span>
                    </Label>
                    <div className="flex gap-2">
                      <Badge variant="outline">GPay</Badge>
                      <Badge variant="outline">PhonePe</Badge>
                      <Badge variant="outline">Paytm</Badge>
                    </div>
                  </div>
                  
                  {paymentMethod === 'upi' && (
                    <div className="mt-4 pl-8">
                      <Label>Enter UPI ID</Label>
                      <Input 
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi"
                        className="mt-2 h-12 input-styled"
                      />
                    </div>
                  )}
                </div>

                {/* Card */}
                <div 
                  className={`p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                    paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <span className="font-medium">Credit/Debit Card</span>
                    </Label>
                  </div>
                  
                  {paymentMethod === 'card' && (
                    <div className="mt-4 pl-8 space-y-4">
                      <div>
                        <Label>Card Number</Label>
                        <Input 
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                          placeholder="1234 5678 9012 3456"
                          className="mt-2 h-12 input-styled"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Expiry Date</Label>
                          <Input 
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="mt-2 h-12 input-styled"
                          />
                        </div>
                        <div>
                          <Label>CVV</Label>
                          <Input 
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="123"
                            type="password"
                            className="mt-2 h-12 input-styled"
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Card Holder Name</Label>
                        <Input 
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Name on card"
                          className="mt-2 h-12 input-styled"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Net Banking */}
                <div 
                  className={`p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                    paymentMethod === 'netbanking' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                  onClick={() => setPaymentMethod('netbanking')}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="netbanking" id="netbanking" />
                    <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Building className="w-5 h-5 text-primary" />
                      <span className="font-medium">Net Banking</span>
                    </Label>
                  </div>
                  
                  {paymentMethod === 'netbanking' && (
                    <div className="mt-4 pl-8">
                      <p className="text-sm text-muted-foreground">
                        You will be redirected to your bank's website to complete the payment.
                      </p>
                    </div>
                  )}
                </div>
              </RadioGroup>
            </Card>

            {/* Bank Offers */}
            {paymentMethod === 'card' && (
              <Card className="p-6 bg-card">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-primary" />
                  Debit Card Offers
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {debitCardOffers.map(offer => (
                    <div 
                      key={offer.code}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedOffer?.code === offer.code 
                          ? 'border-success bg-success/5' 
                          : 'border-border hover:border-primary/30'
                      }`}
                      onClick={() => setSelectedOffer(selectedOffer?.code === offer.code ? null : offer)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{offer.bank}</p>
                          <p className="text-sm text-primary font-semibold">{offer.discount}</p>
                          <p className="text-xs text-muted-foreground">Max ₹{offer.maxDiscount} off</p>
                        </div>
                        {selectedOffer?.code === offer.code && (
                          <Check className="w-5 h-5 text-success" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 glass-card sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
              
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium text-foreground">{restaurant.name}</p>
                  <p className="text-sm text-muted-foreground">{booking.date} • {booking.time}</p>
                </div>
              </div>

              <div className="space-y-2 py-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Guests</span>
                  <span className="text-foreground">{booking.guests} Adults, {booking.children} Children</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tables</span>
                  <span className="text-foreground">{booking.tables}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking Fee</span>
                  <span className="text-foreground">₹{amount}</span>
                </div>
                {selectedOffer && (
                  <div className="flex justify-between text-sm text-success">
                    <span>Discount ({selectedOffer.code})</span>
                    <span>- ₹{calculateDiscount()}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-lg font-bold pt-4 border-t border-border">
                <span className="text-foreground">Total</span>
                <span className="text-primary">₹{finalAmount}</span>
              </div>

              <Button 
                className="w-full mt-6 btn-primary-gradient"
                size="lg"
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Pay ₹${finalAmount}`}
              </Button>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Secure Payment</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
