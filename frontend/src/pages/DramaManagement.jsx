import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DramaManagement = () => {
  const [dramas, setDramas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDramas();
  }, []);

  const fetchDramas = async () => {
    try {
      const response = await axios.get(`${API}/dramas`);
      setDramas(response.data);
    } catch (error) {
      console.error('Error fetching dramas:', error);
      toast.error('Failed to fetch dramas');
    }
  };

  const handleDelete = async (dramaId) => {
    try {
      await axios.delete(`${API}/dramas/${dramaId}`);
      toast.success('Drama deleted successfully');
      fetchDramas();
    } catch (error) {
      console.error('Error deleting drama:', error);
      toast.error('Failed to delete drama');
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white" data-testid="drama-management-title">Drama Management</h1>
        <Button
          onClick={() => navigate('/dramas/upload')}
          className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white"
          data-testid="add-drama-btn"
        >
          <Plus size={16} className="mr-2" />
          Add New Drama
        </Button>
      </div>

      <div className="bg-[#1A1A1A] rounded-xl border border-[#2A2A2A] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0F0F0F] border-b border-[#2A2A2A]">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Thumbnail</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Title</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Category</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Duration</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Views</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Rating</th>
                <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A2A2A]">
              {dramas.map((drama) => (
                <tr key={drama.id} className="hover:bg-[#0F0F0F] transition" data-testid={`drama-row-${drama.id}`}>
                  <td className="px-6 py-4">
                    <img
                      src={drama.thumbnail}
                      alt={drama.title}
                      className="w-20 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{drama.title}</div>
                    <div className="text-sm text-gray-400 mt-1">{drama.description.slice(0, 50)}...</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20">
                      {drama.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{formatDuration(drama.duration)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Eye size={14} className="text-gray-500" />
                      {drama.views.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      {drama.rating}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(drama.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                      data-testid={`delete-drama-${drama.id}`}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DramaManagement;