import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookCard } from '@/components/BookCard';
import { BookDetailsModal } from '@/components/BookDetailsModal';
import { CartSidebar } from '@/components/CartSidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, List, Sparkles, MapPin, Phone, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Book {
  id: number;
  title: string;
  description: string;
  price: number;
  qty: number;
  image: string;
  category: string;
}

interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "Prophetic Etiquettes",
    description: "A practical handbook focusing on how to both deliver and receive spiritual prophecy in a grounded, humble manner. Emphasizes character, moderation, and maturity over flashy spiritual displays.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    category: "Spirituality"
  },
  {
    id: 2,
    title: "Abridged Hayat Us Sahaba",
    description: "A condensed biography collection of the Prophet Muhammad's companions, highlighting their lives, virtues, and key contributions. Great for readers seeking a quick yet meaningful introduction to early Islamic figures.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=600&fit=crop",
    category: "Biography"
  },
  {
    id: 3,
    title: "Facing the Spear",
    description: "Narrates personal journeys of courage, faith, and struggle—first-person accounts of confronting danger. Ideal for inspirational reading around resilience and spiritual growth.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    category: "Inspiration"
  },
  {
    id: 4,
    title: "From Europe to Makkah",
    description: "Documents a spiritual journey and conversion story—from Western settings to pilgrimage in Mecca. Explores intercultural religious experience and personal transformation.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=600&fit=crop",
    category: "Memoir"
  },
  {
    id: 5,
    title: "The Blessings of a Disabled Child",
    description: "An uplifting reflection on parenting, disability, and divine wisdom. Shares how raising a child with special needs can bring unexpected joy, spiritual growth, and deeper compassion.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    category: "Parenting"
  },
  {
    id: 6,
    title: "The Crying Camel",
    description: "A children's story about empathy, perseverance, and unexpected helpers. The camel's tears symbolize struggle and emotional expression in a beautifully illustrated tale.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    category: "Children"
  },
  {
    id: 7,
    title: "The Flying Snake",
    description: "A children's tale featuring magical realism—a fantastical creature that flies, used as a metaphor for dreams, transformation, and overcoming fears.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    category: "Children"
  },
  {
    id: 8,
    title: "The Little Blue Elephant",
    description: "A whimsical children's book about an unusual elephant exploring themes like uniqueness, acceptance, and friendship through colorful storytelling.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    category: "Children"
  },
  {
    id: 9,
    title: "The Brave Man",
    description: "A motivational text about courage—real examples of valor, moral strength, and spiritual bravery that inspire readers to face their own challenges.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=600&fit=crop",
    category: "Inspiration"
  },
  {
    id: 10,
    title: "A Family's Day Spent in the Sunnah Way",
    description: "A practical guidebook for Muslim families wanting to structure their day according to the Prophet Muhammad's traditions (Sunnah). Covers routines, meals, prayer, and conduct in an accessible format.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=600&fit=crop",
    category: "Family"
  },
  {
    id: 11,
    title: "The Turks",
    description: "A historical overview covering the Ottoman Empire, Turkish culture, and Turkey's modern rise. Aimed at readers seeking concise history and cultural insight into Turkish civilization.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    category: "History"
  },
  {
    id: 12,
    title: "Dajjal",
    description: "An Islamic eschatological work focusing on the Dajjal (Antichrist). Explains prophecy, signs of the end-times, and guidance for recognition and spiritual readiness.",
    price: 100,
    qty: 10,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    category: "Theology"
  }
];

