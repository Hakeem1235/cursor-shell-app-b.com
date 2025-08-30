import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Search, Link, Unlink, Play, Download, Eye } from 'lucide-react';
import { contentService, mediaService, Content, Media } from '@/services/adminService';
import { useToast } from '@/hooks/use-toast';

interface ContentWithMedia extends Content {
  linkedMedia?: string[]; // Array of media IDs
}

const ContentMediaLink: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const [content, setContent] = useState<ContentWithMedia | null>(null);
  const [availableMedia, setAvailableMedia] = useState<Media[]>([]);
  const [linkedMediaIds, setLinkedMediaIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      
      try {
        const [contentData, mediaData] = await Promise.all([
          contentService.getById(id),
          mediaService.getAll()
        ]);

        if (contentData) {
          setContent(contentData as ContentWithMedia);
          // Initialize linked media IDs (this would come from a separate collection in a real app)
          setLinkedMediaIds(contentData.linkedMedia || []);
        }
        setAvailableMedia(mediaData);
      } catch (error) {
        console.error('Error loading data:', error);
        toast({
          title: 'Error',
          description: 'Failed to load content and media data.',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, toast]);

  const filteredMedia = availableMedia.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      video: 'default',
      audio: 'secondary',
      document: 'destructive',
      image: 'outline'
    };
    return <Badge variant={variants[type] || 'outline'}>{type}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: 'default',
      inactive: 'secondary',
      draft: 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return 'N/A';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleMediaLink = (mediaId: string) => {
    setLinkedMediaIds(prev => {
      if (prev.includes(mediaId)) {
        return prev.filter(id => id !== mediaId);
      } else {
        return [...prev, mediaId];
      }
    });
  };

  const handleSaveLinks = async () => {
    if (!content) return;
    
    setSaving(true);
    try {
      // In a real app, you would update a separate collection or field
      // that tracks content-media relationships
      await contentService.update(content.id!, {
        linkedMedia: linkedMediaIds
      } as any);
      
      toast({
        title: 'Success',
        description: 'Media links have been updated successfully.'
      });
      
      navigate('/admin/content');
    } catch (error) {
      console.error('Error saving media links:', error);
      toast({
        title: 'Error',
        description: 'Failed to save media links. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePreviewMedia = (media: Media) => {
    if (media.type === 'video' || media.type === 'audio') {
      window.open(media.url, '_blank');
    } else {
      // For documents and images, you might want to show a preview modal
      window.open(media.url, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading content and media...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Content not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">The content you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/admin/content')} className="mt-4">
            Back to Content
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/content')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Content
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Link Media to Content
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Link podcasts, videos, and other media to "{content.title}"
          </p>
        </div>
      </div>

      {/* Content Info */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{content.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{content.description}</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline">{content.type}</Badge>
                <Badge variant="outline">{content.subject}</Badge>
                <Badge variant="outline">{content.difficulty}</Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Linked Media</p>
              <p className="text-2xl font-bold text-blue-600">{linkedMediaIds.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search media..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Video</SelectItem>
                <SelectItem value="audio">Audio/Podcast</SelectItem>
                <SelectItem value="document">Document</SelectItem>
                <SelectItem value="image">Image</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-500 flex items-center">
              {filteredMedia.length} of {availableMedia.length} media items
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Table */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5" />
            Available Media
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Media</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Size/Duration</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMedia.map((media) => (
                <TableRow key={media.id}>
                  <TableCell>
                    <Checkbox
                      checked={linkedMediaIds.includes(media.id!)}
                      onCheckedChange={() => handleToggleMediaLink(media.id!)}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {media.name}
                      </div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {media.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(media.type)}</TableCell>
                  <TableCell className="font-medium">{media.subject}</TableCell>
                  <TableCell>{getStatusBadge(media.status)}</TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {media.type === 'video' || media.type === 'audio' 
                      ? formatDuration(media.duration)
                      : formatFileSize(media.fileSize)
                    }
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreviewMedia(media)}
                        className="h-8 w-8 p-0"
                      >
                        {media.type === 'video' || media.type === 'audio' ? (
                          <Play className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(media.url, '_blank')}
                        className="h-8 w-8 p-0"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {linkedMediaIds.length} media items selected
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/content')}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveLinks}
            disabled={saving}
            className="flex items-center gap-2"
          >
            {saving ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Saving...
              </div>
            ) : (
              <>
                <Link className="w-4 h-4" />
                Save Media Links
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContentMediaLink;
