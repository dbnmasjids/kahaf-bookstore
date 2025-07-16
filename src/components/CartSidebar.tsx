
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartSidebarProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
}

export const CartSidebar = ({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: CartSidebarProps) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`;

  // Blue-900 theme consistent with site updates
  const blueTheme = '#172554';
  const blueThemeHover = '#1e40af';

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          className="fixed top-6 right-6 z-50 rounded-full shadow-lg font-medium"
          style={{
            backgroundColor: blueTheme,
            color: 'white',
            borderWidth: '2px',
            borderColor: blueTheme
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = blueThemeHover;
            e.currentTarget.style.borderColor = blueThemeHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = blueTheme;
            e.currentTarget.style.borderColor = blueTheme;
          }}
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Cart
          {itemCount > 0 && (
            <Badge 
              variant="secondary" 
              className="ml-2 font-medium"
              style={{
                backgroundColor: 'white',
                color: blueTheme,
                borderColor: blueTheme,
                border: `1px solid ${blueTheme}`
              }}
            >
              {itemCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2" style={{ color: blueTheme }}>
            <ShoppingCart className="w-5 h-5" />
            Shopping Cart ({itemCount} items)
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 rounded-2xl" style={{ backgroundColor: `${blueTheme}08` }}>
                <div className="w-16 h-20 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-1 text-sm" style={{ color: blueTheme }}>{item.title}</h4>
                  <p className="font-semibold mb-2" style={{ color: blueTheme }}>{formatPrice(item.price)}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        className="w-8 h-8 rounded-full p-0"
                        style={{
                          borderColor: blueTheme,
                          color: blueTheme
                        }}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium" style={{ color: blueTheme }}>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full p-0"
                        style={{
                          borderColor: blueTheme,
                          color: blueTheme
                        }}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="mt-6 pt-6 border-t">
            <div 
              className="rounded-2xl p-4 mb-4"
              style={{ backgroundColor: `${blueTheme}10` }}
            >
              <div className="flex justify-between items-center mb-2">
                <span style={{ color: blueTheme }}>Subtotal:</span>
                <span className="font-semibold" style={{ color: blueTheme }}>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span style={{ color: blueTheme }}>Delivery:</span>
                <span className="font-semibold text-green-600">
                  {total >= 500 ? 'Free' : 'ZMW 50'}
                </span>
              </div>
              <div className="border-t pt-2 flex justify-between items-center">
                <span className="text-lg font-bold" style={{ color: blueTheme }}>Total:</span>
                <span 
                  className="text-xl font-bold"
                  style={{ color: blueTheme }}
                >
                  {formatPrice(total + (total >= 500 ? 0 : 50))}
                </span>
              </div>
            </div>
            
            <Button
              onClick={onCheckout}
              className="w-full rounded-2xl text-white py-4 text-lg font-medium"
              size="lg"
              style={{
                backgroundColor: blueTheme,
                borderWidth: '2px',
                borderColor: blueTheme
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = blueThemeHover;
                e.currentTarget.style.borderColor = blueThemeHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = blueTheme;
                e.currentTarget.style.borderColor = blueTheme;
              }}
            >
              Proceed to Checkout
            </Button>
            
            <p className="text-center text-xs text-gray-500 mt-3">
              Secure checkout • Free delivery over ZMW 500
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
