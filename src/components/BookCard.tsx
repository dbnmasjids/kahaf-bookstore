import { ShoppingCart, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Book {
  id: number;
  title: string;
  description: string;
  price: number;
  qty: number;
  image: string;
  category: string;
}

interface BookCardProps {
  book: Book;
  viewType: 'glass' | 'list';
  onAddToCart: (book: Book) => void;
  onViewDetails: (book: Book) => void;
  glassTheme?: 'blue' | 'purple' | 'emerald' | 'rose' | 'amber' | 'cyan' | 'indigo' | 'pink' | 'teal' | 'orange';
}

export const BookCard = ({ book, viewType, onAddToCart, onViewDetails, glassTheme = 'blue' }: BookCardProps) => {
  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`;

  const getGlassThemeClasses = () => {
    const themes = {
      blue: {
        cardBg: "bg-blue-500/20",
        cardHover: "hover:bg-blue-500/30",
        buttonBg: "bg-blue-600/90 hover:bg-blue-700",
        borderColor: "border-blue-300/30 hover:border-blue-300/50",
        badgeBg: "bg-blue-100/90"
      },
      purple: {
        cardBg: "bg-purple-500/20",
        cardHover: "hover:bg-purple-500/30",
        buttonBg: "bg-purple-600/90 hover:bg-purple-700",
        borderColor: "border-purple-300/30 hover:border-purple-300/50",
        badgeBg: "bg-purple-100/90"
      },
      emerald: {
        cardBg: "bg-emerald-500/20",
        cardHover: "hover:bg-emerald-500/30",
        buttonBg: "bg-emerald-600/90 hover:bg-emerald-700",
        borderColor: "border-emerald-300/30 hover:border-emerald-300/50",
        badgeBg: "bg-emerald-100/90"
      },
      rose: {
        cardBg: "bg-rose-500/20",
        cardHover: "hover:bg-rose-500/30",
        buttonBg: "bg-rose-600/90 hover:bg-rose-700",
        borderColor: "border-rose-300/30 hover:border-rose-300/50",
        badgeBg: "bg-rose-100/90"
      },
      amber: {
        cardBg: "bg-amber-500/20",
        cardHover: "hover:bg-amber-500/30",
        buttonBg: "bg-amber-600/90 hover:bg-amber-700",
        borderColor: "border-amber-300/30 hover:border-amber-300/50",
        badgeBg: "bg-amber-100/90"
      },
      cyan: {
        cardBg: "bg-cyan-500/20",
        cardHover: "hover:bg-cyan-500/30",
        buttonBg: "bg-cyan-600/90 hover:bg-cyan-700",
        borderColor: "border-cyan-300/30 hover:border-cyan-300/50",
        badgeBg: "bg-cyan-100/90"
      },
      indigo: {
        cardBg: "bg-indigo-500/20",
        cardHover: "hover:bg-indigo-500/30",
        buttonBg: "bg-indigo-600/90 hover:bg-indigo-700",
        borderColor: "border-indigo-300/30 hover:border-indigo-300/50",
        badgeBg: "bg-indigo-100/90"
      },
      pink: {
        cardBg: "bg-pink-500/20",
        cardHover: "hover:bg-pink-500/30",
        buttonBg: "bg-pink-600/90 hover:bg-pink-700",
        borderColor: "border-pink-300/30 hover:border-pink-300/50",
        badgeBg: "bg-pink-100/90"
      },
      teal: {
        cardBg: "bg-teal-500/20",
        cardHover: "hover:bg-teal-500/30",
        buttonBg: "bg-teal-600/90 hover:bg-teal-700",
        borderColor: "border-teal-300/30 hover:border-teal-300/50",
        badgeBg: "bg-teal-100/90"
      },
      orange: {
        cardBg: "bg-orange-500/20",
        cardHover: "hover:bg-orange-500/30",
        buttonBg: "bg-orange-600/90 hover:bg-orange-700",
        borderColor: "border-orange-300/30 hover:border-orange-300/50",
        badgeBg: "bg-orange-100/90"
      }
    };
    return themes[glassTheme];
  };

  if (viewType === 'list') {
    return (
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex gap-4 sm:gap-6">
          <div className="w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 truncate">{book.title}</h3>
              <Badge variant="secondary" className="self-start sm:ml-2 text-xs">{book.category}</Badge>
            </div>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{book.description}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl font-bold text-blue-600">{formatPrice(book.price)}</span>
                <span className="text-sm text-gray-500">Stock: {book.qty}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(book)}
                  className="rounded-full flex-1 sm:flex-none"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  onClick={() => onAddToCart(book)}
                  className="rounded-full bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none"
                  size="sm"
                >
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Glass view with dynamic theming
  const themeClasses = getGlassThemeClasses();
  
  return (
    <div className="group relative">
      <div className={`${themeClasses.cardBg} ${themeClasses.cardHover} backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 border ${themeClasses.borderColor}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />
        <div className="relative z-10">
          <div className="w-full h-40 sm:h-48 rounded-2xl overflow-hidden shadow-lg mb-4">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <Badge variant="secondary" className={`mb-2 ${themeClasses.badgeBg} text-gray-700 text-xs`}>{book.category}</Badge>
          <h3 className="text-base sm:text-lg font-semibold text-white mb-2 drop-shadow-lg line-clamp-1">{book.title}</h3>
          <p className="text-white/90 text-sm mb-4 line-clamp-2 drop-shadow">{book.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg sm:text-2xl font-bold text-white drop-shadow-lg">{formatPrice(book.price)}</span>
            <span className="text-sm text-white/80 drop-shadow">Stock: {book.qty}</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(book)}
              className="rounded-full bg-white/20 border-white/30 text-white hover:bg-white/30 flex-1 text-xs sm:text-sm"
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
            <Button
              onClick={() => onAddToCart(book)}
              className={`rounded-full ${themeClasses.buttonBg} text-white flex-1 text-xs sm:text-sm`}
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
