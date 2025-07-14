import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Plus, Edit, Trash2, Save, Clock, Users, BookOpen, TrendingUp, Palette, ShoppingCart, Eye, Star } from 'lucide-react';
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

interface DiscountCode {
  id: string;
  code: string;
  bookId: number;
  discount: number;
  isPercentage: boolean;
  expiryDate: string;
  isActive: boolean;
}

interface StoreInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  description: string;
}

const AdminPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [multiColorMode, setMultiColorMode] = useState(true);
  const [defaultTheme, setDefaultTheme] = useState('blue');
  
  // Book management state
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
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [newBook, setNewBook] = useState<Partial<Book>>({
    title: '',
    description: '',
    price: 0,
    qty: 0,
    image: '',
    category: ''
  });

  // Store info state
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    name: 'Al Kahaf Bookshop',
    address: 'Chilimbulu Rd, Lusaka, Zambia',
    phone: '+260 XXX XXX XXX',
    email: 'info@alkahafbooks.zm',
    description: 'Your trusted source for authentic Islamic books and educational materials in Zambia.'
  });

  // Discount codes state
  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>([]);
  const [newDiscount, setNewDiscount] = useState({
    code: '',
    bookId: 0,
    discount: 0,
    isPercentage: true,
    expiryDate: ''
  });

  // Categories for dropdown
  const categories = ['Spirituality', 'Biography', 'Inspiration', 'Memoir', 'Parenting', 'Children', 'Family', 'History', 'Theology'];

  // Theme colors for admin selection
  const themeColors = [
    { name: 'slate', label: 'Stone', bgColor: 'bg-slate-600' },
    { name: 'emerald', label: 'Forest', bgColor: 'bg-emerald-600' },
    { name: 'blue', label: 'Ocean', bgColor: 'bg-blue-600' },
    { name: 'purple', label: 'Cosmic', bgColor: 'bg-purple-600' },
    { name: 'rose', label: 'Sunset', bgColor: 'bg-rose-600' },
    { name: 'amber', label: 'Golden', bgColor: 'bg-amber-600' },
    { name: 'cyan', label: 'Arctic', bgColor: 'bg-cyan-600' },
    { name: 'indigo', label: 'Royal', bgColor: 'bg-indigo-600' },
    { name: 'pink', label: 'Bloom', bgColor: 'bg-pink-600' },
    { name: 'teal', label: 'Marine', bgColor: 'bg-teal-600' }
  ];

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSaveBook = () => {
    if (editingBook) {
      setBooks(books.map(book => book.id === editingBook.id ? editingBook : book));
      setEditingBook(null);
    } else if (newBook.title) {
      const book: Book = {
        id: Date.now(),
        title: newBook.title!,
        description: newBook.description!,
        price: newBook.price!,
        qty: newBook.qty!,
        image: newBook.image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
        category: newBook.category!
      };
      setBooks([...books, book]);
      setNewBook({ title: '', description: '', price: 0, qty: 0, image: '', category: '' });
    }
    setLastUpdated(new Date());
    toast({
      title: "Success",
      description: "Book information updated successfully",
    });
  };

  const handleDeleteBook = (id: number) => {
    setBooks(books.filter(book => book.id !== id));
    setLastUpdated(new Date());
    toast({
      title: "Book Deleted",
      description: "Book has been removed from inventory",
    });
  };

  const handleSaveDiscount = () => {
    if (newDiscount.code && newDiscount.bookId && newDiscount.discount) {
      const discount: DiscountCode = {
        id: Date.now().toString(),
        ...newDiscount,
        isActive: true
      };
      setDiscountCodes([...discountCodes, discount]);
      setNewDiscount({ code: '', bookId: 0, discount: 0, isPercentage: true, expiryDate: '' });
      toast({
        title: "Discount Created",
        description: `Discount code "${discount.code}" has been created`,
      });
    }
  };

  const handleUpdateStoreInfo = () => {
    setLastUpdated(new Date());
    toast({
      title: "Store Info Updated",
      description: "Store information has been updated successfully",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-GB', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Mock data for dashboard
  const salesData = [
    { month: 'Jan', sales: 65 },
    { month: 'Feb', sales: 45 },
    { month: 'Mar', sales: 78 },
    { month: 'Apr', sales: 52 },
    { month: 'May', sales: 89 },
    { month: 'Jun', sales: 67 }
  ];

  const topBooks = books.slice(0, 5).map(book => ({
    ...book,
    sales: Math.floor(Math.random() * 50) + 10
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-['Poppins']">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button onClick={() => navigate('/')} variant="outline" size="sm" className="rounded-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <img 
                src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                alt="Al Kahaf Publications" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                <p className="text-gray-600">Al Kahaf Bookshop Management</p>
              </div>
            </div>
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-90">Current Time</div>
                    <div className="text-xl font-mono font-bold">{formatTime(currentTime)}</div>
                    <div className="text-xs opacity-80">{currentTime.toLocaleDateString()}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Activity Log */}
        {lastUpdated && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-800">Last Updated:</span>
              <span className="text-sm text-emerald-700">{formatDateTime(lastUpdated)}</span>
            </div>
          </div>
        )}

        <Tabs defaultValue="books" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-white rounded-2xl shadow-lg p-1">
            <TabsTrigger value="books" className="rounded-xl">Books</TabsTrigger>
            <TabsTrigger value="store" className="rounded-xl">Store Info</TabsTrigger>
            <TabsTrigger value="discounts" className="rounded-xl">Discounts</TabsTrigger>
            <TabsTrigger value="colors" className="rounded-xl">Colors</TabsTrigger>
            <TabsTrigger value="dashboard" className="rounded-xl">Dashboard</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl">Settings</TabsTrigger>
          </TabsList>

          {/* Books Management */}
          <TabsContent value="books">
            <div className="grid gap-6">
              {/* Add New Book */}
              <Card className="shadow-xl border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-2xl">
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Book
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
                      <Input
                        placeholder="Enter book title"
                        value={newBook.title}
                        onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                        className="rounded-xl border-2 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                      <Select value={newBook.category} onValueChange={(value) => setNewBook({...newBook, category: value})}>
                        <SelectTrigger className="rounded-xl border-2 focus:border-blue-500">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Price (ZMW)</label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={newBook.price}
                        onChange={(e) => setNewBook({...newBook, price: Number(e.target.value)})}
                        className="rounded-xl border-2 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Stock Quantity</label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={newBook.qty}
                        onChange={(e) => setNewBook({...newBook, qty: Number(e.target.value)})}
                        className="rounded-xl border-2 focus:border-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
                      <Input
                        placeholder="https://example.com/image.jpg"
                        value={newBook.image}
                        onChange={(e) => setNewBook({...newBook, image: e.target.value})}
                        className="rounded-xl border-2 focus:border-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Book Description</label>
                      <Textarea
                        placeholder="Enter detailed book description"
                        value={newBook.description}
                        onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                        className="rounded-xl border-2 focus:border-blue-500 h-32"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button onClick={handleSaveBook} className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3">
                        <Save className="w-4 h-4 mr-2" />
                        Add Book to Inventory
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Books */}
              <Card className="shadow-xl border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-2xl">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Manage Books ({books.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {books.map((book) => (
                      <div key={book.id} className="border-2 border-gray-100 rounded-2xl p-4 hover:shadow-lg transition-shadow">
                        {editingBook?.id === book.id ? (
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                              <Input
                                value={editingBook.title}
                                onChange={(e) => setEditingBook({...editingBook, title: e.target.value})}
                                className="rounded-xl"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                              <Select value={editingBook.category} onValueChange={(value) => setEditingBook({...editingBook, category: value})}>
                                <SelectTrigger className="rounded-xl">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map(category => (
                                    <SelectItem key={category} value={category}>{category}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Price</label>
                              <Input
                                type="number"
                                value={editingBook.price}
                                onChange={(e) => setEditingBook({...editingBook, price: Number(e.target.value)})}
                                className="rounded-xl"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Stock</label>
                              <Input
                                type="number"
                                value={editingBook.qty}
                                onChange={(e) => setEditingBook({...editingBook, qty: Number(e.target.value)})}
                                className="rounded-xl"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                              <Textarea
                                value={editingBook.description}
                                onChange={(e) => setEditingBook({...editingBook, description: e.target.value})}
                                className="rounded-xl"
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={handleSaveBook} size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700">
                                <Save className="w-4 h-4 mr-1" />
                                Save
                              </Button>
                              <Button onClick={() => setEditingBook(null)} variant="outline" size="sm" className="rounded-full">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-4">
                                <img src={book.image} alt={book.title} className="w-16 h-20 object-cover rounded-xl shadow-md" />
                                <div className="flex-1">
                                  <h3 className="font-bold text-lg text-gray-800">{book.title}</h3>
                                  <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                                    <Badge variant="secondary" className="rounded-full">{book.category}</Badge>
                                    <span className="font-semibold text-green-600">ZMW {book.price}</span>
                                    <span>Stock: {book.qty}</span>
                                  </div>
                                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{book.description}</p>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2 ml-4">
                              <Button onClick={() => setEditingBook(book)} size="sm" variant="outline" className="rounded-full">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button onClick={() => handleDeleteBook(book.id)} size="sm" variant="destructive" className="rounded-full">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Store Info */}
          <TabsContent value="store">
            <Card className="shadow-xl border-0 bg-white rounded-2xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-2xl">
                <CardTitle>Store Information</CardTitle>
                <CardDescription className="text-purple-100">Update store details and global information</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Store Name</label>
                    <Input
                      value={storeInfo.name}
                      onChange={(e) => setStoreInfo({...storeInfo, name: e.target.value})}
                      className="rounded-xl border-2 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <Input
                      value={storeInfo.email}
                      onChange={(e) => setStoreInfo({...storeInfo, email: e.target.value})}
                      className="rounded-xl border-2 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <Input
                      value={storeInfo.phone}
                      onChange={(e) => setStoreInfo({...storeInfo, phone: e.target.value})}
                      className="rounded-xl border-2 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <Input
                      value={storeInfo.address}
                      onChange={(e) => setStoreInfo({...storeInfo, address: e.target.value})}
                      className="rounded-xl border-2 focus:border-purple-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Store Description</label>
                  <Textarea
                    value={storeInfo.description}
                    onChange={(e) => setStoreInfo({...storeInfo, description: e.target.value})}
                    className="rounded-xl border-2 focus:border-purple-500 h-32"
                  />
                </div>
                <Button onClick={handleUpdateStoreInfo} className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3">
                  <Save className="w-4 h-4 mr-2" />
                  Update Store Information
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dashboard */}
          <TabsContent value="dashboard">
            <div className="grid gap-6">
              {/* Stats Cards */}
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm font-medium">Total Books</p>
                        <p className="text-3xl font-bold">{books.length}</p>
                        <p className="text-blue-200 text-xs mt-1">{books.reduce((sum, book) => sum + book.qty, 0)} in stock</p>
                      </div>
                      <BookOpen className="w-8 h-8 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-xl border-0 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-emerald-100 text-sm font-medium">Categories</p>
                        <p className="text-3xl font-bold">{new Set(books.map(book => book.category)).size}</p>
                        <p className="text-emerald-200 text-xs mt-1">Active categories</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-emerald-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-xl border-0 bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm font-medium">Avg Price</p>
                        <p className="text-3xl font-bold">ZMW {Math.round(books.reduce((sum, book) => sum + book.price, 0) / books.length)}</p>
                        <p className="text-purple-200 text-xs mt-1">Per book</p>
                      </div>
                      <ShoppingCart className="w-8 h-8 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-xl border-0 bg-gradient-to-br from-rose-600 to-rose-700 text-white rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-rose-100 text-sm font-medium">Total Value</p>
                        <p className="text-3xl font-bold">ZMW {books.reduce((sum, book) => sum + (book.price * book.qty), 0).toLocaleString()}</p>
                        <p className="text-rose-200 text-xs mt-1">Inventory value</p>
                      </div>
                      <Star className="w-8 h-8 text-rose-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Books */}
              <Card className="shadow-xl border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-2xl">
                  <CardTitle>Top Performing Books</CardTitle>
                  <CardDescription className="text-indigo-100">Best selling books in your inventory</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {topBooks.map((book, index) => (
                      <div key={book.id} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center justify-center w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full font-semibold text-sm">
                          {index + 1}
                        </div>
                        <img src={book.image} alt={book.title} className="w-12 h-16 object-cover rounded-lg shadow-sm" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{book.title}</h4>
                          <p className="text-sm text-gray-600">{book.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-indigo-600">{book.sales} sales</p>
                          <p className="text-sm text-gray-500">ZMW {book.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Other tabs remain the same but with improved styling */}
          <TabsContent value="discounts">
            <div className="grid gap-6">
              <Card className="shadow-xl border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-t-2xl">
                  <CardTitle>Create Discount Code</CardTitle>
                </CardHeader>
                <CardContent className="p-6 grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Discount Code</label>
                    <Input
                      placeholder="Enter discount code"
                      value={newDiscount.code}
                      onChange={(e) => setNewDiscount({...newDiscount, code: e.target.value})}
                      className="rounded-xl border-2 focus:border-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Select Book</label>
                    <select
                      className="flex h-10 w-full rounded-xl border-2 border-input bg-background px-3 py-2 text-sm focus:border-pink-500"
                      value={newDiscount.bookId}
                      onChange={(e) => setNewDiscount({...newDiscount, bookId: Number(e.target.value)})}
                    >
                      <option value={0}>Select Book</option>
                      {books.map(book => (
                        <option key={book.id} value={book.id}>{book.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Discount Amount</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={newDiscount.discount}
                      onChange={(e) => setNewDiscount({...newDiscount, discount: Number(e.target.value)})}
                      className="rounded-xl border-2 focus:border-pink-500"
                    />
                  </div>
                  <div className="flex items-center space-x-2 mt-6">
                    <Switch
                      checked={newDiscount.isPercentage}
                      onCheckedChange={(checked) => setNewDiscount({...newDiscount, isPercentage: checked})}
                      className="data-[state=checked]:bg-pink-600"
                    />
                    <span className="text-sm font-semibold text-gray-700">Percentage</span>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Expiry Date</label>
                    <Input
                      type="date"
                      value={newDiscount.expiryDate}
                      onChange={(e) => setNewDiscount({...newDiscount, expiryDate: e.target.value})}
                      className="rounded-xl border-2 focus:border-pink-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Button onClick={handleSaveDiscount} className="w-full rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-semibold py-3">
                      Create Discount
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-t-2xl">
                  <CardTitle>Active Discount Codes</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {discountCodes.length === 0 ? (
                    <p className="text-gray-500">No discount codes created yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {discountCodes.map(discount => (
                        <div key={discount.id} className="flex items-center justify-between p-3 border rounded-xl">
                          <div>
                            <span className="font-mono font-semibold">{discount.code}</span>
                            <span className="ml-2 text-sm text-gray-600">
                              {discount.discount}{discount.isPercentage ? '%' : ' ZMW'} off
                            </span>
                          </div>
                          <Badge variant={new Date(discount.expiryDate) > new Date() ? 'default' : 'destructive'}>
                            {new Date(discount.expiryDate) > new Date() ? 'Active' : 'Expired'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="colors">
            <Card className="shadow-xl border-0 bg-white rounded-2xl">
              <CardHeader className="bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-t-2xl">
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Color Theme Settings
                </CardTitle>
                <CardDescription className="text-amber-100">Control theme color functionality for customers</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={multiColorMode}
                    onCheckedChange={setMultiColorMode}
                    className="data-[state=checked]:bg-amber-600"
                  />
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Enable Multi-Color Themes</label>
                    <p className="text-xs text-gray-500 mt-1">
                      Allow customers to switch between different color themes
                    </p>
                  </div>
                </div>

                {!multiColorMode && (
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-3 block">Default Theme Color</label>
                    <div className="grid grid-cols-5 gap-3">
                      {themeColors.map((theme) => (
                        <button
                          key={theme.name}
                          onClick={() => setDefaultTheme(theme.name)}
                          className={`p-4 rounded-xl text-white text-xs font-semibold transition-all ${theme.bgColor} ${
                            defaultTheme === theme.name ? 'ring-4 ring-offset-2 ring-gray-400 scale-105' : 'hover:scale-105'
                          }`}
                        >
                          {theme.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-700 mb-3">Current Settings</h4>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <p className="text-sm">
                      <span className="font-medium">Multi-Color Mode:</span> 
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${multiColorMode ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {multiColorMode ? 'Enabled' : 'Disabled'}
                      </span>
                    </p>
                    {!multiColorMode && (
                      <p className="text-sm">
                        <span className="font-medium">Default Theme:</span> 
                        <span className="ml-2 px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700 capitalize">
                          {defaultTheme}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;
