import { ShoppingCart, Eye } from 'lucide-react';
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
  glassCardStyle?: React.CSSProperties;
  listCardStyle?: React.CSSProperties;
  badgeStyle?: React.CSSProperties;
  categoryColor?: {
    hex: string;
    dark: string;
    darker: string;
  };
}

export const BookCard = ({ 
  book, 
  viewType, 
  onAddToCart, 
  onViewDetails, 
  glassCardStyle = {},
  listCardStyle = {},
  badgeStyle = {},
  categoryColor
}: BookCardProps) => {
  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`;

  // Blue-900 theme for consistency
  const blueTheme = '#172554'; // blue-900

  if (viewType === 'list') {
    return (
      <div 
        className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2"
        style={{
          borderColor: blueTheme,
          backgroundColor: `${blueTheme}05`
        }}
      >
        <div className="flex gap-4 sm:gap-6">
          <div className="w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
              <h3 
                className="text-lg sm:text-xl font-semibold mb-2 truncate"
                style={{ color: blueTheme }}
              >
                {book.title}
              </h3>
              <Badge 
                variant="secondary" 
                className="self-start sm:ml-2 text-xs border font-medium"
                style={{
                  backgroundColor: blueTheme,
                  color: 'white',
                  borderColor: blueTheme
                }}
              >
                {book.category}
              </Badge>
            </div>
            <p 
              className="text-sm mb-4 line-clamp-2"
              style={{ color: blueTheme }}
            >
              {book.description}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span 
                  className="text-xl sm:text-2xl font-bold"
                  style={{ color: blueTheme }}
                >
                  {formatPrice(book.price)}
                </span>
                <span 
                  className="text-sm font-medium"
                  style={{ color: blueTheme }}
                >
                  Stock: {book.qty}
                </span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(book)}
                  className="rounded-full flex-1 sm:flex-none hover:text-white font-medium border-2"
                  style={{
                    borderColor: blueTheme,
                    color: blueTheme,
                    backgroundColor: 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = blueTheme;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = blueTheme;
                  }}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  onClick={() => onAddToCart(book)}
                  className="rounded-full flex-1 sm:flex-none font-medium border-2"
                  size="sm"
                  style={{
                    backgroundColor: blueTheme,
                    color: 'white',
                    borderColor: blueTheme
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1e40af'; // blue-800
                    e.currentTarget.style.borderColor = '#1e40af';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = blueTheme;
                    e.currentTarget.style.borderColor = blueTheme;
                  }}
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

  // Glass view with improved image handling and darker colors
  const cardColor = categoryColor || { hex: '#1E3A8A', dark: '#1E40AF', darker: '#1D4ED8' };
  
  return (
    <div className="group relative">
      <div 
        className="backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105"
        style={{
          ...glassCardStyle,
          backgroundColor: `${cardColor.hex}15`,
          border: `2px solid ${cardColor.hex}`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />
        <div className="relative z-10">
          {/* Improved image container with better aspect ratio and positioning */}
          <div className="w-full h-48 sm:h-56 rounded-2xl overflow-hidden shadow-lg mb-4 bg-gray-100">
            <img 
              src={book.image} 
              alt={book.title} 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 bg-white"
              style={{ objectPosition: 'center' }}
            />
          </div>
          <Badge 
            variant="secondary" 
            className="mb-2 text-xs backdrop-blur-sm font-medium"
            style={{
              backgroundColor: cardColor.hex,
              color: 'white',
              borderColor: cardColor.hex,
              border: `2px solid ${cardColor.hex}`
            }}
          >
            {book.category}
          </Badge>
          <h3 className="text-base sm:text-lg font-semibold mb-2 drop-shadow-lg line-clamp-1" style={{ color: cardColor.darker }}>{book.title}</h3>
          <p className="text-sm mb-4 line-clamp-2 drop-shadow" style={{ color: cardColor.darker }}>{book.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg sm:text-2xl font-bold drop-shadow-lg" style={{ color: cardColor.darker }}>{formatPrice(book.price)}</span>
            <span className="text-sm drop-shadow font-medium" style={{ color: cardColor.darker }}>Stock: {book.qty}</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(book)}
              className="rounded-full flex-1 text-xs sm:text-sm font-medium"
              style={{
                backgroundColor: 'white',
                borderColor: cardColor.darker,
                color: cardColor.darker,
                borderWidth: '2px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${cardColor.darker}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
              }}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
            <Button
              onClick={() => onAddToCart(book)}
              className="rounded-full flex-1 text-xs sm:text-sm font-medium"
              size="sm"
              style={{
                backgroundColor: cardColor.darker,
                color: 'white',
                border: `2px solid ${cardColor.darker}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = cardColor.hex;
                e.currentTarget.style.borderColor = cardColor.hex;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = cardColor.darker;
                e.currentTarget.style.borderColor = cardColor.darker;
              }}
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
