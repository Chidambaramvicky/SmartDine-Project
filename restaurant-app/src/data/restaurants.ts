import biryaniHouse from "@/assets/restaurants/biryani-house.jpg";
import dessertDreams from "@/assets/restaurants/dessert-dreams.jpg";
import chaiPoint from "@/assets/restaurants/chai-point.jpg";
import sharmaDhaba from "@/assets/restaurants/sharma-dhaba.jpg";
import pizzaParadise from "@/assets/restaurants/pizza-paradise.jpg";
import streetBites from "@/assets/restaurants/street-bites.jpg";
import wokExpress from "@/assets/restaurants/wok-express.jpg";
import dosaCorner from "@/assets/restaurants/dosa-corner.jpg";
import punjabPalace from "@/assets/restaurants/punjab-palace.jpg";
import greenBowl from "@/assets/restaurants/green-bowl.jpg";
import burgerJoint from "@/assets/restaurants/burger-joint.jpg";
import momoHouse from "@/assets/restaurants/momo-house.jpg";
import smoothieBar from "@/assets/restaurants/smoothie-bar.jpg";
import tandoorNights from "@/assets/restaurants/tandoor-nights.jpg";
import sushiZen from "@/assets/restaurants/sushi-zen.jpg";
import kulfiCorner from "@/assets/restaurants/kulfi-corner.jpg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  isPopular?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string[];
  priceRange: 1 | 2 | 3;
  rating: number;
  reviewCount: number;
  distance: number;
  deliveryTime: string;
  description: string;
  tags: string[];
  address: string;
  isOpen: boolean;
  menu: MenuItem[];
  moodTags: string[];
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Biryani House",
    image: biryaniHouse,
    cuisine: ["Hyderabadi", "Mughlai"],
    priceRange: 2,
    rating: 4.7,
    reviewCount: 1680,
    distance: 1.5,
    deliveryTime: "35-45 min",
    description: "Aromatic dum biryani that melts in your mouth. Worth every rupee.",
    tags: ["biryani", "spicy", "filling"],
    address: "23, MG Road, Near City Mall",
    isOpen: true,
    moodTags: ["comfort", "filling", "spicy", "celebration"],
    menu: [
      { id: "m1", name: "Chicken Dum Biryani", description: "Aromatic basmati rice with tender chicken", price: 280, category: "Biryani", isVeg: false, isPopular: true },
      { id: "m2", name: "Mutton Biryani", description: "Slow-cooked mutton with fragrant spices", price: 350, category: "Biryani", isVeg: false, isPopular: true },
      { id: "m3", name: "Veg Biryani", description: "Mixed vegetables with aromatic rice", price: 220, category: "Biryani", isVeg: true },
      { id: "m4", name: "Raita", description: "Fresh yogurt with cucumber and spices", price: 50, category: "Sides", isVeg: true },
      { id: "m5", name: "Mirchi Ka Salan", description: "Spicy gravy with green chilies", price: 120, category: "Sides", isVeg: true },
    ]
  },
  {
    id: "2",
    name: "Dessert Dreams",
    image: dessertDreams,
    cuisine: ["Desserts", "Ice Cream"],
    priceRange: 2,
    rating: 4.8,
    reviewCount: 1890,
    distance: 0.9,
    deliveryTime: "25-35 min",
    description: "Sweet endings to every craving. Cakes, ice cream, and more.",
    tags: ["desserts", "ice cream", "sweet"],
    address: "45, Baker Street, Food Court",
    isOpen: true,
    moodTags: ["sweet", "celebration", "treat", "cheesy"],
    menu: [
      { id: "d1", name: "Chocolate Truffle Cake", description: "Rich layered chocolate cake", price: 180, category: "Cakes", isVeg: true, isPopular: true },
      { id: "d2", name: "Belgian Waffle", description: "Crispy waffle with ice cream and toppings", price: 220, category: "Waffles", isVeg: true, isPopular: true },
      { id: "d3", name: "Brownie Sundae", description: "Warm brownie with vanilla ice cream", price: 160, category: "Sundaes", isVeg: true },
      { id: "d4", name: "Cheesecake", description: "New York style creamy cheesecake", price: 200, category: "Cakes", isVeg: true },
    ]
  },
  {
    id: "3",
    name: "Chai Point Express",
    image: chaiPoint,
    cuisine: ["Beverages", "Snacks"],
    priceRange: 1,
    rating: 4.6,
    reviewCount: 2100,
    distance: 0.2,
    deliveryTime: "10-15 min",
    description: "Perfect study companion. Best chai in town with quick bites.",
    tags: ["chai", "snacks", "quick"],
    address: "12, College Road, Near Library",
    isOpen: true,
    moodTags: ["quick", "cheap", "comfort", "breakfast"],
    menu: [
      { id: "c1", name: "Masala Chai", description: "Traditional Indian spiced tea", price: 30, category: "Beverages", isVeg: true, isPopular: true },
      { id: "c2", name: "Cutting Chai", description: "Half glass of strong tea", price: 15, category: "Beverages", isVeg: true },
      { id: "c3", name: "Bun Maska", description: "Soft bun with butter", price: 35, category: "Snacks", isVeg: true, isPopular: true },
      { id: "c4", name: "Samosa", description: "Crispy fried pastry with spiced filling", price: 25, category: "Snacks", isVeg: true },
    ]
  },
  {
    id: "4",
    name: "Sharma's Dhaba",
    image: sharmaDhaba,
    cuisine: ["North Indian", "Punjabi"],
    priceRange: 1,
    rating: 4.5,
    reviewCount: 3200,
    distance: 0.8,
    deliveryTime: "20-30 min",
    description: "Authentic dhaba style food. Their thali is legendary!",
    tags: ["thali", "cheap", "filling"],
    address: "Highway Point, Main Road",
    isOpen: true,
    moodTags: ["cheap", "filling", "comfort", "homestyle"],
    menu: [
      { id: "s1", name: "Special Thali", description: "Complete meal with dal, sabzi, roti, rice, and more", price: 150, category: "Thali", isVeg: true, isPopular: true },
      { id: "s2", name: "Butter Chicken", description: "Creamy tomato chicken curry", price: 220, category: "Main Course", isVeg: false, isPopular: true },
      { id: "s3", name: "Dal Makhani", description: "Creamy black lentils", price: 140, category: "Main Course", isVeg: true },
      { id: "s4", name: "Rumali Roti", description: "Thin handkerchief bread", price: 25, category: "Breads", isVeg: true },
    ]
  },
  {
    id: "5",
    name: "Pizza Paradise",
    image: pizzaParadise,
    cuisine: ["Italian", "Pizza"],
    priceRange: 2,
    rating: 4.4,
    reviewCount: 1450,
    distance: 1.2,
    deliveryTime: "30-40 min",
    description: "Wood-fired pizzas with authentic Italian flavors.",
    tags: ["pizza", "cheesy", "italian"],
    address: "78, Food Street, Downtown",
    isOpen: true,
    moodTags: ["cheesy", "sharing", "celebration", "comfort"],
    menu: [
      { id: "p1", name: "Margherita", description: "Classic tomato, mozzarella, basil", price: 280, category: "Pizza", isVeg: true, isPopular: true },
      { id: "p2", name: "Pepperoni", description: "Spicy pepperoni with cheese", price: 350, category: "Pizza", isVeg: false },
      { id: "p3", name: "Four Cheese", description: "Mozzarella, cheddar, parmesan, gorgonzola", price: 380, category: "Pizza", isVeg: true, isPopular: true },
      { id: "p4", name: "Garlic Bread", description: "Toasted bread with garlic butter", price: 120, category: "Sides", isVeg: true },
    ]
  },
  {
    id: "6",
    name: "Street Bites",
    image: streetBites,
    cuisine: ["Street Food", "Chaat"],
    priceRange: 1,
    rating: 4.3,
    reviewCount: 2800,
    distance: 0.5,
    deliveryTime: "15-25 min",
    description: "All your favorite street food under one roof!",
    tags: ["street food", "spicy", "tangy"],
    address: "Street Food Lane, Market Area",
    isOpen: true,
    moodTags: ["spicy", "cheap", "quick", "tangy"],
    menu: [
      { id: "st1", name: "Pani Puri", description: "6 crispy puris with tangy water", price: 40, category: "Chaat", isVeg: true, isPopular: true },
      { id: "st2", name: "Bhel Puri", description: "Puffed rice with chutneys", price: 50, category: "Chaat", isVeg: true },
      { id: "st3", name: "Aloo Tikki", description: "Crispy potato patties", price: 60, category: "Snacks", isVeg: true, isPopular: true },
      { id: "st4", name: "Dahi Puri", description: "Puris with yogurt and chutneys", price: 60, category: "Chaat", isVeg: true },
    ]
  },
  {
    id: "7",
    name: "Wok Express",
    image: wokExpress,
    cuisine: ["Chinese", "Asian"],
    priceRange: 2,
    rating: 4.2,
    reviewCount: 1100,
    distance: 1.8,
    deliveryTime: "35-45 min",
    description: "Quick wok-tossed dishes with authentic Asian flavors.",
    tags: ["noodles", "rice", "spicy"],
    address: "56, Asian Food Court",
    isOpen: true,
    moodTags: ["spicy", "filling", "comfort"],
    menu: [
      { id: "w1", name: "Hakka Noodles", description: "Stir-fried noodles with vegetables", price: 180, category: "Noodles", isVeg: true, isPopular: true },
      { id: "w2", name: "Manchurian", description: "Crispy balls in spicy sauce", price: 200, category: "Starters", isVeg: true },
      { id: "w3", name: "Fried Rice", description: "Wok-tossed rice with vegetables", price: 160, category: "Rice", isVeg: true },
      { id: "w4", name: "Schezwan Noodles", description: "Spicy noodles with Schezwan sauce", price: 200, category: "Noodles", isVeg: true, isPopular: true },
    ]
  },
  {
    id: "8",
    name: "Dosa Corner",
    image: dosaCorner,
    cuisine: ["South Indian"],
    priceRange: 1,
    rating: 4.6,
    reviewCount: 1950,
    distance: 0.7,
    deliveryTime: "20-30 min",
    description: "Crispy dosas and fluffy idlis. South Indian breakfast heaven!",
    tags: ["dosa", "idli", "breakfast"],
    address: "89, South Street, Near Temple",
    isOpen: true,
    moodTags: ["breakfast", "healthy", "cheap", "quick"],
    menu: [
      { id: "do1", name: "Masala Dosa", description: "Crispy crepe with potato filling", price: 80, category: "Dosa", isVeg: true, isPopular: true },
      { id: "do2", name: "Idli Sambar", description: "Steamed rice cakes with lentil soup", price: 60, category: "Breakfast", isVeg: true },
      { id: "do3", name: "Uttapam", description: "Thick pancake with toppings", price: 90, category: "Dosa", isVeg: true },
      { id: "do4", name: "Filter Coffee", description: "Traditional South Indian coffee", price: 30, category: "Beverages", isVeg: true, isPopular: true },
    ]
  },
  {
    id: "9",
    name: "Punjab Palace",
    image: punjabPalace,
    cuisine: ["North Indian", "Punjabi"],
    priceRange: 2,
    rating: 4.5,
    reviewCount: 1600,
    distance: 1.3,
    deliveryTime: "30-40 min",
    description: "Rich Punjabi curries and tandoori specialties.",
    tags: ["curry", "tandoori", "butter chicken"],
    address: "34, Punjab Lane, Restaurant Row",
    isOpen: true,
    moodTags: ["comfort", "filling", "celebration", "rich"],
    menu: [
      { id: "pp1", name: "Butter Chicken", description: "Tender chicken in creamy tomato gravy", price: 280, category: "Main Course", isVeg: false, isPopular: true },
      { id: "pp2", name: "Paneer Tikka", description: "Grilled cottage cheese cubes", price: 220, category: "Starters", isVeg: true, isPopular: true },
      { id: "pp3", name: "Naan", description: "Soft leavened bread", price: 40, category: "Breads", isVeg: true },
      { id: "pp4", name: "Dal Tadka", description: "Yellow lentils with tempering", price: 140, category: "Main Course", isVeg: true },
    ]
  },
  {
    id: "10",
    name: "Green Bowl",
    image: greenBowl,
    cuisine: ["Healthy", "Salads"],
    priceRange: 2,
    rating: 4.4,
    reviewCount: 890,
    distance: 1.0,
    deliveryTime: "25-35 min",
    description: "Fresh, healthy bowls for the health-conscious foodie.",
    tags: ["healthy", "salad", "protein"],
    address: "22, Fitness Avenue",
    isOpen: true,
    moodTags: ["healthy", "light", "guilt-free", "fresh"],
    menu: [
      { id: "gb1", name: "Protein Bowl", description: "Grilled chicken, quinoa, avocado", price: 320, category: "Bowls", isVeg: false, isPopular: true },
      { id: "gb2", name: "Caesar Salad", description: "Romaine, parmesan, croutons", price: 220, category: "Salads", isVeg: true },
      { id: "gb3", name: "Buddha Bowl", description: "Hummus, falafel, fresh veggies", price: 280, category: "Bowls", isVeg: true, isPopular: true },
      { id: "gb4", name: "Green Smoothie", description: "Spinach, banana, almond milk", price: 150, category: "Beverages", isVeg: true },
    ]
  },
  {
    id: "11",
    name: "Burger Joint",
    image: burgerJoint,
    cuisine: ["American", "Fast Food"],
    priceRange: 2,
    rating: 4.3,
    reviewCount: 1350,
    distance: 0.6,
    deliveryTime: "20-30 min",
    description: "Juicy gourmet burgers with secret sauce.",
    tags: ["burger", "fries", "cheesy"],
    address: "67, Fast Food Lane",
    isOpen: true,
    moodTags: ["comfort", "cheesy", "filling", "quick"],
    menu: [
      { id: "bj1", name: "Classic Cheese Burger", description: "Beef patty with melted cheese", price: 220, category: "Burgers", isVeg: false, isPopular: true },
      { id: "bj2", name: "Veggie Supreme", description: "Plant-based patty with all toppings", price: 200, category: "Burgers", isVeg: true },
      { id: "bj3", name: "Loaded Fries", description: "Fries with cheese and bacon", price: 150, category: "Sides", isVeg: false },
      { id: "bj4", name: "Milkshake", description: "Thick creamy milkshake", price: 120, category: "Beverages", isVeg: true, isPopular: true },
    ]
  },
  {
    id: "12",
    name: "Momo House",
    image: momoHouse,
    cuisine: ["Tibetan", "Momos"],
    priceRange: 1,
    rating: 4.5,
    reviewCount: 2400,
    distance: 0.4,
    deliveryTime: "15-25 min",
    description: "Steamed and fried momos with spicy chutney.",
    tags: ["momos", "dumplings", "spicy"],
    address: "15, Hill Street, Near College",
    isOpen: true,
    moodTags: ["cheap", "quick", "spicy", "comfort"],
    menu: [
      { id: "mh1", name: "Steamed Chicken Momos", description: "8 pieces with spicy chutney", price: 100, category: "Momos", isVeg: false, isPopular: true },
      { id: "mh2", name: "Fried Veg Momos", description: "Crispy fried vegetable dumplings", price: 90, category: "Momos", isVeg: true, isPopular: true },
      { id: "mh3", name: "Tandoori Momos", description: "Grilled momos with tandoori spices", price: 140, category: "Momos", isVeg: false },
      { id: "mh4", name: "Thukpa", description: "Tibetan noodle soup", price: 120, category: "Soups", isVeg: true },
    ]
  },
  {
    id: "13",
    name: "Smoothie Bar",
    image: smoothieBar,
    cuisine: ["Beverages", "Healthy"],
    priceRange: 2,
    rating: 4.6,
    reviewCount: 780,
    distance: 0.9,
    deliveryTime: "15-20 min",
    description: "Fresh fruit smoothies and acai bowls.",
    tags: ["smoothie", "healthy", "fresh"],
    address: "44, Health Hub",
    isOpen: true,
    moodTags: ["healthy", "fresh", "light", "breakfast"],
    menu: [
      { id: "sb1", name: "Acai Bowl", description: "Acai blend with granola and fruits", price: 250, category: "Bowls", isVeg: true, isPopular: true },
      { id: "sb2", name: "Mango Smoothie", description: "Fresh mango with yogurt", price: 150, category: "Smoothies", isVeg: true },
      { id: "sb3", name: "Protein Shake", description: "Whey protein with banana", price: 180, category: "Smoothies", isVeg: true, isPopular: true },
      { id: "sb4", name: "Green Detox", description: "Spinach, apple, ginger", price: 160, category: "Smoothies", isVeg: true },
    ]
  },
  {
    id: "14",
    name: "Tandoor Nights",
    image: tandoorNights,
    cuisine: ["North Indian", "Tandoori"],
    priceRange: 2,
    rating: 4.4,
    reviewCount: 1280,
    distance: 1.5,
    deliveryTime: "35-45 min",
    description: "Charcoal-grilled tandoori delicacies.",
    tags: ["tandoori", "grilled", "smoky"],
    address: "99, Grill Street",
    isOpen: true,
    moodTags: ["celebration", "filling", "smoky", "non-veg"],
    menu: [
      { id: "tn1", name: "Tandoori Chicken", description: "Half chicken marinated in spices", price: 320, category: "Tandoor", isVeg: false, isPopular: true },
      { id: "tn2", name: "Paneer Tikka", description: "Grilled cottage cheese", price: 240, category: "Tandoor", isVeg: true, isPopular: true },
      { id: "tn3", name: "Seekh Kebab", description: "Minced meat skewers", price: 280, category: "Tandoor", isVeg: false },
      { id: "tn4", name: "Roomali Roti", description: "Paper thin bread", price: 30, category: "Breads", isVeg: true },
    ]
  },
  {
    id: "15",
    name: "Sushi Zen",
    image: sushiZen,
    cuisine: ["Japanese", "Sushi"],
    priceRange: 3,
    rating: 4.7,
    reviewCount: 650,
    distance: 2.0,
    deliveryTime: "40-50 min",
    description: "Authentic Japanese sushi and rolls.",
    tags: ["sushi", "japanese", "premium"],
    address: "1, Oriental Plaza",
    isOpen: true,
    moodTags: ["premium", "healthy", "celebration", "date"],
    menu: [
      { id: "sz1", name: "California Roll", description: "Crab, avocado, cucumber", price: 380, category: "Rolls", isVeg: false, isPopular: true },
      { id: "sz2", name: "Salmon Nigiri", description: "Fresh salmon on rice", price: 420, category: "Nigiri", isVeg: false },
      { id: "sz3", name: "Veg Dragon Roll", description: "Avocado, cucumber, tempura", price: 350, category: "Rolls", isVeg: true, isPopular: true },
      { id: "sz4", name: "Miso Soup", description: "Traditional Japanese soup", price: 120, category: "Soups", isVeg: true },
    ]
  },
  {
    id: "16",
    name: "Kulfi Corner",
    image: kulfiCorner,
    cuisine: ["Desserts", "Indian Sweets"],
    priceRange: 1,
    rating: 4.5,
    reviewCount: 1850,
    distance: 0.3,
    deliveryTime: "10-20 min",
    description: "Traditional Indian kulfi and sweets.",
    tags: ["kulfi", "sweets", "traditional"],
    address: "8, Sweet Lane, Old Market",
    isOpen: true,
    moodTags: ["sweet", "traditional", "cheap", "treat"],
    menu: [
      { id: "kc1", name: "Malai Kulfi", description: "Creamy frozen dessert", price: 50, category: "Kulfi", isVeg: true, isPopular: true },
      { id: "kc2", name: "Pista Kulfi", description: "Pistachio flavored kulfi", price: 60, category: "Kulfi", isVeg: true, isPopular: true },
      { id: "kc3", name: "Falooda", description: "Rose drink with vermicelli and ice cream", price: 80, category: "Beverages", isVeg: true },
      { id: "kc4", name: "Rabdi", description: "Sweet condensed milk dessert", price: 70, category: "Sweets", isVeg: true },
    ]
  },
];

export const cuisineTypes = [
  "All",
  "North Indian",
  "South Indian", 
  "Chinese",
  "Italian",
  "Street Food",
  "Desserts",
  "Healthy",
  "Fast Food",
  "Japanese"
];

export const getRestaurantById = (id: string): Restaurant | undefined => {
  return restaurants.find(r => r.id === id);
};

export const searchRestaurants = (query: string): Restaurant[] => {
  const lowerQuery = query.toLowerCase();
  return restaurants.filter(r => 
    r.name.toLowerCase().includes(lowerQuery) ||
    r.cuisine.some(c => c.toLowerCase().includes(lowerQuery)) ||
    r.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
    r.description.toLowerCase().includes(lowerQuery) ||
    r.menu.some(m => m.name.toLowerCase().includes(lowerQuery))
  );
};

export const filterByMood = (mood: string): Restaurant[] => {
  const lowerMood = mood.toLowerCase();
  return restaurants.filter(r => 
    r.moodTags.some(t => t.toLowerCase().includes(lowerMood)) ||
    r.tags.some(t => t.toLowerCase().includes(lowerMood)) ||
    r.description.toLowerCase().includes(lowerMood)
  );
};
