import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { restaurants, filterByMood, Restaurant } from '@/data/restaurants';
import RestaurantCard from './RestaurantCard';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  recommendations?: Restaurant[];
}

const suggestedQueries = [
  "something cheesy but not too expensive",
  "comfort food after a rough day",
  "healthy lunch options",
  "spicy street food craving",
  "quick breakfast near me",
];

const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hey there! 👋 I'm your food discovery buddy. Tell me what you're craving - could be \"something cheesy\", \"comfort food after a rough day\", or anything else. I'll find the perfect spot for you!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const analyzeQuery = (query: string): { keywords: string[], mood: string } => {
    const lowerQuery = query.toLowerCase();
    const keywords: string[] = [];
    let mood = '';

    // Mood detection
    if (lowerQuery.includes('rough day') || lowerQuery.includes('comfort') || lowerQuery.includes('stressed')) {
      mood = 'comfort';
      keywords.push('comfort', 'filling');
    }
    if (lowerQuery.includes('cheesy') || lowerQuery.includes('cheese')) {
      keywords.push('cheesy', 'pizza');
    }
    if (lowerQuery.includes('cheap') || lowerQuery.includes('budget') || lowerQuery.includes('not too expensive')) {
      keywords.push('cheap');
    }
    if (lowerQuery.includes('healthy') || lowerQuery.includes('diet') || lowerQuery.includes('light')) {
      keywords.push('healthy', 'fresh');
    }
    if (lowerQuery.includes('spicy')) {
      keywords.push('spicy');
    }
    if (lowerQuery.includes('quick') || lowerQuery.includes('fast')) {
      keywords.push('quick');
    }
    if (lowerQuery.includes('breakfast')) {
      keywords.push('breakfast');
    }
    if (lowerQuery.includes('sweet') || lowerQuery.includes('dessert')) {
      keywords.push('sweet', 'desserts');
    }
    if (lowerQuery.includes('street food') || lowerQuery.includes('chaat')) {
      keywords.push('street food', 'tangy');
    }
    if (lowerQuery.includes('filling')) {
      keywords.push('filling');
    }

    return { keywords, mood };
  };

  const getRecommendations = (query: string): Restaurant[] => {
    const { keywords } = analyzeQuery(query);
    
    if (keywords.length === 0) {
      // Generic search
      return restaurants.filter(r => 
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.cuisine.some(c => c.toLowerCase().includes(query.toLowerCase())) ||
        r.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 3);
    }

    // Score-based matching
    const scored = restaurants.map(r => {
      let score = 0;
      keywords.forEach(kw => {
        if (r.moodTags.some(t => t.includes(kw))) score += 3;
        if (r.tags.some(t => t.includes(kw))) score += 2;
        if (r.cuisine.some(c => c.toLowerCase().includes(kw))) score += 2;
        if (r.description.toLowerCase().includes(kw)) score += 1;
      });
      
      // Price preference
      if (keywords.includes('cheap') && r.priceRange === 1) score += 3;
      if (keywords.includes('cheap') && r.priceRange === 3) score -= 2;
      
      return { restaurant: r, score };
    });

    return scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(s => s.restaurant);
  };

  const generateResponse = (query: string, recommendations: Restaurant[]): string => {
    const { keywords } = analyzeQuery(query);
    
    if (recommendations.length === 0) {
      return "Hmm, I couldn't find exact matches for that. But here are some popular spots you might like!";
    }

    const topPick = recommendations[0];
    let reason = '';

    if (keywords.includes('cheap')) {
      reason = `because you wanted something budget-friendly, and their prices are super reasonable`;
    } else if (keywords.includes('cheesy')) {
      reason = `because you're craving something cheesy, and they've got amazing options`;
    } else if (keywords.includes('comfort')) {
      reason = `because you need some comfort food - this place will definitely hit the spot`;
    } else if (keywords.includes('healthy')) {
      reason = `since you're looking for healthy options, and their menu is perfect for that`;
    } else if (keywords.includes('spicy')) {
      reason = `because you want some spice, and they don't hold back on the heat`;
    } else {
      reason = `based on what you're looking for`;
    }

    return `Try **${topPick.name}** ${reason}! ${topPick.description} Here are my top picks for you:`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));

    const recommendations = getRecommendations(input);
    const response = generateResponse(input, recommendations);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      content: response,
      recommendations: recommendations.length > 0 ? recommendations : restaurants.slice(0, 3),
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <Card className="glass-card overflow-hidden max-w-xl w-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Food Discovery AI</h3>
            <p className="text-xs text-muted-foreground">Powered by your cravings</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div 
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : ''}`}>
              <div 
                className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-br-md' 
                    : 'bg-secondary text-foreground rounded-bl-md'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap" 
                   dangerouslySetInnerHTML={{ 
                     __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                   }} 
                />
              </div>
              
              {/* Recommendations */}
              {message.recommendations && message.recommendations.length > 0 && (
                <div className="mt-3 space-y-2">
                  {message.recommendations.map(r => (
                    <a 
                      key={r.id} 
                      href={`/restaurant/${r.id}`}
                      className="block p-3 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={r.image} 
                          alt={r.name} 
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm text-foreground group-hover:text-primary truncate">
                            {r.name}
                          </h4>
                          <p className="text-xs text-muted-foreground truncate">
                            {r.cuisine.join(', ')} • ₹{'₹'.repeat(r.priceRange - 1)}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs text-success font-medium">★ {r.rating}</span>
                            <span className="text-xs text-muted-foreground">• {r.distance} km</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestions */}
      <div className="px-4 py-2 border-t border-border bg-secondary/20">
        <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
        <div className="flex flex-wrap gap-2">
          {suggestedQueries.map((query, i) => (
            <Badge 
              key={i}
              variant="outline"
              className="cursor-pointer hover:bg-secondary transition-colors text-xs"
              onClick={() => handleSuggestionClick(query)}
            >
              {query}
            </Badge>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-card">
        <div className="flex gap-2">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What are you craving today?"
            className="flex-1 input-styled"
          />
          <Button type="submit" size="icon" className="btn-primary-gradient shrink-0">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default AIChat;
