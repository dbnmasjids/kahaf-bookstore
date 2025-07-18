import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminApiPanel } from '@/components/AdminApiPanel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Plus, Edit, Trash2, Save, Clock, Calendar, Users, BookOpen, TrendingUp, Palette, DollarSign, Upload, Image } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer } from 'recharts';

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
  const [multiColorMode, setMultiColorMode] = useState(true);
  const [defaultTheme, setDefaultTheme] = useState('Ink Charcoal');
  const [dragActive, setDragActive] = useState(false);
  const [showApiPanel, setShowApiPanel] = useState(false);
  
  // Category color mapping with darker shades
  const categoryColors = {
    'All': { hex: '#4B4E52', name: 'Ink Charcoal', dark: '#2A2D30' },
    'Spirituality': { hex: '#A89DA5', name: 'Dusty Lavender', dark: '#6B5F65' },
    'Biography': { hex: '#6B7A8F', name: 'Slate Blue', dark: '#3E4A5C' },
    'Inspiration': { hex: '#A8B5A2', name: 'Sage Green', dark: '#6B7862' },
    'Memoir': { hex: '#B9A39B', name: 'Warm Taupe', dark: '#7C655B' },
    'Parenting': { hex: '#D8C1B2', name: 'Powder Blush', dark: '#9B8472' },
    'Children': { hex: '#A7BFD6', name: 'Soft Cornflower', dark: '#6A7F96' },
    'Family': { hex: '#D6A77A', name: 'Muted Coral', dark: '#996E3A' },
    'History': { hex: '#B5B39E', name: 'Olive Mist', dark: '#78765E' },
    'Theology': { hex: '#6B645E', name: 'Warm Graphite', dark: '#3E3A36' }
  };

  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "Prophetic Etiquettes",
      description: "A practical handbook focusing on how to both deliver and receive spiritual prophecy in a grounded, humble manner. Emphasizes character, moderation, and maturity over flashy spiritual displays.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png",
      category: "Spirituality"
    },
    {
      id: 2,
      title: "Abridged Hayat Us Sahaba",
      description: "A condensed biography collection of the Prophet Muhammad's companions, highlighting their lives, virtues, and key contributions. Great for readers seeking a quick yet meaningful introduction to early Islamic figures.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/227e2e96-e4f5-4e9a-affa-47ff6f73aa5a.png",
      category: "Biography"
    },
    {
      id: 3,
      title: "Facing the Spear",
      description: "Narrates personal journeys of courage, faith, and struggle—first-person accounts of confronting danger. Ideal for inspirational reading around resilience and spiritual growth.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/246547cb-e4be-48ef-9930-05804ffea222.png",
      category: "Inspiration"
    },
    {
      id: 4,
      title: "From Europe to Makkah",
      description: "Documents a spiritual journey and conversion story—from Western settings to pilgrimage in Mecca. Explores intercultural religious experience and personal transformation.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/3bed07b1-70b7-45af-82d6-925545d8ad4b.png",
      category: "Memoir"
    },
    {
      id: 5,
      title: "The Blessings of a Disabled Child",
      description: "An uplifting reflection on parenting, disability, and divine wisdom. Shares how raising a child with special needs can bring unexpected joy, spiritual growth, and deeper compassion.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/4a3a736b-822b-4e6e-975c-2b75a79fd226.png",
      category: "Parenting"
    },
    {
      id: 6,
      title: "The Crying Camel",
      description: "A children's story about empathy, perseverance, and unexpected helpers. The camel's tears symbolize struggle and emotional expression in a beautifully illustrated tale.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/4eb2d891-db66-41c7-ae3e-ffd18f374fea.png",
      category: "Children"
    },
    {
      id: 7,
      title: "The Flying Snake",
      description: "A children's tale featuring magical realism—a fantastical creature that flies, used as a metaphor for dreams, transformation, and overcoming fears.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/840ff649-0c0f-4cf7-ac34-e950cc9395fe.png",
      category: "Children"
    },
    {
      id: 8,
      title: "The Little Blue Elephant",
      description: "A whimsical children's book about an unusual elephant exploring themes like uniqueness, acceptance, and friendship through colorful storytelling.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/a1fd4827-7a33-4e26-9ada-15bec8c9c08e.png",
      category: "Children"
    },
    {
      id: 9,
      title: "The Brave Man",
      description: "A motivational text about courage—real examples of valor, moral strength, and spiritual bravery that inspire readers to face their own challenges.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/a53af9ae-3179-4259-86c7-c4a57cba0da5.png",
      category: "Inspiration"
    },
    {
      id: 10,
      title: "A Family's Day Spent in the Sunnah Way",
      description: "A practical guidebook for Muslim families wanting to structure their day according to the Prophet Muhammad's traditions (Sunnah). Covers routines, meals, prayer, and conduct in an accessible format.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/b64960c9-82bc-466c-a260-0107f412406a.png",
      category: "Family"
    },
    {
      id: 11,
      title: "The Turks",
      description: "A historical overview covering the Ottoman Empire, Turkish culture, and Turkey's modern rise. Aimed at readers seeking concise history and cultural insight into Turkish civilization.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/c42707fe-bae7-4918-b061-b5500c32d165.png",
      category: "History"
    },
    {
      id: 12,
      title: "Dajjal",
      description: "An Islamic eschatological work focusing on the Dajjal (Antichrist). Explains prophecy, signs of the end-times, and guidance for recognition and spiritual readiness.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/d4664fad-ae98-4eb4-814f-3384c5aadea2.png",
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

  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    name: 'Al Kahaf Bookstore',
    address: 'Chilimbulu Rd, Lusaka, Zambia',
    phone: '+260 97 3343733',
    email: 'alkahafpublications@gmail.com',
    description: 'Your trusted source for authentic Islamic books and educational materials in Zambia.'
  });

  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>([]);
  const [newDiscount, setNewDiscount] = useState({
    code: '',
    bookId: 0,
    discount: 0,
    isPercentage: true,
    expiryDate: ''
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Image upload handlers
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        setNewBook({...newBook, image: imageUrl});
      };
      reader.readAsDataURL(file);
      toast({
        title: "Image Added",
        description: "Image has been uploaded successfully",
      });
    }
  }, [newBook, toast]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        setNewBook({...newBook, image: imageUrl});
      };
      reader.readAsDataURL(file);
      toast({
        title: "Image Added",
        description: "Image has been uploaded successfully",
      });
    }
  };

  const handleSaveBook = () => {
    if (editingBook) {
      setBooks(books.map(book => book.id === editingBook.id ? editingBook : book));
      setEditingBook(null);
    } else if (newBook.title && newBook.category) {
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

  const formatDate = (date: Date) => {
    return {
      day: date.toLocaleDateString('en-GB', { weekday: 'long' }),
      dateOnly: date.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }),
      islamic: getIslamicDate(date)
    };
  };

  const getIslamicDate = (date: Date) => {
    const islamicMonths = [
      'Muharram', 'Safar', 'Rabi\' al-awwal', 'Rabi\' al-thani',
      'Jumada al-awwal', 'Jumada al-thani', 'Rajab', 'Sha\'ban',
      'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
    ];
    
    // Base date: July 18, 2025 = 22 Muharram 1447 AH
    const baseDate = new Date(2025, 6, 18); // July 18, 2025
    const baseDayInHijri = 22;
    const baseMonthIndex = 0; // Muharram
    const baseYear = 1447;
    
    const diffTime = date.getTime() - baseDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    let hijriDay = baseDayInHijri + diffDays;
    let hijriMonth = baseMonthIndex;
    let hijriYear = baseYear;
    
    while (hijriDay > 30) {
      hijriDay -= 30;
      hijriMonth++;
      if (hijriMonth >= 12) {
        hijriMonth = 0;
        hijriYear++;
      }
    }
    
    while (hijriDay <= 0) {
      hijriMonth--;
      if (hijriMonth < 0) {
        hijriMonth = 11;
        hijriYear--;
      }
      hijriDay += 30;
    }
    
    return `${hijriDay} ${islamicMonths[hijriMonth]} ${hijriYear} AH`;
  };

  const getThemeColorForCategory = (category: string) => {
    return categoryColors[category as keyof typeof categoryColors] || categoryColors['All'];
  };

  const categoryData = Object.entries(
    books.reduce((acc, book) => {
      acc[book.category] = (acc[book.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([category, count]) => ({
    name: category,
    books: count,
    color: categoryColors[category as keyof typeof categoryColors]?.hex || '#6B7280'
  }));

  const salesData = [
    { month: 'Jan', sales: 65, views: 120 },
    { month: 'Feb', sales: 59, views: 110 },
    { month: 'Mar', sales: 80, views: 140 },
    { month: 'Apr', sales: 81, views: 160 },
    { month: 'May', sales: 56, views: 130 },
    { month: 'Jun', sales: 55, views: 125 }
  ];

  const handleHeaderDoubleClick = () => {
    setShowApiPanel(true);
  };

  const dateInfo = formatDate(currentTime);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50" style={{ fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col gap-4">
            {/* Back to Home Button */}
            <div className="flex justify-start">
              <Button onClick={() => navigate('/')} variant="outline" size="sm" className="rounded-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
            
            {/* Admin Panel Title and Logo - Mobile Responsive */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-between gap-4">
              <div 
                className="flex flex-col sm:flex-row items-center gap-3 cursor-pointer"
                onDoubleClick={handleHeaderDoubleClick}
              >
                <img 
                  src="/lovable-uploads/b224ad6e-41a1-4608-bd55-02ab3fa3bf60.png" 
                  alt="Al Kahaf Publications" 
                  className="h-10 w-auto"
                />
                <div className="text-center sm:text-left">
                  <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                  <p className="text-gray-600">Al Kahaf Bookstore Management</p>
                </div>
              </div>
              
              {/* Time and Date Blocks - Mobile Responsive */}
              <div className="flex flex-row gap-3 w-full lg:w-auto justify-center lg:justify-end">
                {/* Current Time Block */}
                <div className="bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 rounded-2xl p-3 sm:p-4 border-2 border-indigo-200 shadow-lg backdrop-blur-sm flex-1 lg:flex-none lg:w-44">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="p-1.5 bg-indigo-100 rounded-full">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-700" />
                    </div>
                    <span className="text-xs font-bold text-indigo-900 tracking-wider uppercase text-center">Current Time</span>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-2xl font-black text-indigo-900 tracking-tighter leading-none mb-1" style={{ fontFamily: "'Poppins', monospace" }}>
                      {formatTime(currentTime)}
                    </div>
                    <div className="flex justify-center">
                      <div className="px-2 py-0.5 bg-indigo-100 rounded-full text-xs text-indigo-800 font-medium">
                        Live Updates
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Date Block */}
                <div className="bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-3 sm:p-4 border-2 border-emerald-200 shadow-lg backdrop-blur-sm flex-1 lg:flex-none lg:w-44">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="p-1.5 bg-emerald-100 rounded-full">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-700" />
                    </div>
                    <span className="text-xs font-bold text-emerald-900 tracking-wider uppercase text-center">Current Date</span>
                  </div>
                  <div className="text-center">
                    <div className="text-xs sm:text-sm font-semibold text-emerald-900 leading-tight mb-1">
                      {dateInfo.day}
                    </div>
                    <div className="text-xs text-emerald-700 font-medium mb-1">
                      {dateInfo.dateOnly}
                    </div>
                    <div className="text-xs text-emerald-600 font-medium">
                      {dateInfo.islamic}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        {lastUpdated && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-800">Last Updated:</span>
              <span className="text-sm text-emerald-700">{formatDateTime(lastUpdated)}</span>
            </div>
          </div>
        )}

        <Tabs defaultValue="books" className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border p-1">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 w-full gap-1 bg-transparent h-auto">
              <TabsTrigger value="books" className="rounded-lg text-xs sm:text-sm py-2 px-2 sm:px-3">
                <span className="hidden sm:inline">Books</span>
                <span className="sm:hidden">Books</span>
              </TabsTrigger>
              <TabsTrigger value="store" className="rounded-lg text-xs sm:text-sm py-2 px-2 sm:px-3">
                <span className="hidden sm:inline">Store Info</span>
                <span className="sm:hidden">Store</span>
              </TabsTrigger>
              <TabsTrigger value="discounts" className="rounded-lg text-xs sm:text-sm py-2 px-2 sm:px-3">
                <span className="hidden sm:inline">Discounts</span>
                <span className="sm:hidden">Disc.</span>
              </TabsTrigger>
              <TabsTrigger value="colors" className="rounded-lg text-xs sm:text-sm py-2 px-2 sm:px-3">
                <span className="hidden sm:inline">Color Mode</span>
                <span className="sm:hidden">Colors</span>
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="rounded-lg text-xs sm:text-sm py-2 px-2 sm:px-3 col-span-2 sm:col-span-1">
                <span className="hidden sm:inline">Dashboard</span>
                <span className="sm:hidden">Dashboard</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Books Management */}
          <TabsContent value="books">
            <div className="grid gap-6">
              {/* Add New Book */}
              <Card className="shadow-lg border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-2xl">
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Book
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Book Title</label>
                      <Input
                        placeholder="Enter book title"
                        value={newBook.title}
                        onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Theme Category</label>
                      <Select 
                        value={newBook.category} 
                        onValueChange={(value) => setNewBook({...newBook, category: value})}
                      >
                        <SelectTrigger 
                          className="rounded-xl"
                          style={newBook.category ? {
                            backgroundColor: `${getThemeColorForCategory(newBook.category).hex}15`,
                            borderColor: `${getThemeColorForCategory(newBook.category).hex}40`
                          } : {}}
                        >
                          <SelectValue placeholder="Select theme category" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(categoryColors).filter(([key]) => key !== 'All').map(([key, color]) => (
                            <SelectItem key={key} value={key}>
                              <div className="flex items-center gap-2">
                                <div 
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: color.hex }}
                                />
                                <span>{key}</span>
                                <span className="text-xs text-gray-500">({color.name})</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Price (ZMW)</label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={newBook.price}
                        onChange={(e) => setNewBook({...newBook, price: Number(e.target.value)})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (Qty)</label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={newBook.qty}
                        onChange={(e) => setNewBook({...newBook, qty: Number(e.target.value)})}
                        className="rounded-xl"
                      />
                    </div>
                    
                    {/* Enhanced Image Upload Section */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Book Image</label>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <Input
                            placeholder="https://example.com/image.jpg"
                            value={newBook.image}
                            onChange={(e) => setNewBook({...newBook, image: e.target.value})}
                            className="rounded-xl"
                          />
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileInput}
                            className="hidden"
                            id="file-upload"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => document.getElementById('file-upload')?.click()}
                            className="rounded-xl"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Browse
                          </Button>
                        </div>
                      </div>
                      
                      {/* Drag and Drop Zone */}
                      <div
                        className={`mt-3 border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                          dragActive 
                            ? 'border-blue-400 bg-blue-50' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                      >
                        <Image className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-600">
                          Drag and drop an image here, or click browse to select
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Supports: JPG, PNG, GIF up to 10MB
                        </p>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Book Description</label>
                      <Textarea
                        placeholder="Enter book description"
                        value={newBook.description}
                        onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                        className="rounded-xl"
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleSaveBook} className="md:col-span-2 rounded-xl">
                      <Save className="w-4 h-4 mr-2" />
                      Add Book
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Books */}
              <Card className="shadow-lg border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-2xl">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Manage Books ({books.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {books.map((book) => (
                      <div 
                        key={book.id} 
                        className="border-2 rounded-xl p-4"
                        style={{
                          borderColor: `${getThemeColorForCategory(book.category).dark}80`,
                          backgroundColor: `${getThemeColorForCategory(book.category).hex}05`
                        }}
                      >
                        {editingBook?.id === book.id ? (
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                              <Input
                                value={editingBook.title}
                                onChange={(e) => setEditingBook({...editingBook, title: e.target.value})}
                                className="rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Theme</label>
                              <Select 
                                value={editingBook.category} 
                                onValueChange={(value) => setEditingBook({...editingBook, category: value})}
                              >
                                <SelectTrigger className="rounded-lg">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {Object.entries(categoryColors).filter(([key]) => key !== 'All').map(([key, color]) => (
                                    <SelectItem key={key} value={key}>
                                      <div className="flex items-center gap-2">
                                        <div 
                                          className="w-3 h-3 rounded-full"
                                          style={{ backgroundColor: color.hex }}
                                        />
                                        <span>{key}</span>
                                      </div>
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                              <Input
                                type="number"
                                value={editingBook.price}
                                onChange={(e) => setEditingBook({...editingBook, price: Number(e.target.value)})}
                                className="rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Qty</label>
                              <Input
                                type="number"
                                value={editingBook.qty}
                                onChange={(e) => setEditingBook({...editingBook, qty: Number(e.target.value)})}
                                className="rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                              <Textarea
                                value={editingBook.description}
                                onChange={(e) => setEditingBook({...editingBook, description: e.target.value})}
                                className="rounded-lg"
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={handleSaveBook} size="sm" className="rounded-lg">Save</Button>
                              <Button onClick={() => setEditingBook(null)} variant="outline" size="sm" className="rounded-lg">Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <img src={book.image} alt={book.title} className="w-12 h-16 object-cover rounded-lg" />
                                <div>
                                  <h3 className="font-semibold">{book.title}</h3>
                                  <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Badge 
                                      variant="secondary"
                                      style={{
                                        backgroundColor: `${getThemeColorForCategory(book.category).hex}20`,
                                        color: getThemeColorForCategory(book.category).dark,
                                        borderColor: `${getThemeColorForCategory(book.category).hex}40`
                                      }}
                                    >
                                      {book.category}
                                    </Badge>
                                    <span>ZMW {book.price}</span>
                                    <span>Stock: {book.qty}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={() => setEditingBook(book)} size="sm" variant="outline" className="rounded-lg">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button onClick={() => handleDeleteBook(book.id)} size="sm" variant="destructive" className="rounded-lg">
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

          <TabsContent value="store">
            <Card className="shadow-lg border-0 bg-white rounded-2xl">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-2xl">
                <CardTitle>Store Information</CardTitle>
                <CardDescription>Update store details and global information</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                      <Input
                        placeholder="Store Name"
                        value={storeInfo.name}
                        onChange={(e) => setStoreInfo({...storeInfo, name: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <Input
                        placeholder="Email"
                        value={storeInfo.email}
                        onChange={(e) => setStoreInfo({...storeInfo, email: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <Input
                        placeholder="Phone"
                        value={storeInfo.phone}
                        onChange={(e) => setStoreInfo({...storeInfo, phone: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <Input
                        placeholder="Address"
                        value={storeInfo.address}
                        onChange={(e) => setStoreInfo({...storeInfo, address: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Description</label>
                    <Textarea
                      placeholder="Store Description"
                      value={storeInfo.description}
                      onChange={(e) => setStoreInfo({...storeInfo, description: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                  <Button onClick={handleUpdateStoreInfo} className="rounded-xl">
                    <Save className="w-4 h-4 mr-2" />
                    Update Store Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="discounts">
            <div className="grid gap-6">
              <Card className="shadow-lg border-0 bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-t-2xl">
                  <CardTitle>Create Discount Code</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Discount Code</label>
                      <Input
                        placeholder="DISCOUNT10"
                        value={newDiscount.code}
                        onChange={(e) => setNewDiscount({...newDiscount, code: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Book</label>
                      <Select
                        value={newDiscount.bookId.toString()}
                        onValueChange={(value) => setNewDiscount({...newDiscount, bookId: Number(value)})}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select Book" />
                        </SelectTrigger>
                        <SelectContent>
                          {books.map(book => (
                            <SelectItem key={book.id} value={book.id.toString()}>{book.title}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Discount Amount</label>
                      <Input
                        type="number"
                        placeholder="10"
                        value={newDiscount.discount}
                        onChange={(e) => setNewDiscount({...newDiscount, discount: Number(e.target.value)})}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                      <Input
                        type="date"
                        value={newDiscount.expiryDate}
                        onChange={(e) => setNewDiscount({...newDiscount, expiryDate: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={newDiscount.isPercentage}
                        onCheckedChange={(checked) => setNewDiscount({...newDiscount, isPercentage: checked})}
                      />
                      <span className="text-sm font-medium">Percentage Discount</span>
                    </div>
                    <Button onClick={handleSaveDiscount} className="rounded-xl">Create Discount</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 bg-white rounded-2xl">
                <CardHeader>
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
            <Card className="shadow-lg border-0 bg-white rounded-2xl">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-2xl">
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Color Mode Settings
                </CardTitle>
                <CardDescription>Control theme color functionality for customers</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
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
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {Object.entries(categoryColors).filter(([key]) => key !== 'All').map(([key, color]) => (
                          <button
                            key={key}
                            onClick={() => setDefaultTheme(color.name)}
                            className={`p-3 rounded-xl text-white text-xs font-medium transition-all ${
                              defaultTheme === color.name ? 'ring-2 ring-offset-2 ring-gray-500 scale-105' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: color.hex }}
                          >
                            {color.name}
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
                        <p>Default Theme: <span className="font-medium">{defaultTheme}</span></p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dashboard">
            <div className="grid gap-6">
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Books</CardTitle>
                    <BookOpen className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-900">{books.length}</div>
                    <p className="text-xs text-blue-600">
                      {books.reduce((sum, book) => sum + book.qty, 0)} total stock
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Categories</CardTitle>
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-900">
                      {new Set(books.map(book => book.category)).size}
                    </div>
                    <p className="text-xs text-green-600">
                      Unique categories
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Price</CardTitle>
                    <DollarSign className="h-4 w-4 text-purple-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-900">
                      ZMW {Math.round(books.reduce((sum, book) => sum + book.price, 0) / books.length)}
                    </div>
                    <p className="text-xs text-purple-600">
                      Average book price
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Discounts</CardTitle>
                    <Users className="h-4 w-4 text-orange-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-900">{discountCodes.length}</div>
                    <p className="text-xs text-orange-600">
                      Active promotions
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Charts */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="shadow-lg border-0 bg-white rounded-2xl">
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
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="books"
                          label={(entry) => entry.name}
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

                <Card className="shadow-lg border-0 bg-white rounded-2xl">
                  <CardHeader>
                    <CardTitle>Sales Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
                        <Line type="monotone" dataKey="views" stroke="#10B981" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Top Books Info */}
              <Card className="shadow-lg border-0 bg-white rounded-2xl">
                <CardHeader>
                  <CardTitle>Top Categories Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {categoryData.slice(0, 3).map((category, index) => (
                      <div 
                        key={category.name}
                        className="p-4 rounded-xl border-2"
                        style={{ 
                          borderColor: category.color,
                          backgroundColor: `${category.color}10`
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{category.name}</h3>
                            <p className="text-sm text-gray-600">{category.books} books</p>
                          </div>
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: category.color }}
                          >
                            #{index + 1}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Admin Panel Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16 rounded-2xl">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2025 Al Kahaf Bookstore. Admin Panel.</p>
          </div>
        </div>
      </footer>

      {/* API Panel */}
      <AdminApiPanel 
        isOpen={showApiPanel} 
        onClose={() => setShowApiPanel(false)} 
      />
    </div>
  );
};

export default AdminPanel;