const Index = () => {
  const navigate = useNavigate();
  const [viewType, setViewType] = useState<'glass' | 'list'>('glass');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { toast } = useToast();

  // Category color mapping with darker shades
  const categoryColors = {
    'All': { hex: '#4B4E52', name: 'Ink Charcoal', dark: '#2A2D30' },
    'Spirituality': { hex: '#A89DA5', name: 'Dusty Lavender', dark: '#6B5F65' },
    'Biography': { hex: '#6B7A8F', name: 'Slate Blue', dark: '#3E4A5C' },
    'Inspiration': { hex: '#A8B5A2', name: 'Sage Green', dark: '#6B7862' },
    'Memoir': { hex: '#B9A39B', name: 'Warm Taupe', dark: '#7C655B' },
    'Parenting': { hex: '#D8C1B2', name: 'Powder Blush', dark: '#9B8472' },
    'Children': { hex: '#A7BFD6', name: 'Soft Cornflower', dark: '#6A7F96' },
    'Family': { hex: '#D6A77A', name: 'Muted Coral', dark: '#996E3A' },
    'History': { hex: '#B5B39E', name: 'Olive Mist', dark: '#78765E' },
    'Theology': { hex: '#6B645E', name: 'Warm Graphite', dark: '#3E3A36' }
  };

  const categories = ['All', ...Array.from(new Set(books.map(book => book.category)))];
  
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (book: Book) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item =>
          item.id === book.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        id: book.id,
        title: book.title,
        price: book.price,
        quantity: 1,
        image: book.image
      }];
    });
    toast({
      title: "Added to Cart",
      description: `${book.title} has been added to your cart.`,
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Item Removed",
      description: "Item has been removed from your cart.",
    });
  };

  const handleCheckout = () => {
    toast({
      title: "Checkout",
      description: "Proceeding to checkout... (Feature coming soon)",
    });
  };

  const getBackgroundStyle = () => {
    if (viewType === 'glass') {
      const selectedColor = categoryColors[selectedCategory as keyof typeof categoryColors];
      return {
        background: `linear-gradient(135deg, ${selectedColor.dark}15, ${selectedColor.dark}25, ${selectedColor.dark}35)`,
        minHeight: '100vh'
      };
    }
    return {};
  };

  const getGlassCardStyle = () => {
    if (viewType === 'glass') {
      const selectedColor = categoryColors[selectedCategory as keyof typeof categoryColors];
      return {
        backgroundColor: `${selectedColor.hex}20`,
        backdropFilter: 'blur(20px)',
        border: `1px solid ${selectedColor.hex}30`
      };
    }
    return {};
  };

  const getListCardStyle = (category: string) => {
    const categoryColor = categoryColors[category as keyof typeof categoryColors];
    return {
      border: `2px solid ${categoryColor.hex}`,
    };
  };

  const getBadgeStyle = (category: string) => {
    const categoryColor = categoryColors[category as keyof typeof categoryColors];
    return {
      backgroundColor: `${categoryColor.hex}20`,
      color: categoryColor.dark,
      borderColor: `${categoryColor.hex}40`
    };
  };

  const handleAdminAccess = () => {
    navigate('/admin');
  };

  return (
    <div 
      className={viewType === 'glass' ? '' : 'min-h-screen bg-gradient-to-br from-gray-50 to-blue-50'}
      style={getBackgroundStyle()}
    >
      {viewType === 'glass' && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(/lovable-uploads/246547cb-e4be-48ef-9930-05804ffea222.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
      )}
      
      <div className="relative z-10">
        {/* Header */}
        <header 
          className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-gray-200"
          onDoubleClick={handleAdminAccess}
        >
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 sm:gap-4">
                <img 
                  src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                  alt="Al Kahaf Publications" 
                  className="h-10 sm:h-12 w-auto"
                />
                <div>
                  <h1 className="text-lg sm:text-2xl font-bold text-gray-800">Al Kahaf Bookstore</h1>
                  <p className="text-xs sm:text-sm text-gray-600">Islamic Books & Publications</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden lg:flex items-center gap-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Chilimbulu Rd, Lusaka</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span>+260 XXX XXX XXX</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* View Toggle & Search */}
        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
            <div className="flex flex-wrap gap-3">
              <Button
                variant={viewType === 'glass' ? 'default' : 'outline'}
                onClick={() => setViewType('glass')}
                className="rounded-full"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Glass
              </Button>
              <Button
                variant={viewType === 'list' ? 'default' : 'outline'}
                onClick={() => setViewType('list')}
                className="rounded-full"
              >
                <List className="w-4 h-4 mr-2" />
                Elegant List
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Categories - New Hover-Only Button Design */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map(category => {
              const categoryColor = categoryColors[category as keyof typeof categoryColors];
              return (
                <div key={category} className="group relative">
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border-2 hover:scale-105 ${
                      selectedCategory === category 
                        ? 'scale-105 shadow-lg' 
                        : 'bg-white/80 backdrop-blur-sm hover:shadow-md'
                    }`}
                    style={{
                      backgroundColor: selectedCategory === category ? categoryColor.dark : 'rgba(255,255,255,0.8)',
                      borderColor: categoryColor.hex,
                      color: selectedCategory === category ? 'white' : categoryColor.dark
                    }}
                  >
                    {category}
                  </button>
                  
                  {/* Hover-only buttons */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none rounded-full"
                    style={{
                      backgroundColor: categoryColor.dark,
                      color: 'white'
                    }}
                  >
                    <div className="flex items-center justify-center h-full px-6 py-3 text-sm font-medium">
                      {category}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Books Grid */}
          <div className={`grid gap-4 sm:gap-6 ${
            viewType === 'list' 
              ? 'grid-cols-1' 
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}>
            {filteredBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                viewType={viewType}
                onAddToCart={handleAddToCart}
                onViewDetails={setSelectedBook}
                glassCardStyle={getGlassCardStyle()}
                listCardStyle={getListCardStyle(book.category)}
                badgeStyle={getBadgeStyle(book.category)}
              />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl sm:text-6xl mb-4">📚</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">No books found</h3>
              <p className="text-sm sm:text-base text-gray-500">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer 
          className="bg-gray-900 text-white py-12 mt-16"
          onDoubleClick={handleAdminAccess}
        >
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                    alt="Al Kahaf Publications" 
                    className="h-8 sm:h-10 w-auto"
                  />
                  <div>
                    <h3 className="font-bold text-base sm:text-lg">Al Kahaf Bookstore</h3>
                    <p className="text-xs sm:text-sm text-gray-400">Islamic Books & Publications</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm">
                  Your trusted source for authentic Islamic books and educational materials in Zambia.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Contact Information</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Chilimbulu Rd, Lusaka, Zambia</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>+260 XXX XXX XXX</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>info@alkahafbooks.zm</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>About Us</p>
                  <p>Shipping Info</p>
                  <p>Return Policy</p>
                  <p>Privacy Policy</p>
                  <p>Terms of Service</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 Al Kahaf Bookstore. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Sidebars */}
      <BookDetailsModal
        book={selectedBook}
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
        onAddToCart={handleAddToCart}
      />
      
      <CartSidebar
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;
