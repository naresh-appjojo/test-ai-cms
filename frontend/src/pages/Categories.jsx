import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('Failed to fetch categories');
    }
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    try {
      await axios.post(`${API}/categories`, { name: newCategory });
      toast.success('Category added successfully');
      setNewCategory('');
      fetchCategories();
    } catch (error) {
      console.error('Error adding category:', error);
      toast.error('Failed to add category');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white" data-testid="categories-title">Categories</h1>
      </div>

      <div className="bg-[#1A1A1A] rounded-xl border border-[#2A2A2A] p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Category</h2>
        <div className="flex gap-3">
          <Input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Enter category name"
            className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
            data-testid="new-category-input"
          />
          <Button
            onClick={handleAddCategory}
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white"
            data-testid="add-category-btn"
          >
            <Plus size={16} className="mr-2" />
            Add
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-xl border border-[#2A2A2A] p-6 hover:border-[#8B5CF6] transition"
            data-testid={`category-card-${category.id}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-lg flex items-center justify-center">
                <FolderOpen size={24} className="text-[#8B5CF6]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{category.dramaCount} dramas</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;