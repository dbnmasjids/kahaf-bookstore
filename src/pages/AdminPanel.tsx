import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Plus, Edit, Trash2, Save, Clock, Calendar, Users, BookOpen, TrendingUp, Palette } from 'lucide-react';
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

  // Theme colors for admin selection
  const themeColors = [
    { name: 'blue', label: 'Ocean', bgColor: 'bg-blue-600' },
    { name: 'purple', label: 'Cosmic', bgColor: 'bg-purple-600' },
    { name: 'emerald', label: 'Forest', bgColor: 'bg-emerald-600' },
    { name: 'rose', label: 'Sunset', bgColor: 'bg-rose-600' },
    { name: 'amber', label: 'Golden', bgColor: 'bg-amber-600' },
    { name: 'cyan', label: 'Arctic', bgColor: 'bg-cyan-600' },
    { name: 'indigo', label: 'Royal', bgColor: 'bg-indigo-600' },
    { name: 'pink', label: 'Bloom', bgColor: 'bg-pink-600' },
    { name: 'teal', label: 'Marine', bgColor: 'bg-teal-600' },
    { name: 'orange', label: 'Flame', bgColor: 'bg-orange-600' }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button onClick={() => navigate('/')} variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                <p className="text-gray-600">Al Kahaf Bookshop Management</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Current Time</div>
              <div className="text-lg font-mono font-semibold">{formatTime(currentTime)}</div>
              <div className="text-xs text-gray-400">{currentTime.toLocaleDateString()}</div>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        {lastUpdated && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Last Updated:</span>
              <span className="text-sm text-green-700">{formatDateTime(lastUpdated)}</span>
            </div>
          </div>
        )}

        <Tabs defaultValue="books" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-fit">
            <TabsTrigger value="books">Books</TabsTrigger>
            <TabsTrigger value="store">Store Info</TabsTrigger>
            <TabsTrigger value="discounts">Discounts</TabsTrigger>
            <TabsTrigger value="colors">Color Mode</TabsTrigger>
            <TabsTrigger value="dashboard">
              <div className="flex items-center gap-2">
                <Switch checked={showDashboard} onCheckedChange={setShowDashboard} />
                <span>Dashboard</span>
              </div>
            </TabsTrigger>
          </TabsList>

          {/* Books Management */}
          <TabsContent value="books">
            <div className="grid gap-6">
              {/* Add New Book */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Book
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Book Title"
                    value={newBook.title}
                    onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  />
                  <Input
                    placeholder="Category"
                    value={newBook.category}
                    onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                  />
                  <Input
                    type="number"
                    placeholder="Price (ZMW)"
                    value={newBook.price}
                    onChange={(e) => setNewBook({...newBook, price: Number(e.target.value)})}
                  />
                  <Input
                    type="number"
                    placeholder="Stock Quantity"
                    value={newBook.qty}
                    onChange={(e) => setNewBook({...newBook, qty: Number(e.target.value)})}
                  />
                  <Input
                    placeholder="Image URL"
                    value={newBook.image}
                    onChange={(e) => setNewBook({...newBook, image: e.target.value})}
                  />
                  <div className="md:col-span-2">
                    <Textarea
                      placeholder="Book Description"
                      value={newBook.description}
                      onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                    />
                  </div>
                  <Button onClick={handleSaveBook} className="md:col-span-2">
                    <Save className="w-4 h-4 mr-2" />
                    Add Book
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Books */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Manage Books ({books.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {books.map((book) => (
                      <div key={book.id} className="border rounded-lg p-4">
                        {editingBook?.id === book.id ? (
                          <div className="grid md:grid-cols-2 gap-4">
                            <Input
                              value={editingBook.title}
                              onChange={(e) => setEditingBook({...editingBook, title: e.target.value})}
                            />
                            <Input
                              value={editingBook.category}
                              onChange={(e) => setEditingBook({...editingBook, category: e.target.value})}
                            />
                            <Input
                              type="number"
                              value={editingBook.price}
                              onChange={(e) => setEditingBook({...editingBook, price: Number(e.target.value)})}
                            />
                            <Input
                              type="number"
                              value={editingBook.qty}
                              onChange={(e) => setEditingBook({...editingBook, qty: Number(e.target.value)})}
                            />
                            <div className="md:col-span-2">
                              <Textarea
                                value={editingBook.description}
                                onChange={(e) => setEditingBook({...editingBook, description: e.target.value})}
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={handleSaveBook} size="sm">Save</Button>
                              <Button onClick={() => setEditingBook(null)} variant="outline" size="sm">Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <img src={book.image} alt={book.title} className="w-12 h-16 object-cover rounded" />
                                <div>
                                  <h3 className="font-semibold">{book.title}</h3>
                                  <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Badge variant="secondary">{book.category}</Badge>
                                    <span>ZMW {book.price}</span>
                                    <span>Stock: {book.qty}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={() => setEditingBook(book)} size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button onClick={() => handleDeleteBook(book.id)} size="sm" variant="destructive">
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
            <Card>
              <CardHeader>
                <CardTitle>Store Information</CardTitle>
                <CardDescription>Update store details and global information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Store Name"
                    value={storeInfo.name}
                    onChange={(e) => setStoreInfo({...storeInfo, name: e.target.value})}
                  />
                  <Input
                    placeholder="Email"
                    value={storeInfo.email}
                    onChange={(e) => setStoreInfo({...storeInfo, email: e.target.value})}
                  />
                  <Input
                    placeholder="Phone"
                    value={storeInfo.phone}
                    onChange={(e) => setStoreInfo({...storeInfo, phone: e.target.value})}
                  />
                  <Input
                    placeholder="Address"
                    value={storeInfo.address}
                    onChange={(e) => setStoreInfo({...storeInfo, address: e.target.value})}
                  />
                </div>
                <Textarea
                  placeholder="Store Description"
                  value={storeInfo.description}
                  onChange={(e) => setStoreInfo({...storeInfo, description: e.target.value})}
                />
                <Button onClick={handleUpdateStoreInfo}>
                  <Save className="w-4 h-4 mr-2" />
                  Update Store Info
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Discount Codes */}
          <TabsContent value="discounts">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create Discount Code</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Discount Code"
                    value={newDiscount.code}
                    onChange={(e) => setNewDiscount({...newDiscount, code: e.target.value})}
                  />
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={newDiscount.bookId}
                    onChange={(e) => setNewDiscount({...newDiscount, bookId: Number(e.target.value)})}
                  >
                    <option value={0}>Select Book</option>
                    {books.map(book => (
                      <option key={book.id} value={book.id}>{book.title}</option>
                    ))}
                  </select>
                  <Input
                    type="number"
                    placeholder="Discount Amount"
                    value={newDiscount.discount}
                    onChange={(e) => setNewDiscount({...newDiscount, discount: Number(e.target.value)})}
                  />
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newDiscount.isPercentage}
                      onCheckedChange={(checked) => setNewDiscount({...newDiscount, isPercentage: checked})}
                    />
                    <span className="text-sm">Percentage</span>
                  </div>
                  <Input
                    type="date"
                    value={newDiscount.expiryDate}
                    onChange={(e) => setNewDiscount({...newDiscount, expiryDate: e.target.value})}
                  />
                  <Button onClick={handleSaveDiscount}>Create Discount</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Discount Codes</CardTitle>
                </CardHeader>
                <CardContent>
                  {discountCodes.length === 0 ? (
                    <p className="text-gray-500">No discount codes created yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {discountCodes.map(discount => (
                        <div key={discount.id} className="flex items-center justify-between p-3 border rounded">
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

          {/* Color Mode Management */}
          <TabsContent value="colors">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Color Mode Settings
                </CardTitle>
                <CardDescription>Control theme color functionality for customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={multiColorMode}
                    onCheckedChange={setMultiColorMode}
                  />
                  <div>
                    <label className="text-sm font-medium">Enable Multi-Color Themes</label>
                    <p className="text-xs text-gray-500">
                      Allow customers to switch between different color themes
                    </p>
                  </div>
                </div>

                {!multiColorMode && (
                  <div>
                    <label className="text-sm font-medium mb-3 block">Default Theme Color</label>
                    <div className="grid grid-cols-5 gap-3">
                      {themeColors.map((theme) => (
                        <button
                          key={theme.name}
                          onClick={() => setDefaultTheme(theme.name)}
                          className={`p-3 rounded-lg text-white text-xs font-medium transition-all ${theme.bgColor} ${
                            defaultTheme === theme.name ? 'ring-2 ring-offset-2 ring-gray-500 scale-105' : 'hover:scale-105'
                          }`}
                        >
                          {theme.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">Current Settings</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Multi-Color Mode: <span className="font-medium">{multiColorMode ? 'Enabled' : 'Disabled'}</span></p>
                    {!multiColorMode && (
                      <p>Default Theme: <span className="font-medium capitalize">{defaultTheme}</span></p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dashboard */}
          {showDashboard && (
            <TabsContent value="dashboard">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Books</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{books.length}</div>
                    <p className="text-xs text-muted-foreground">
                      {books.reduce((sum, book) => sum + book.qty, 0)} total stock
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Categories</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {new Set(books.map(book => book.category)).size}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Unique categories
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Discount Codes</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{discountCodes.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Active promotions
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;
