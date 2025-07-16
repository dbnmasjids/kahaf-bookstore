import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Edit, Trash2, Upload, Phone, Mail } from 'lucide-react';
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
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    qty: '',
    image: '',
    category: ''
  });

  const categories = ['Spirituality', 'Biography', 'Inspiration', 'Memoir', 'Parenting', 'Children', 'Family', 'History', 'Theology'];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real application, you would upload this to a server
      // For now, we'll create a URL for the uploaded file
      const imageUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, image: imageUrl }));
      toast({
        title: "Image uploaded",
        description: "Image has been selected successfully.",
      });
    }
  };

  const handleSave = () => {
    if (!formData.title || !formData.description || !formData.price || !formData.qty || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const bookData = {
      title: formData.title,
      description: formData.description,
      price: parseFloat(formData.price),
      qty: parseInt(formData.qty),
      image: formData.image || "/lovable-uploads/4a3a736b-822b-4e6e-975c-2b75a79fd226.png",
      category: formData.category
    };

    if (editingBook) {
      setBooks(prev => prev.map(book => 
        book.id === editingBook.id 
          ? { ...bookData, id: editingBook.id }
          : book
      ));
      toast({
        title: "Book updated",
        description: "Book has been updated successfully.",
      });
    } else {
      const newBook = {
        ...bookData,
        id: Math.max(...books.map(b => b.id)) + 1
      };
      setBooks(prev => [...prev, newBook]);
      toast({
        title: "Book added",
        description: "New book has been added successfully.",
      });
    }

    resetForm();
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      description: book.description,
      price: book.price.toString(),
      qty: book.qty.toString(),
      image: book.image,
      category: book.category
    });
    setIsAddingNew(false);
  };

  const handleDelete = (id: number) => {
    setBooks(prev => prev.filter(book => book.id !== id));
    toast({
      title: "Book deleted",
      description: "Book has been deleted successfully.",
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      qty: '',
      image: '',
      category: ''
    });
    setEditingBook(null);
    setIsAddingNew(false);
  };

  const handleAddNew = () => {
    resetForm();
    setIsAddingNew(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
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
                  className="h-8 w-auto"
                />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">Al Kahaf Admin Panel</h1>
                  <p className="text-sm text-gray-600">Book Management System</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <span>+260 97 3343733</span>
              </div>
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <span>alkahafpublications@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {editingBook ? 'Edit Book' : isAddingNew ? 'Add New Book' : 'Book Management'}
                {!editingBook && !isAddingNew && (
                  <Button onClick={handleAddNew} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Book
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {(editingBook || isAddingNew) ? (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Title *</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="Enter book title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description *</label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Enter book description"
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Price (ZMW) *</label>
                      <Input
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Quantity *</label>
                      <Input
                        type="number"
                        value={formData.qty}
                        onChange={(e) => handleInputChange('qty', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Category *</label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Book Image</label>
                    <div className="space-y-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.image && (
                        <div className="w-32 h-40 rounded-lg overflow-hidden border">
                          <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button onClick={handleSave} className="flex-1">
                      {editingBook ? 'Update Book' : 'Add Book'}
                    </Button>
                    <Button variant="outline" onClick={resetForm} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Select a book to edit or add a new one</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Book Inventory ({books.length} books)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {books.map(book => (
                  <div key={book.id} className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50">
                    <div className="w-16 h-20 rounded overflow-hidden flex-shrink-0">
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{book.title}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{book.description}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="font-semibold">ZMW {book.price}</span>
                        <span className="text-sm text-gray-500">Stock: {book.qty}</span>
                        <Badge variant="secondary">{book.category}</Badge>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(book)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(book.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
