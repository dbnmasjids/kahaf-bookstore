
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, MapPin, Phone, Mail } from 'lucide-react';

interface Book {
  id: number;
  title: string;
  description: string;
  price: number;
  qty: number;
  image: string;
  category: string;
}

interface BookDetailsModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (book: Book) => void;
}

export const BookDetailsModal = ({ book, isOpen, onClose, onAddToCart }: BookDetailsModalProps) => {
  if (!book) return null;

  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800">{book.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="w-full h-80 rounded-2xl overflow-hidden shadow-lg">
              <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Store Information
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Chilimbulu Rd, Lusaka, Zambia
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +260 XXX XXX XXX
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@alkahafbooks.zm
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-4">{book.category}</Badge>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">{book.title}</h2>
              <p className="text-gray-600 leading-relaxed">{book.description}</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-blue-600">{formatPrice(book.price)}</span>
                <span className="text-lg text-gray-600">Stock: {book.qty} available</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Category:</span>
                  <span className="font-medium">{book.category}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Availability:</span>
                  <span className="font-medium text-green-600">In Stock</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Delivery:</span>
                  <span className="font-medium">2-3 business days</span>
                </div>
              </div>
            </div>
            
            <Button
              onClick={() => onAddToCart(book)}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-medium"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart - {formatPrice(book.price)}
            </Button>
            
            <div className="text-center text-sm text-gray-500">
              <p>Free delivery for orders over ZMW 500</p>
              <p>Secure payment & authentic Islamic books</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
