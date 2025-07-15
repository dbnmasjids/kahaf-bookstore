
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

  // Much darker and more mature blue color for list view
  const matureBlue = '#2C3E50'; // Very dark blue-gray
  const matureBlueHover = '#34495E'; // Slightly lighter for hover
  const matureBlueLight = '#34495E'; // For secondary text

  if (viewType === 'list') {
    return (
      <div 
        className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300"
        style={{
          ...listCardStyle,
          borderColor: matureBlue,
          borderWidth: '2px',
          borderStyle: 'solid',
          backgroundColor: `${matureBlue}05`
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
                  backgroundColor: `${matureBlue}15`,
                  color: matureBlue,
                  borderColor: matureBlue
                }}
              >
                {book.category}
              </Badge>
            </div>
            <p className="text-sm mb-4 line-clamp-2" style={{ color: matureBlueLight }}>{book.description}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-xl sm:text-2xl font-bold" style={{ color: matureBlue }}>{formatPrice(book.price)}</span>
                <span className="text-sm" style={{ color: matureBlueLight }}>Stock: {book.qty}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(book)}
                  className="rounded-full flex-1 sm:flex-none hover:text-white"
                  style={{
                    borderColor: matureBlue,
                    color: matureBlue,
                    backgroundColor: 'transparent'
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
                  className="rounded-full flex-1 sm:flex-none"
                  size="sm"
                  style={{
                    backgroundColor: matureBlue,
                    color: 'white'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = matureBlueHover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = matureBlue;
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

  // Glass view with much darker theme-based styling for better visibility
  const cardColor = categoryColor || { hex: '#2C3E50', dark: '#34495E', darker: '#1A252F' };
  
  // Make colors much darker for better readability
  const darkerCardColor = {
    hex: cardColor.darker, // Use the darkest shade as primary
    dark: cardColor.hex, // Use medium shade for secondary
    darker: '#0F1419' // Even darker for highest contrast
  };

  return (
    <div className="group relative">
      <div 
        className="backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105"
        style={{
          ...glassCardStyle,
          backgroundColor: `${darkerCardColor.hex}20`, // Slightly more opaque for better contrast
          border: `2px solid ${darkerCardColor.hex}`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl" />
        <div className="relative z-10">
          <div className="w-full h-40 sm:h-48 rounded-2xl overflow-hidden shadow-lg mb-4">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <Badge 
            variant="secondary" 
            className="mb-2 text-xs backdrop-blur-sm font-medium"
            style={{
              backgroundColor: darkerCardColor.hex,
              color: 'white',
              borderColor: darkerCardColor.hex,
              border: `1px solid ${darkerCardColor.hex}`
            }}
          >
            {book.category}
          </Badge>
          <h3 className="text-base sm:text-lg font-semibold mb-2 drop-shadow-lg line-clamp-1" style={{ color: darkerCardColor.darker }}>{book.title}</h3>
          <p className="text-sm mb-4 line-clamp-2 drop-shadow" style={{ color: darkerCardColor.hex }}>{book.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg sm:text-2xl font-bold drop-shadow-lg" style={{ color: darkerCardColor.darker }}>{formatPrice(book.price)}</span>
            <span className="text-sm drop-shadow" style={{ color: darkerCardColor.hex }}>Stock: {book.qty}</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(book)}
              className="rounded-full flex-1 text-xs sm:text-sm"
              style={{
                backgroundColor: 'transparent',
                borderColor: darkerCardColor.hex,
                color: darkerCardColor.hex,
                border: `2px solid ${darkerCardColor.hex}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = darkerCardColor.hex;
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = darkerCardColor.hex;
              }}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
            <Button
              onClick={() => onAddToCart(book)}
              className="rounded-full flex-1 text-xs sm:text-sm"
              size="sm"
              style={{
                backgroundColor: darkerCardColor.hex,
                color: 'white',
                border: `1px solid ${darkerCardColor.hex}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = darkerCardColor.darker;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = darkerCardColor.hex;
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
