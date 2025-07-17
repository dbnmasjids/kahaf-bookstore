import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Edit, Trash2, Upload, Store, Mail, Phone, MapPin } from 'lucide-react';
import { AdminApiPanel } from '@/components/AdminApiPanel';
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
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [books, setBooks] = useState<Book[]>([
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

  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [newBook, setNewBook] = useState({
    title: '',
    description: '',
    price: 0,
    qty: 0,
    image: '',
    category: ''
  });

  const [storeInfo, setStoreInfo] = useState({
    name: 'Al Kahaf Bookstore',
    tagline: 'Islamic Books & Publications',
    email: 'alkahafpublications@gmail.com',
    phone: '+260 97 3343733',
    address: 'Chilimbulu Rd, Lusaka, Zambia'
  });

  const [activeTab, setActiveTab] = useState<'books' | 'store' | 'api'>('books');
  const [isApiPanelOpen, setIsApiPanelOpen] = useState(false);

  const handleAddBook = () => {
    if (!newBook.title || !newBook.description || !newBook.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const book: Book = {
      id: Math.max(...books.map(b => b.id), 0) + 1,
      ...newBook
    };

    setBooks([...books, book]);
    setNewBook({
      title: '',
      description: '',
      price: 0,
      qty: 0,
      image: '',
      category: ''
    });

    toast({
      title: "Success",
      description: "Book added successfully"
    });
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
  };

  const handleUpdateBook = () => {
    if (!editingBook) return;

    setBooks(books.map(book => 
      book.id === editingBook.id ? editingBook : book
    ));
    setEditingBook(null);

    toast({
      title: "Success",
      description: "Book updated successfully"
    });
  };

  const handleDeleteBook = (id: number) => {
    setBooks(books.filter(book => book.id !== id));
    toast({
      title: "Success",
      description: "Book deleted successfully"
    });
  };

  const handleUpdateStoreInfo = () => {
    toast({
      title: "Success",
      description: "Store information updated successfully"
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Store
            </Button>
            <div className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/4a3a736b-822b-4e6e-975c-2b75a79fd226.png" 
                alt="Al Kahaf Publications" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                <p className="text-sm text-gray-600">Al Kahaf Bookstore Management</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <Button
            variant={activeTab === 'books' ? 'default' : 'outline'}
            onClick={() => setActiveTab('books')}
          >
            Books Management
          </Button>
          <Button
            variant={activeTab === 'store' ? 'default' : 'outline'}
            onClick={() => setActiveTab('store')}
          >
            <Store className="w-4 h-4 mr-2" />
            Store Info
          </Button>
          <Button
            variant={activeTab === 'api' ? 'default' : 'outline'}
            onClick={() => setIsApiPanelOpen(true)}
          >
            API Configuration
          </Button>
        </div>

        {activeTab === 'books' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add New Book
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    placeholder="Quantity"
                    value={newBook.qty}
                    onChange={(e) => setNewBook({...newBook, qty: Number(e.target.value)})}
                  />
                </div>
                <Textarea
                  placeholder="Book Description"
                  value={newBook.description}
                  onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                  rows={3}
                />
                <Input
                  placeholder="Image URL"
                  value={newBook.image}
                  onChange={(e) => setNewBook({...newBook, image: e.target.value})}
                />
                <Button onClick={handleAddBook} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Book
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Manage Books ({books.length} total)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {books.map((book) => (
                    <div key={book.id} className="border rounded-lg p-4 flex gap-4">
                      <img 
                        src={book.image} 
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{book.title}</h3>
                            <Badge variant="secondary" className="mt-1">
                              {book.category}
                            </Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditBook(book)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteBook(book.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {book.description}
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span>ZMW {book.price}</span>
                          <span>Stock: {book.qty}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {editingBook && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit className="w-5 h-5" />
                    Edit Book: {editingBook.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Book Title"
                      value={editingBook.title}
                      onChange={(e) => setEditingBook({...editingBook, title: e.target.value})}
                    />
                    <Input
                      placeholder="Category"
                      value={editingBook.category}
                      onChange={(e) => setEditingBook({...editingBook, category: e.target.value})}
                    />
                    <Input
                      type="number"
                      placeholder="Price (ZMW)"
                      value={editingBook.price}
                      onChange={(e) => setEditingBook({...editingBook, price: Number(e.target.value)})}
                    />
                    <Input
                      type="number"
                      placeholder="Quantity"
                      value={editingBook.qty}
                      onChange={(e) => setEditingBook({...editingBook, qty: Number(e.target.value)})}
                    />
                  </div>
                  <Textarea
                    placeholder="Book Description"
                    value={editingBook.description}
                    onChange={(e) => setEditingBook({...editingBook, description: e.target.value})}
                    rows={3}
                  />
                  <Input
                    placeholder="Image URL"
                    value={editingBook.image}
                    onChange={(e) => setEditingBook({...editingBook, image: e.target.value})}
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleUpdateBook}>
                      Update Book
                    </Button>
                    <Button variant="outline" onClick={() => setEditingBook(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'store' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                Store Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Store Name</label>
                  <Input
                    value={storeInfo.name}
                    onChange={(e) => setStoreInfo({...storeInfo, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tagline</label>
                  <Input
                    value={storeInfo.tagline}
                    onChange={(e) => setStoreInfo({...storeInfo, tagline: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={storeInfo.email}
                    onChange={(e) => setStoreInfo({...storeInfo, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </label>
                  <Input
                    value={storeInfo.phone}
                    onChange={(e) => setStoreInfo({...storeInfo, phone: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Address
                </label>
                <Input
                  value={storeInfo.address}
                  onChange={(e) => setStoreInfo({...storeInfo, address: e.target.value})}
                />
              </div>
              
              <Button onClick={handleUpdateStoreInfo} className="w-full">
                Update Store Information
              </Button>
            </CardContent>
          </Card>
        )}

        {activeTab === 'api' && <AdminApiPanel />}
        <AdminApiPanel 
          isOpen={isApiPanelOpen} 
          onClose={() => setIsApiPanelOpen(false)} 
        />
      </div>
    </div>
  );
};

export default AdminPanel;
