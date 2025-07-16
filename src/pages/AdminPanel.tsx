import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AdminApiPanel } from '@/components/AdminApiPanel';
import { useToast } from '@/hooks/use-toast';
import { 
  Book, 
  Plus, 
  Pencil, 
  Trash2, 
  Save, 
  X, 
  Package, 
  TrendingUp, 
  Users, 
  DollarSign,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';

interface BookData {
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
  const [books, setBooks] = useState<BookData[]>([
    {
      id: 1,
      title: "Prophetic Etiquettes",
      description: "A practical handbook focusing on how to both deliver and receive spiritual prophecy in a grounded, humble manner. Emphasizes character, moderation, and maturity over flashy spiritual displays.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/a53af9ae-3179-4259-86c7-c4a57cba0da5.png",
      category: "Spirituality"
    },
    {
      id: 2,
      title: "Abridged Hayat Us Sahaba",
      description: "A condensed biography collection of the Prophet Muhammad's companions, highlighting their lives, virtues, and key contributions. Great for readers seeking a quick yet meaningful introduction to early Islamic figures.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/3bed07b1-70b7-45af-82d6-925545d8ad4b.png",
      category: "Biography"
    },
    {
      id: 3,
      title: "Facing the Spear",
      description: "Narrates personal journeys of courage, faith, and struggle—first-person accounts of confronting danger. Ideal for inspirational reading around resilience and spiritual growth.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/0b178039-c529-465b-a9db-b96c7ddbfb03.png",
      category: "Inspiration"
    },
    {
      id: 4,
      title: "From Europe to Makkah",
      description: "Documents a spiritual journey and conversion story—from Western settings to pilgrimage in Mecca. Explores intercultural religious experience and personal transformation.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/c42707fe-bae7-4918-b061-b5500c32d165.png",
      category: "Memoir"
    },
    {
      id: 5,
      title: "The Blessings of a Disabled Child",
      description: "An uplifting reflection on parenting, disability, and divine wisdom. Shares how raising a child with special needs can bring unexpected joy, spiritual growth, and deeper compassion.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/227e2e96-e4f5-4e9a-affa-47ff6f73aa5a.png",
      category: "Parenting"
    },
    {
      id: 6,
      title: "The Crying Camel",
      description: "A children's story about empathy, perseverance, and unexpected helpers. The camel's tears symbolize struggle and emotional expression in a beautifully illustrated tale.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/d4664fad-ae98-4eb4-814f-3384c5aadea2.png",
      category: "Children"
    },
    {
      id: 7,
      title: "The Flying Snake",
      description: "A children's tale featuring magical realism—a fantastical creature that flies, used as a metaphor for dreams, transformation, and overcoming fears.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/b64960c9-82bc-466c-a260-0107f412406a.png",
      category: "Children"
    },
    {
      id: 8,
      title: "The Little Blue Elephant",
      description: "A whimsical children's book about an unusual elephant exploring themes like uniqueness, acceptance, and friendship through colorful storytelling.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/227e2e96-e4f5-4e9a-affa-47ff6f73aa5a.png",
      category: "Children"
    },
    {
      id: 9,
      title: "The Brave Man",
      description: "A motivational text about courage—real examples of valor, moral strength, and spiritual bravery that inspire readers to face their own challenges.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/a1fd4827-7a33-4e26-9ada-15bec8c9c08e.png",
      category: "Inspiration"
    },
    {
      id: 10,
      title: "A Family's Day Spent in the Sunnah Way",
      description: "A practical guidebook for Muslim families wanting to structure their day according to the Prophet Muhammad's traditions (Sunnah). Covers routines, meals, prayer, and conduct in an accessible format.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/227e2e96-e4f5-4e9a-affa-47ff6f73aa5a.png",
      category: "Family"
    },
    {
      id: 11,
      title: "The Turks",
      description: "A historical overview covering the Ottoman Empire, Turkish culture, and Turkey's modern rise. Aimed at readers seeking concise history and cultural insight into Turkish civilization.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/4eb2d891-db66-41c7-ae3e-ffd18f374fea.png",
      category: "History"
    },
    {
      id: 12,
      title: "Dajjal",
      description: "An Islamic eschatological work focusing on the Dajjal (Antichrist). Explains prophecy, signs of the end-times, and guidance for recognition and spiritual readiness.",
      price: 100,
      qty: 10,
      image: "/lovable-uploads/840ff649-0c0f-4cf7-ac34-e950cc9395fe.png",
      category: "Theology"
    }
  ]);

  const [editingBook, setEditingBook] = useState<BookData | null>(null);
  const [newBook, setNewBook] = useState<Partial<BookData>>({
    title: '',
    description: '',
    price: 0,
    qty: 0,
    image: '',
    category: ''
  });
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [showApiPanel, setShowApiPanel] = useState(false);

  const categories = ['Spirituality', 'Biography', 'Inspiration', 'Memoir', 'Parenting', 'Children', 'Family', 'History', 'Theology'];

  const handleAddBook = () => {
    if (!newBook.title || !newBook.description || !newBook.price || !newBook.qty || !newBook.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const bookToAdd: BookData = {
      id: Math.max(...books.map(b => b.id)) + 1,
      title: newBook.title!,
      description: newBook.description!,
      price: newBook.price!,
      qty: newBook.qty!,
      image: newBook.image || '/lovable-uploads/4a3a736b-822b-4e6e-975c-2b75a79fd226.png',
      category: newBook.category!
    };

    setBooks([...books, bookToAdd]);
    setNewBook({ title: '', description: '', price: 0, qty: 0, image: '', category: '' });
    setIsAddingBook(false);
    
    toast({
      title: "Success",
      description: "Book added successfully!",
    });
  };

  const handleEditBook = (book: BookData) => {
    setEditingBook({ ...book });
  };

  const handleSaveEdit = () => {
    if (!editingBook) return;

    setBooks(books.map(book => 
      book.id === editingBook.id ? editingBook : book
    ));
    setEditingBook(null);
    
    toast({
      title: "Success",
      description: "Book updated successfully!",
    });
  };

  const handleDeleteBook = (id: number) => {
    setBooks(books.filter(book => book.id !== id));
    toast({
      title: "Success",
      description: "Book deleted successfully!",
    });
  };

  const totalBooks = books.length;
  const totalStock = books.reduce((sum, book) => sum + book.qty, 0);
  const totalValue = books.reduce((sum, book) => sum + (book.price * book.qty), 0);
  const lowStockBooks = books.filter(book => book.qty < 5).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-4 mb-4 sm:mb-0">
            <div className="bg-blue-600 p-3 rounded-full">
              <Book className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Al Kahaf Admin Panel</h1>
              <p className="text-gray-600">Islamic Books & Publications Management</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+260 97 3343733</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>alkahafpublications@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Books</CardTitle>
              <Package className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBooks}</div>
              <p className="text-xs text-blue-100">Active titles in catalog</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
              <TrendingUp className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStock}</div>
              <p className="text-xs text-green-100">Books in inventory</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
              <DollarSign className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">ZMW {totalValue.toLocaleString()}</div>
              <p className="text-xs text-purple-100">Total stock value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
              <Users className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lowStockBooks}</div>
              <p className="text-xs text-orange-100">Books below 5 units</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button 
            onClick={() => setIsAddingBook(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Book
          </Button>
          <Button 
            onClick={() => setShowApiPanel(true)}
            variant="outline"
            className="border-purple-500 text-purple-600 hover:bg-purple-50"
          >
            <Package className="w-4 h-4 mr-2" />
            API Integration
          </Button>
        </div>

        {/* Add New Book Form */}
        {isAddingBook && (
          <Card className="mb-8 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-800">Add New Book</CardTitle>
              <CardDescription>Fill in the details for the new book</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="new-title">Title *</Label>
                  <Input
                    id="new-title"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    placeholder="Enter book title"
                    className="border-green-300 focus:border-green-500"
                  />
                </div>
                <div>
                  <Label htmlFor="new-category">Category *</Label>
                  <Select value={newBook.category} onValueChange={(value) => setNewBook({ ...newBook, category: value })}>
                    <SelectTrigger className="border-green-300 focus:border-green-500">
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
                  <Label htmlFor="new-price">Price (ZMW) *</Label>
                  <Input
                    id="new-price"
                    type="number"
                    value={newBook.price}
                    onChange={(e) => setNewBook({ ...newBook, price: Number(e.target.value) })}
                    placeholder="0"
                    className="border-green-300 focus:border-green-500"
                  />
                </div>
                <div>
                  <Label htmlFor="new-qty">Quantity *</Label>
                  <Input
                    id="new-qty"
                    type="number"
                    value={newBook.qty}
                    onChange={(e) => setNewBook({ ...newBook, qty: Number(e.target.value) })}
                    placeholder="0"
                    className="border-green-300 focus:border-green-500"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="new-image">Image URL</Label>
                <Input
                  id="new-image"
                  value={newBook.image}
                  onChange={(e) => setNewBook({ ...newBook, image: e.target.value })}
                  placeholder="Enter image URL"
                  className="border-green-300 focus:border-green-500"
                />
              </div>
              <div>
                <Label htmlFor="new-description">Description *</Label>
                <Textarea
                  id="new-description"
                  value={newBook.description}
                  onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
                  placeholder="Enter book description"
                  rows={3}
                  className="border-green-300 focus:border-green-500"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddBook} className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Add Book
                </Button>
                <Button variant="outline" onClick={() => setIsAddingBook(false)}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Books Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {books.map(book => (
            <Card key={book.id} className={`transition-all duration-300 hover:shadow-lg ${book.qty < 5 ? 'border-orange-300 bg-orange-50' : 'bg-white'}`}>
              {editingBook?.id === book.id ? (
                <CardContent className="p-6 space-y-4">
                  <div>
                    <Label>Title</Label>
                    <Input
                      value={editingBook.title}
                      onChange={(e) => setEditingBook({ ...editingBook, title: e.target.value })}
                      className="border-blue-300 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <Label>Category</Label>
                    <Select value={editingBook.category} onValueChange={(value) => setEditingBook({ ...editingBook, category: value })}>
                      <SelectTrigger className="border-blue-300 focus:border-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label>Price (ZMW)</Label>
                      <Input
                        type="number"
                        value={editingBook.price}
                        onChange={(e) => setEditingBook({ ...editingBook, price: Number(e.target.value) })}
                        className="border-blue-300 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        value={editingBook.qty}
                        onChange={(e) => setEditingBook({ ...editingBook, qty: Number(e.target.value) })}
                        className="border-blue-300 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Image URL</Label>
                    <Input
                      value={editingBook.image}
                      onChange={(e) => setEditingBook({ ...editingBook, image: e.target.value })}
                      className="border-blue-300 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={editingBook.description}
                      onChange={(e) => setEditingBook({ ...editingBook, description: e.target.value })}
                      rows={3}
                      className="border-blue-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSaveEdit} size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Save className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setEditingBook(null)}>
                      <X className="w-4 h-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              ) : (
                <>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2 leading-tight">{book.title}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {book.category}
                          </Badge>
                          {book.qty < 5 && (
                            <Badge variant="destructive" className="text-xs">
                              Low Stock
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="w-16 h-20 rounded-lg overflow-hidden shadow-sm ml-4 flex-shrink-0">
                        <img 
                          src={book.image} 
                          alt={book.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-sm mb-4 line-clamp-3">
                      {book.description}
                    </CardDescription>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <div className="text-lg font-bold text-green-600">ZMW {book.price}</div>
                        <div className="text-sm text-gray-500">Stock: {book.qty}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleEditBook(book)}
                        className="flex-1"
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive" 
                        onClick={() => handleDeleteBook(book.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </>
              )}
            </Card>
          ))}
        </div>

        {/* API Panel */}
        <AdminApiPanel 
          isOpen={showApiPanel}
          onClose={() => setShowApiPanel(false)}
        />
      </div>
    </div>
  );
};

export default AdminPanel;
