import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DramaUpload = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    thumbnail: '',
    videoUrl: '',
    duration: '',
    category: '',
    cast: ''
  });

  const categories = ['Romance', 'Action', 'Comedy', 'Thriller', 'Fantasy', 'Drama', 'Horror', 'Mystery'];

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        thumbnail: formData.thumbnail,
        videoUrl: formData.videoUrl,
        duration: parseInt(formData.duration),
        category: formData.category,
        cast: formData.cast.split(',').map(c => c.trim()).filter(Boolean)
      };

      await axios.post(`${API}/dramas`, payload);
      toast.success('Drama uploaded successfully!');
      navigate('/dramas');
    } catch (error) {
      console.error('Error uploading drama:', error);
      toast.error('Failed to upload drama');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/dramas')}
          className="text-gray-400 hover:text-white"
          data-testid="back-btn"
        >
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-3xl font-bold text-white" data-testid="upload-drama-title">Upload New Drama</h1>
      </div>

      <div className="bg-[#1A1A1A] rounded-xl border border-[#2A2A2A] p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-300">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
              placeholder="Enter drama title"
              required
              data-testid="drama-title-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-[#0F0F0F] border-[#2A2A2A] text-white min-h-[100px]"
              placeholder="Enter drama description"
              required
              data-testid="drama-description-input"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="thumbnail" className="text-gray-300">Thumbnail URL</Label>
              <Input
                id="thumbnail"
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
                placeholder="https://example.com/image.jpg"
                required
                data-testid="drama-thumbnail-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="videoUrl" className="text-gray-300">Video URL</Label>
              <Input
                id="videoUrl"
                value={formData.videoUrl}
                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
                placeholder="https://example.com/video.mp4"
                required
                data-testid="drama-video-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="duration" className="text-gray-300">Duration (seconds)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
                placeholder="180"
                required
                data-testid="drama-duration-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-gray-300">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })} required>
                <SelectTrigger className="bg-[#0F0F0F] border-[#2A2A2A] text-white" data-testid="drama-category-select">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cast" className="text-gray-300">Cast (comma-separated)</Label>
            <Input
              id="cast"
              value={formData.cast}
              onChange={(e) => setFormData({ ...formData, cast: e.target.value })}
              className="bg-[#0F0F0F] border-[#2A2A2A] text-white"
              placeholder="Actor 1, Actor 2, Actor 3"
              data-testid="drama-cast-input"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white flex-1"
              data-testid="submit-drama-btn"
            >
              Upload Drama
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dramas')}
              className="bg-transparent border-[#2A2A2A] text-gray-400 hover:bg-[#0F0F0F]"
              data-testid="cancel-drama-btn"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DramaUpload;