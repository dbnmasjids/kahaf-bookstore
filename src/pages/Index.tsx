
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
  const [glassTheme, setGlassTheme] = useState<'blue' | 'purple' | 'emerald' | 'rose' | 'amber' | 'cyan' | 'indigo' | 'pink' | 'teal' | 'orange'>('blue');
  const { toast } = useToast();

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

  const getGlassThemeClasses = () => {
    const themes = {
      blue: {
        background: "bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900",
        cardBg: "bg-blue-500/20",
        cardHover: "hover:bg-blue-500/30",
        buttonBg: "bg-blue-600/90 hover:bg-blue-700",
        borderColor: "border-blue-300/30 hover:border-blue-300/50"
      },
      purple: {
        background: "bg-gradient-to-br from-purple-900 via-violet-900 to-pink-900",
        cardBg: "bg-purple-500/20",
        cardHover: "hover:bg-purple-500/30",
        buttonBg: "bg-purple-600/90 hover:bg-purple-700",
        borderColor: "border-purple-300/30 hover:border-purple-300/50"
      },
      emerald: {
        background: "bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900",
        cardBg: "bg-emerald-500/20",
        cardHover: "hover:bg-emerald-500/30",
        buttonBg: "bg-emerald-600/90 hover:bg-emerald-700",
        borderColor: "border-emerald-300/30 hover:border-emerald-300/50"
      },
      rose: {
        background: "bg-gradient-to-br from-rose-900 via-pink-900 to-red-900",
        cardBg: "bg-rose-500/20",
        cardHover: "hover:bg-rose-500/30",
        buttonBg: "bg-rose-600/90 hover:bg-rose-700",
        borderColor: "border-rose-300/30 hover:border-rose-300/50"
      },
      amber: {
        background: "bg-gradient-to-br from-amber-900 via-yellow-900 to-orange-900",
        cardBg: "bg-amber-500/20",
        cardHover: "hover:bg-amber-500/30",
        buttonBg: "bg-amber-600/90 hover:bg-amber-700",
        borderColor: "border-amber-300/30 hover:border-amber-300/50"
      },
      cyan: {
        background: "bg-gradient-to-br from-cyan-900 via-blue-900 to-slate-900",
        cardBg: "bg-cyan-500/20",
        cardHover: "hover:bg-cyan-500/30",
        buttonBg: "bg-cyan-600/90 hover:bg-cyan-700",
        borderColor: "border-cyan-300/30 hover:border-cyan-300/50"
      },
      indigo: {
        background: "bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900",
        cardBg: "bg-indigo-500/20",
        cardHover: "hover:bg-indigo-500/30",
        buttonBg: "bg-indigo-600/90 hover:bg-indigo-700",
        borderColor: "border-indigo-300/30 hover:border-indigo-300/50"
      },
      pink: {
        background: "bg-gradient-to-br from-pink-900 via-rose-900 to-red-900",
        cardBg: "bg-pink-500/20",
        cardHover: "hover:bg-pink-500/30",
        buttonBg: "bg-pink-600/90 hover:bg-pink-700",
        borderColor: "border-pink-300/30 hover:border-pink-300/50"
      },
      teal: {
        background: "bg-gradient-to-br from-teal-900 via-emerald-900 to-green-900",
        cardBg: "bg-teal-500/20",
        cardHover: "hover:bg-teal-500/30",
        buttonBg: "bg-teal-600/90 hover:bg-teal-700",
        borderColor: "border-teal-300/30 hover:border-teal-300/50"
      },
      orange: {
        background: "bg-gradient-to-br from-orange-900 via-red-900 to-pink-900",
        cardBg: "bg-orange-500/20",
        cardHover: "hover:bg-orange-500/30",
        buttonBg: "bg-orange-600/90 hover:bg-orange-700",
        borderColor: "border-orange-300/30 hover:border-orange-300/50"
      }
    };
    return themes[glassTheme];
  };

  const getBackgroundClass = () => {
    if (viewType === 'glass') {
      return `min-h-screen ${getGlassThemeClasses().background} relative`;
    }
    return "min-h-screen bg-gradient-to-br from-gray-50 to-blue-50";
  };

  const getContainerClass = () => {
    if (viewType === 'glass') {
      return "relative z-10";
    }
    return "";
  };

  const themeColors = [
    { name: 'blue', label: 'Ocean', bgColor: 'bg-blue-600', textColor: 'text-white' },
    { name: 'purple', label: 'Cosmic', bgColor: 'bg-purple-600', textColor: 'text-white' },
    { name: 'emerald', label: 'Forest', bgColor: 'bg-emerald-600', textColor: 'text-white' },
    { name: 'rose', label: 'Sunset', bgColor: 'bg-rose-600', textColor: 'text-white' },
    { name: 'amber', label: 'Golden', bgColor: 'bg-amber-600', textColor: 'text-white' },
    { name: 'cyan', label: 'Arctic', bgColor: 'bg-cyan-600', textColor: 'text-white' },
    { name: 'indigo', label: 'Royal', bgColor: 'bg-indigo-600', textColor: 'text-white' },
    { name: 'pink', label: 'Bloom', bgColor: 'bg-pink-600', textColor: 'text-white' },
    { name: 'teal', label: 'Marine', bgColor: 'bg-teal-600', textColor: 'text-white' },
    { name: 'orange', label: 'Flame', bgColor: 'bg-orange-600', textColor: 'text-white' }
  ];

  const handleAdminAccess = () => {
    navigate('/admin');
  };

  return (
    <div className={getBackgroundClass()}>
      {viewType === 'glass' && (
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(/lovable-uploads/246547cb-e4be-48ef-9930-05804ffea222.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
      )}
      
      <div className={getContainerClass()}>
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
                  <h1 className="text-lg sm:text-2xl font-bold text-gray-800">Al Kahaf Bookshop</h1>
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

            {/* Theme Color Buttons - Only show for glass view */}
            {viewType === 'glass' && (
              <div className="flex gap-2 items-center flex-wrap">
                <span className="text-sm text-white/80 font-medium hidden sm:block">Theme:</span>
                <div className="flex gap-2 flex-wrap">
                  {themeColors.map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => setGlassTheme(theme.name as any)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${theme.bgColor} ${theme.textColor} ${
                        glassTheme === theme.name 
                          ? 'scale-110 shadow-lg ring-2 ring-white/50' 
                          : 'hover:scale-105 opacity-80 hover:opacity-100'
                      }`}
                      title={theme.label}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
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

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(category => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'secondary'}
                className="cursor-pointer px-3 sm:px-4 py-2 rounded-full hover:scale-105 transition-transform text-xs sm:text-sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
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
                glassTheme={glassTheme}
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
                    <h3 className="font-bold text-base sm:text-lg">Al Kahaf Bookshop</h3>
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
              <p>&copy; 2025 Al Kahaf Publications. All rights reserved.</p>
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
