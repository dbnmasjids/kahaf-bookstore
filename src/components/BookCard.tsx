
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

  // Enhanced mature blue color for list view with stronger contrast
  const matureBlue = '#2A3A5A'; // Much darker, more professional blue
  const matureBlueHover = '#3A4A6A';
  const matureBlueLight = '#4A5A7A';

  if (viewType === 'list') {
    return (
      <div 
        className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300"
        style={{
          ...listCardStyle,
          borderColor: matureBlue,
          borderWidth: '2px',
          borderStyle: 'solid',
          backgroundColor: `${matureBlue}05` // Very light tint background
        }}
      >
        <div className="flex gap-4 sm:gap-6">
          <div className="w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 truncate" style={{ color: matureBlue }}>{book.title}</h3>
              <Badge 
                variant="secondary" 
                className="self-start sm:ml-2 text-xs border font-medium"
                style={{
                  backgroundColor: matureBlue,
                  color: 'white',
                  borderColor: matureBlue
                }}
              >
                {book.category}
              </Badge>
            </div>
            <p className="text-sm mb-4 line-clamp-2" style={{ color: matureBlue }}>{book.description}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl font-bold" style={{ color: matureBlue }}>{formatPrice(book.price)}</span>
                <span className="text-sm font-medium" style={{ color: matureBlue }}>Stock: {book.qty}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(book)}
                  className="rounded-full flex-1 sm:flex-none hover:text-white font-medium"
                  style={{
                    borderColor: matureBlue,
                    color: matureBlue,
                    backgroundColor: 'transparent',
                    borderWidth: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = matureBlue;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = matureBlue;
                  }}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  onClick={() => onAddToCart(book)}
                  className="rounded-full flex-1 sm:flex-none font-medium"
                  size="sm"
                  style={{
                    backgroundColor: matureBlue,
                    color: 'white',
                    borderWidth: '2px',
                    borderColor: matureBlue
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = matureBlueHover;
                    e.currentTarget.style.borderColor = matureBlueHover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = matureBlue;
                    e.currentTarget.style.borderColor = matureBlue;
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

  // Glass view with enhanced theme-based styling and darker colors
  const cardColor = categoryColor || { hex: matureBlue, dark: matureBlue, darker: '#1A2A4A' };
  
  return (
    <div className="group relative">
      <div 
        className="backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105"
        style={{
          ...glassCardStyle,
          backgroundColor: `${cardColor.hex}15`, // Light background tint
          border: `2px solid ${cardColor.hex}`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />
        <div className="relative z-10">
          <div className="w-full h-40 sm:h-48 rounded-2xl overflow-hidden shadow-lg mb-4">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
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
          <h3 className="text-base sm:text-lg font-semibold mb-2 drop-shadow-lg line-clamp-1" style={{ color: cardColor.hex }}>{book.title}</h3>
          <p className="text-sm mb-4 line-clamp-2 drop-shadow" style={{ color: cardColor.hex }}>{book.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg sm:text-2xl font-bold drop-shadow-lg" style={{ color: cardColor.hex }}>{formatPrice(book.price)}</span>
            <span className="text-sm drop-shadow font-medium" style={{ color: cardColor.hex }}>Stock: {book.qty}</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(book)}
              className="rounded-full flex-1 text-xs sm:text-sm font-medium"
              style={{
                backgroundColor: 'white',
                borderColor: cardColor.hex,
                color: cardColor.hex,
                borderWidth: '2px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${cardColor.hex}20`;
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
                backgroundColor: cardColor.hex,
                color: 'white',
                border: `2px solid ${cardColor.hex}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = cardColor.dark;
                e.currentTarget.style.borderColor = cardColor.dark;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = cardColor.hex;
                e.currentTarget.style.borderColor = cardColor.hex;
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
