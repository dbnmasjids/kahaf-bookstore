import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AdminApiPanel } from '@/components/AdminApiPanel';
import { Trash2, Edit, Upload, X } from 'lucide-react';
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

const AdminPanel = () => {
  const { toast } = useToast();
  const [showApiPanel, setShowApiPanel] = useState(false);
  const [books, setBooks] = useState<Book[]>([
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
  ]);

  const [newBook, setNewBook] = useState<Omit<Book, 'id'>>({
    title: '',
    description: '',
    price: 0,
    qty: 0,
    image: '',
    category: 'Spirituality'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewBook(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (value: string) => {
    setNewBook(prev => ({ ...prev, category: value }));
  };

  const addBook = () => {
    if (!newBook.title || !newBook.description || !newBook.image) {
      toast({
        title: "Error",
        description: "Please fill in all fields including title, description, and image.",
        variant: "destructive",
      });
      return;
    }

    const newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    const bookToAdd: Book = { id: newId, ...newBook };
    setBooks(prev => [...prev, bookToAdd]);
    setNewBook({
      title: '',
      description: '',
      price: 0,
      qty: 0,
      image: '',
      category: 'Spirituality'
    });
    toast({
      title: "Success",
      description: `${newBook.title} has been added successfully!`,
    });
  };

  const categoryColors = {
    'Spirituality': { hex: '#8B7C93', darker: '#4B3C53' },
    'Biography': { hex: '#5D6B7E', darker: '#3D4B5E' },
    'Inspiration': { hex: '#7A8B6F', darker: '#5A6B4F' },
    'Memoir': { hex: '#9B8079', darker: '#7B6059' },
    'Parenting': { hex: '#C4A590', darker: '#A48570' },
    'Children': { hex: '#8BA4C4', darker: '#6B84A4' },
    'Family': { hex: '#B8956B', darker: '#98754B' },
    'History': { hex: '#999580', darker: '#797560' },
    'Theology': { hex: '#6B645E', darker: '#4B4440' }
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const handleHeaderDoubleClick = () => {
    setShowApiPanel(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Admin API Panel Modal */}
      {showApiPanel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">API Testing Panel</h2>
              <button
                onClick={() => setShowApiPanel(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              <AdminApiPanel />
            </div>
          </div>
        </div>
      )}

      <header 
        className="bg-white shadow-sm border-b sticky top-0 z-40"
        onDoubleClick={handleHeaderDoubleClick}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                alt="Al Kahaf Publications" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Al Kahaf Bookstore</h1>
                <p className="text-sm text-gray-600">Admin Panel</p>
              </div>
            </div>
            
            <div 
              className="px-6 py-2 rounded-full text-sm font-mono text-white shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
                fontFamily: '"SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace',
                fontWeight: '600',
                letterSpacing: '0.5px',
                fontSize: '14px'
              }}
            >
              {getCurrentTime()}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Add New Book Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Book</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Input
                  type="text"
                  name="title"
                  placeholder="Title"
                  value={newBook.title}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={newBook.price.toString()}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Input
                  type="number"
                  name="qty"
                  placeholder="Quantity"
                  value={newBook.qty.toString()}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  value={newBook.image}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="mt-4">
              <Textarea
                name="description"
                placeholder="Description"
                value={newBook.description}
                onChange={handleInputChange}
              />
            </div>
            <div className="mt-4">
              <Select onValueChange={handleCategoryChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(categoryColors).map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button className="mt-6 w-full" onClick={addBook}>
              <Upload className="w-4 h-4 mr-2" />
              Add Book
            </Button>
          </CardContent>
        </Card>

        {/* Manage Books Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Manage Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => {
                const categoryColor = categoryColors[book.category as keyof typeof categoryColors] || { hex: '#6B7280', darker: '#374151' };
                return (
                  <div 
                    key={book.id} 
                    className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow"
                    style={{
                      borderColor: categoryColor.hex,
                      borderWidth: '2px',
                      borderStyle: 'solid',
                      backgroundColor: `${categoryColor.hex}05`
                    }}
                  >
                    <div className="w-full h-32 rounded-lg overflow-hidden mb-4">
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="mb-2 text-xs"
                      style={{
                        backgroundColor: `${categoryColor.hex}20`,
                        color: categoryColor.darker,
                        borderColor: categoryColor.hex,
                        border: `1px solid ${categoryColor.hex}`
                      }}
                    >
                      {book.category}
                    </Badge>
                    <h3 className="font-semibold mb-2 line-clamp-1" style={{ color: categoryColor.darker }}>{book.title}</h3>
                    <p className="text-sm mb-3 line-clamp-2" style={{ color: categoryColor.hex }}>{book.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold" style={{ color: categoryColor.darker }}>ZMW {book.price}</span>
                      <span className="text-sm" style={{ color: categoryColor.hex }}>Stock: {book.qty}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        style={{
                          borderColor: categoryColor.hex,
                          color: categoryColor.hex
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = `${categoryColor.hex}15`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Al Kahaf Bookstore. Admin Panel.</p>
        </div>
      </footer>
    </div>
  );
};

export default AdminPanel;
