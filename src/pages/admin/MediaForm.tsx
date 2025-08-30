import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, Upload, X, Plus, FileAudio, FileVideo, FileText, Image } from 'lucide-react';
import { mediaService, Media } from '@/services/adminService';
import { useToast } from '@/hooks/use-toast';

const MediaForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [newTopic, setNewTopic] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [formData, setFormData] = useState<Omit<Media, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>>({
    name: '',
    type: 'video',
    description: '',
    status: 'draft',
    subject: '',
    topics: [],
    url: '',
    fileSize: 0,
    duration: 0,
    thumbnailUrl: '',
    isExternal: false
  });

  const isEditing = !!id;

  useEffect(() => {
    const loadMedia = async () => {
      if (isEditing && id) {
        try {
          const media = await mediaService.getById(id);
          if (media) {
            setFormData({
              name: media.name,
              type: media.type,
              description: media.description,
              status: media.status,
              subject: media.subject,
              topics: media.topics,
              url: media.url,
              fileSize: media.fileSize || 0,
              duration: media.duration || 0,
              thumbnailUrl: media.thumbnailUrl || '',
              isExternal: media.isExternal || false
            });
          }
        } catch (error) {
          console.error('Error loading media:', error);
          toast({
            title: 'Error',
            description: 'Failed to load media data. Please try again.',
            variant: 'destructive'
          });
        }
      }
    };
    loadMedia();
  }, [id, isEditing, toast]);

  const handleInputChange = (field: keyof typeof formData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTopic = () => {
    if (newTopic.trim() && !formData.topics.includes(newTopic.trim())) {
      setFormData(prev => ({
        ...prev,
        topics: [...prev.topics, newTopic.trim()]
      }));
      setNewTopic('');
    }
  };

  const handleRemoveTopic = (topicToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.filter(topic => topic !== topicToRemove)
    }));
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFormData(prev => ({
        ...prev,
        name: file.name,
        fileSize: file.size
      }));
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <FileVideo className="w-6 h-6 text-red-500" />;
      case 'audio':
        return <FileAudio className="w-6 h-6 text-purple-500" />;
      case 'document':
        return <FileText className="w-6 h-6 text-blue-500" />;
      case 'image':
        return <Image className="w-6 h-6 text-green-500" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!formData.name || !formData.description || !formData.subject) {
        throw new Error('Please fill in all required fields');
      }

      let mediaUrl = formData.url;

      // Upload file if a new file is selected
      if (selectedFile && !isEditing) {
        setUploading(true);
        const filePath = `media/${formData.type}/${Date.now()}_${selectedFile.name}`;
        mediaUrl = await mediaService.uploadFile(selectedFile, filePath);
        setUploading(false);
      }

      const mediaData = {
        ...formData,
        url: mediaUrl
      };

      if (isEditing && id) {
        await mediaService.update(id, mediaData);
        toast({
          title: 'Media Updated',
          description: 'The media has been updated successfully.'
        });
      } else {
        await mediaService.create(mediaData);
        toast({
          title: 'Media Created',
          description: 'The new media has been created successfully.'
        });
      }

      navigate('/admin/media');
    } catch (error: any) {
      console.error('Error saving media:', error);
      toast({
        title: 'Error',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/media')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Media
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Media' : 'Upload New Media'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {isEditing ? 'Update media details and settings' : 'Upload podcasts, videos, and other media files'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Upload */}
            {!isEditing && (
              <Card>
                <CardHeader>
                  <CardTitle>File Upload</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="file">Select Media File</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        type="file"
                        id="file"
                        onChange={handleFileSelect}
                        accept="video/*,audio/*,image/*,.pdf,.doc,.docx,.txt"
                        className="hidden"
                      />
                      <label htmlFor="file" className="cursor-pointer">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Supports video, audio, images, and documents
                        </p>
                      </label>
                    </div>
                    {selectedFile && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        {getFileIcon(formData.type)}
                        <div className="flex-1">
                          <p className="font-medium">{selectedFile.name}</p>
                          <p className="text-sm text-gray-500">
                            {formatFileSize(selectedFile.size)}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedFile(null)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter media name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="audio">Audio/Podcast</SelectItem>
                        <SelectItem value="document">Document</SelectItem>
                        <SelectItem value="image">Image</SelectItem>
                        <SelectItem value="youtube">YouTube Video</SelectItem>
                        <SelectItem value="audio_link">Audio Link</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter media description"
                    rows={3}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="e.g., Financial Accounting"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (seconds)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={formData.duration || ''}
                      onChange={(e) => handleInputChange('duration', parseInt(e.target.value) || 0)}
                      placeholder="Duration in seconds"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="space-y-2">
                    <Label htmlFor="url">Media URL</Label>
                    <Input
                      id="url"
                      value={formData.url}
                      onChange={(e) => handleInputChange('url', e.target.value)}
                      placeholder="Media URL"
                    />
                  </div>
                )}

                {/* External URL for YouTube and Audio Links */}
                {(formData.type === 'youtube' || formData.type === 'audio_link') && (
                  <div className="space-y-2">
                    <Label htmlFor="externalUrl">External URL *</Label>
                    <Input
                      id="externalUrl"
                      value={formData.url}
                      onChange={(e) => handleInputChange('url', e.target.value)}
                      placeholder={formData.type === 'youtube' ? 'YouTube URL' : 'Audio URL'}
                      required
                    />
                    <p className="text-xs text-gray-500">
                      {formData.type === 'youtube' 
                        ? 'Paste the full YouTube video URL' 
                        : 'Paste the direct audio file URL'
                      }
                    </p>
                  </div>
                )}

                {/* Thumbnail URL */}
                {(formData.type === 'youtube' || formData.type === 'video') && (
                  <div className="space-y-2">
                    <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                    <Input
                      id="thumbnailUrl"
                      value={formData.thumbnailUrl}
                      onChange={(e) => handleInputChange('thumbnailUrl', e.target.value)}
                      placeholder="Thumbnail image URL"
                    />
                    <p className="text-xs text-gray-500">
                      Optional: Custom thumbnail image URL
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="status">Media Status</Label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Topics */}
            <Card>
              <CardHeader>
                <CardTitle>Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newTopic}
                      onChange={(e) => setNewTopic(e.target.value)}
                      placeholder="Add a topic"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTopic())}
                    />
                    <Button
                      type="button"
                      onClick={handleAddTopic}
                      size="sm"
                      className="flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {formData.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        {topic}
                        <button
                          type="button"
                          onClick={() => handleRemoveTopic(topic)}
                          className="ml-1 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={loading || uploading}
                  >
                    {loading || uploading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        {uploading ? 'Uploading...' : 'Saving...'}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        {isEditing ? 'Update Media' : 'Upload Media'}
                      </div>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/admin/media')}
                    className="w-full"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default MediaForm;
