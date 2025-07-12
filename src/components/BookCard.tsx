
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
  viewType: 'grid' | 'glass' | 'list';
  onAddToCart: (book: Book) => void;
  onViewDetails: (book: Book) => void;
}

export const BookCard = ({ book, viewType, onAddToCart, onViewDetails }: BookCardProps) => {
  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`;

  if (viewType === 'list') {
    return (
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex gap-6">
          <div className="w-24 h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{book.title}</h3>
              <Badge variant="secondary" className="ml-2">{book.category}</Badge>
            </div>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{book.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-blue-600">{formatPrice(book.price)}</span>
                <span className="text-sm text-gray-500">Stock: {book.qty}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(book)}
                  className="rounded-full"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  onClick={() => onAddToCart(book)}
                  className="rounded-full bg-blue-600 hover:bg-blue-700"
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

  if (viewType === 'glass') {
    return (
      <div className="group relative">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/30 hover:border-white/50 hover:bg-white/30">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />
          <div className="relative z-10">
            <div className="w-full h-48 rounded-2xl overflow-hidden shadow-lg mb-4">
              <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <Badge variant="secondary" className="mb-2 bg-white/90 text-gray-700">{book.category}</Badge>
            <h3 className="text-lg font-semibold text-white mb-2 drop-shadow-lg">{book.title}</h3>
            <p className="text-white/90 text-sm mb-4 line-clamp-2 drop-shadow">{book.description}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-white drop-shadow-lg">{formatPrice(book.price)}</span>
              <span className="text-sm text-white/80 drop-shadow">Stock: {book.qty}</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails(book)}
                className="rounded-full bg-white/20 border-white/30 text-white hover:bg-white/30 flex-1"
              >
                <Eye className="w-4 h-4 mr-1" />
                View
              </Button>
              <Button
                onClick={() => onAddToCart(book)}
                className="rounded-full bg-blue-600/90 hover:bg-blue-700 text-white flex-1"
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
  }

  // Default grid view
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className="w-full h-56 rounded-2xl overflow-hidden shadow-md mb-4">
        <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <Badge variant="secondary" className="mb-2">{book.category}</Badge>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{book.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{book.description}</p>
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl font-bold text-blue-600">{formatPrice(book.price)}</span>
        <span className="text-sm text-gray-500">Stock: {book.qty}</span>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(book)}
          className="rounded-full flex-1"
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button
          onClick={() => onAddToCart(book)}
          className="rounded-full bg-blue-600 hover:bg-blue-700 flex-1"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-1" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};
