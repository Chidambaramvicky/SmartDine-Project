import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shuffle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { restaurants } from '@/data/restaurants';

const SurpriseMe = () => {
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSurprise = () => {
    setIsAnimating(true);
    
    // Animate for a bit then navigate
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * restaurants.length);
      const randomRestaurant = restaurants[randomIndex];
      navigate(`/restaurant/${randomRestaurant.id}`);
    }, 1500);
  };

  return (
    <Card className="p-6 glass-card border-primary/20">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground">Feeling Indecisive?</h3>
          <p className="text-muted-foreground mt-1 text-sm">
            Let destiny choose your next meal! Hit the button and we'll pick the perfect spot for you.
          </p>
          <Button 
            onClick={handleSurprise}
            disabled={isAnimating}
            className="mt-4 btn-primary-gradient gap-2"
          >
            {isAnimating ? (
              <>
                <Shuffle className="w-4 h-4 animate-spin" />
                Finding your spot...
              </>
            ) : (
              <>
                <Shuffle className="w-4 h-4" />
                Surprise Me!
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default SurpriseMe;
