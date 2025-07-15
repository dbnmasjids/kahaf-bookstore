import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Upload,
  FolderOpen,
  Clock,
  BookOpen,
  TrendingUp,
  Users,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

// Category color mapping
const categoryColors = {
  'All': { hex: '#4B4E52', name: 'Ink Charcoal' },
  'Spirituality': { hex: '#A89DA5', name: 'Dusty Lavender' },
  'Biography': { hex: '#6B7A8F', name: 'Slate Blue' },
  'Inspiration': { hex: '#A8B5A2', name: 'Sage Green' },
  'Memoir': { hex: '#B9A39B', name: 'Warm Taupe' },
  'Parenting': { hex: '#D8C1B2', name: 'Powder Blush' },
  'Children': { hex: '#A7BFD6', name: 'Soft Cornflower' },
  'Family': { hex: '#D6A77A', name: 'Muted Coral' },
  'History': { hex: '#B5B39E', name: 'Olive Mist' },
  'Theology': { hex: '#6B645E', name: 'Warm Graphite' }
};

interface Book {
  id: number;
  title: string;
  description: string;
  price: number;
  qty: number;
  image: string;
  category: string;
}

const initialBooks: Book[] = [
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

const AdminPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [newBook, setNewBook] = useState<Book>({
    id: Date.now(),
    title: '',
    description: '',
    price: 0,
    qty: 0,
    image: '',
    category: 'Spirituality'
  });
  
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return {
      time: date.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      date: date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    };
  };

  const handleAddNew = () => {
    setShowForm(true);
    setEditingBook(null);
    setNewBook({
      id: Date.now(),
      title: '',
      description: '',
      price: 0,
      qty: 0,
      image: '',
      category: 'Spirituality'
    });
  };

  const handleEdit = (book: Book) => {
    setShowForm(false);
    setEditingBook(book);
  };

  const handleDelete = (id: number) => {
    setBooks(prev => prev.filter(book => book.id !== id));
    toast({
      title: "Book Deleted",
      description: "The book has been successfully deleted.",
    });
  };

  const handleSave = () => {
    if (editingBook) {
      // Update existing book
      setBooks(prev => prev.map(book =>
        book.id === editingBook.id ? editingBook : book
      ));
      toast({
        title: "Book Updated",
        description: "The book has been successfully updated.",
      });
      setEditingBook(null);
    } else {
      // Add new book
      setBooks(prev => [...prev, { ...newBook, id: Date.now() }]);
      toast({
        title: "Book Added",
        description: "The book has been successfully added.",
      });
      setShowForm(false);
    }
    // Reset form
    setNewBook({
      id: Date.now(),
      title: '',
      description: '',
      price: 0,
      qty: 0,
      image: '',
      category: 'Spirituality'
    });
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setEditingBook(prev => prev ? { ...prev, image: result } : null);
        setNewBook(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Sample data for charts
  const salesData = [
    { month: 'Jan', sales: 65 },
    { month: 'Feb', sales: 78 },
    { month: 'Mar', sales: 90 },
    { month: 'Apr', sales: 81 },
    { month: 'May', sales: 95 },
    { month: 'Jun', sales: 108 }
  ];

  const categoryData = Object.keys(categoryColors).slice(1).map(category => ({
    name: category,
    value: Math.floor(Math.random() * 30) + 10,
    color: categoryColors[category as keyof typeof categoryColors].hex
  }));

  const { time, date } = formatTime(currentTime);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-poppins">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                alt="Al Kahaf Publications" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                <p className="text-sm text-gray-600">Al Kahaf Bookstore Management</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Enhanced Time Block */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  <div className="text-right">
                    <div className="text-2xl font-bold font-mono tracking-wider">{time}</div>
                    <div className="text-xs opacity-90 font-medium">{date}</div>
                  </div>
                </div>
              </div>
              
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="rounded-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Store
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Dashboard */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">Total Books</p>
                    <p className="text-3xl font-bold">{books.length}</p>
                  </div>
                  <BookOpen className="w-10 h-10 text-blue-200" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">Total Sales</p>
                    <p className="text-3xl font-bold">ZMW 12.5K</p>
                  </div>
                  <DollarSign className="w-10 h-10 text-green-200" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Active Users</p>
                    <p className="text-3xl font-bold">1,247</p>
                  </div>
                  <Users className="w-10 h-10 text-purple-200" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm">Growth</p>
                    <p className="text-3xl font-bold">+23%</p>
                  </div>
                  <TrendingUp className="w-10 h-10 text-orange-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Books by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Book Management */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl">Book Management</CardTitle>
              <Button onClick={handleAddNew} className="rounded-full bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add New Book
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Add/Edit Form */}
            {(showForm || editingBook) && (
              <div className="bg-gray-50 p-6 rounded-xl mb-6 border-2 border-dashed border-gray-300">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  {editingBook ? 'Edit Book' : 'Add New Book'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <Input
                      placeholder="Enter book title"
                      value={editingBook ? editingBook.title : newBook.title}
                      onChange={(e) => editingBook 
                        ? setEditingBook({...editingBook, title: e.target.value})
                        : setNewBook({...newBook, title: e.target.value})
                      }
                      className="rounded-lg"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Theme
                    </label>
                    <select
                      value={editingBook ? editingBook.category : newBook.category}
                      onChange={(e) => editingBook
                        ? setEditingBook({...editingBook, category: e.target.value})
                        : setNewBook({...newBook, category: e.target.value})
                      }
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      style={{
                        backgroundColor: categoryColors[(editingBook ? editingBook.category : newBook.category) as keyof typeof categoryColors]?.hex + '10',
                        borderColor: categoryColors[(editingBook ? editingBook.category : newBook.category) as keyof typeof categoryColors]?.hex + '50'
                      }}
                    >
                      {Object.keys(categoryColors).slice(1).map(category => (
                        <option key={category} value={category}>
                          {category} - {categoryColors[category as keyof typeof categoryColors].name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price (ZMW)
                    </label>
                    <Input
                      type="number"
                      placeholder="Enter price"
                      value={editingBook ? editingBook.price : newBook.price}
                      onChange={(e) => editingBook
                        ? setEditingBook({...editingBook, price: Number(e.target.value)})
                        : setNewBook({...newBook, price: Number(e.target.value)})
                      }
                      className="rounded-lg"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity (Qty)
                    </label>
                    <Input
                      type="number"
                      placeholder="Enter quantity"
                      value={editingBook ? editingBook.qty : newBook.qty}
                      onChange={(e) => editingBook
                        ? setEditingBook({...editingBook, qty: Number(e.target.value)})
                        : setNewBook({...newBook, qty: Number(e.target.value)})
                      }
                      className="rounded-lg"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      placeholder="Enter book description"
                      value={editingBook ? editingBook.description : newBook.description}
                      onChange={(e) => editingBook
                        ? setEditingBook({...editingBook, description: e.target.value})
                        : setNewBook({...newBook, description: e.target.value})
                      }
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical min-h-[100px]"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image
                    </label>
                    <div className="flex gap-4 items-center">
                      <Input
                        placeholder="Enter image URL"
                        value={editingBook ? editingBook.image : newBook.image}
                        onChange={(e) => editingBook
                          ? setEditingBook({...editingBook, image: e.target.value})
                          : setNewBook({...newBook, image: e.target.value})
                        }
                        className="rounded-lg flex-1"
                      />
                      <Button
                        type="button"
                        onClick={openFileDialog}
                        variant="outline"
                        className="rounded-lg"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload
                      </Button>
                      <Button
                        type="button"
                        onClick={openFileDialog}
                        variant="outline"
                        className="rounded-lg"
                      >
                        <FolderOpen className="w-4 h-4 mr-2" />
                        Browse
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <Button onClick={handleSave} className="rounded-full bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Book
                  </Button>
                  <Button onClick={handleCancel} variant="outline" className="rounded-full">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Books List */}
            <div className="space-y-4">
              {books.map(book => {
                const categoryColor = categoryColors[book.category as keyof typeof categoryColors];
                const darkerColor = categoryColor ? `${categoryColor.hex}CC` : '#4B4E52CC';
                
                return (
                  <div 
                    key={book.id} 
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border-2"
                    style={{ borderColor: categoryColor?.hex + '40' || '#4B4E5240' }}
                  >
                    <div className="flex items-center gap-4">
                      <img 
                        src={book.image} 
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded-lg shadow"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{book.title}</h4>
                          <Badge 
                            style={{ 
                              backgroundColor: categoryColor?.hex + '20',
                              color: darkerColor,
                              borderColor: categoryColor?.hex + '40'
                            }}
                            className="border"
                          >
                            {book.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{book.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Price: ZMW {book.price}</span>
                          <span>Stock: {book.qty}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleEdit(book)}
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(book.id)}
                          variant="destructive"
                          size="sm"
                          className="rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm text-gray-400">
            &copy; 2025 Al Kahaf Bookstore. Admin Panel
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AdminPanel;
