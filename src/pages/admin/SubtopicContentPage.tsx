import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Edit, Trash2, ArrowLeft, BookOpen, GripVertical, Video as VideoIcon, Music, FileText, X } from 'lucide-react';
import { 
  subtopicService, 
  topicService, 
  contentItemService, 
  videoService, 
  audioService,
  Subtopic, 
  Topic, 
  ContentItem, 
  Video, 
  Audio 
} from '@/services/adminService';
import { useToast } from '@/hooks/use-toast';

const SubtopicContentPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [subtopics, setSubtopics] = useState<Subtopic[]>([]);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSubtopic, setEditingSubtopic] = useState<Subtopic | null>(null);
  const [formData, setFormData] = useState<Partial<Subtopic>>({
    title: '',
    description: '',
    order: 1,
    status: 'draft'
  });

  // Content management states
  const [selectedSubtopic, setSelectedSubtopic] = useState<Subtopic | null>(null);
  const [content, setContent] = useState<ContentItem | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [audios, setAudios] = useState<Audio[]>([]);
  const [showContentForm, setShowContentForm] = useState(false);
  const [showVideoForm, setShowVideoForm] = useState(false);
  const [showAudioForm, setShowAudioForm] = useState(false);

  // Form data for content, videos, and audios
  const [contentFormData, setContentFormData] = useState<Partial<ContentItem>>({
    text: ''
  });
  const [videoFormData, setVideoFormData] = useState<Partial<Video>>({
    url: '',
    title: '',
    description: '',
    order: 1,
    status: 'active'
  });
  const [audioFormData, setAudioFormData] = useState<Partial<Audio>>({
    url: '',
    title: '',
    description: '',
    order: 1,
    status: 'active'
  });

  useEffect(() => {
    if (topicId) {
      loadData();
    }
  }, [topicId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [subtopicsData, topicData] = await Promise.all([
        subtopicService.getByTopicId(topicId!),
        topicService.getById(topicId!)
      ]);
      setSubtopics(subtopicsData);
      setTopic(topicData);
    } catch (error) {
      console.error('Error loading subtopics:', error);
      toast({
        title: 'Error',
        description: 'Failed to load subtopics.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const loadSubtopicContent = async (subtopicId: string) => {
    try {
      const [contentData, videosData, audiosData] = await Promise.all([
        contentItemService.getBySubtopicId(subtopicId),
        videoService.getBySubtopicId(subtopicId),
        audioService.getBySubtopicId(subtopicId)
      ]);
      setContent(contentData);
      setVideos(videosData);
      setAudios(audiosData);
    } catch (error) {
      console.error('Error loading subtopic content:', error);
    }
  };

  const handleSubtopicSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title) {
      toast({
        title: 'Validation Error',
        description: 'Please enter a subtopic title.',
        variant: 'destructive'
      });
      return;
    }

    try {
      if (editingSubtopic) {
        await subtopicService.update(editingSubtopic.id!, formData);
        toast({
          title: 'Success',
          description: 'Subtopic updated successfully.'
        });
      } else {
        await subtopicService.create({
          ...formData,
          topic_id: topicId!
        } as Omit<Subtopic, 'id' | 'createdAt' | 'updatedAt'>);
        toast({
          title: 'Success',
          description: 'Subtopic created successfully.'
        });
      }
      
      resetSubtopicForm();
      loadData();
    } catch (error) {
      console.error('Error saving subtopic:', error);
      toast({
        title: 'Error',
        description: 'Failed to save subtopic.',
        variant: 'destructive'
      });
    }
  };

  const handleContentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contentFormData.text) {
      toast({
        title: 'Validation Error',
        description: 'Please enter content text.',
        variant: 'destructive'
      });
      return;
    }

    try {
      if (content) {
        await contentItemService.update(content.id!, contentFormData);
        toast({
          title: 'Success',
          description: 'Content updated successfully.'
        });
      } else {
        await contentItemService.create({
          ...contentFormData,
          subtopic_id: selectedSubtopic!.id!
        } as Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>);
        toast({
          title: 'Success',
          description: 'Content created successfully.'
        });
      }
      
      resetContentForm();
      if (selectedSubtopic) {
        loadSubtopicContent(selectedSubtopic.id!);
      }
    } catch (error) {
      console.error('Error saving content:', error);
      toast({
        title: 'Error',
        description: 'Failed to save content.',
        variant: 'destructive'
      });
    }
  };

  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!videoFormData.url) {
      toast({
        title: 'Validation Error',
        description: 'Please enter a video URL.',
        variant: 'destructive'
      });
      return;
    }

    try {
      await videoService.create({
        ...videoFormData,
        subtopic_id: selectedSubtopic!.id!
      } as Omit<Video, 'id' | 'createdAt' | 'updatedAt'>);
      
      toast({
        title: 'Success',
        description: 'Video added successfully.'
      });
      
      resetVideoForm();
      if (selectedSubtopic) {
        loadSubtopicContent(selectedSubtopic.id!);
      }
    } catch (error) {
      console.error('Error saving video:', error);
      toast({
        title: 'Error',
        description: 'Failed to save video.',
        variant: 'destructive'
      });
    }
  };

  const handleAudioSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!audioFormData.url) {
      toast({
        title: 'Validation Error',
        description: 'Please enter an audio URL.',
        variant: 'destructive'
      });
      return;
    }

    try {
      await audioService.create({
        ...audioFormData,
        subtopic_id: selectedSubtopic!.id!
      } as Omit<Audio, 'id' | 'createdAt' | 'updatedAt'>);
      
      toast({
        title: 'Success',
        description: 'Audio added successfully.'
      });
      
      resetAudioForm();
      if (selectedSubtopic) {
        loadSubtopicContent(selectedSubtopic.id!);
      }
    } catch (error) {
      console.error('Error saving audio:', error);
      toast({
        title: 'Error',
        description: 'Failed to save audio.',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteVideo = async (videoId: string) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await videoService.delete(videoId);
        toast({
          title: 'Success',
          description: 'Video deleted successfully.'
        });
        if (selectedSubtopic) {
          loadSubtopicContent(selectedSubtopic.id!);
        }
      } catch (error) {
        console.error('Error deleting video:', error);
        toast({
          title: 'Error',
          description: 'Failed to delete video.',
          variant: 'destructive'
        });
      }
    }
  };

  const handleDeleteAudio = async (audioId: string) => {
    if (window.confirm('Are you sure you want to delete this audio?')) {
      try {
        await audioService.delete(audioId);
        toast({
          title: 'Success',
          description: 'Audio deleted successfully.'
        });
        if (selectedSubtopic) {
          loadSubtopicContent(selectedSubtopic.id!);
        }
      } catch (error) {
        console.error('Error deleting audio:', error);
        toast({
          title: 'Error',
          description: 'Failed to delete audio.',
          variant: 'destructive'
        });
      }
    }
  };

  const handleSubtopicSelect = (subtopic: Subtopic) => {
    setSelectedSubtopic(subtopic);
    loadSubtopicContent(subtopic.id!);
  };

  const resetSubtopicForm = () => {
    setFormData({
      title: '',
      description: '',
      order: 1,
      status: 'draft'
    });
    setEditingSubtopic(null);
    setShowForm(false);
  };

  const resetContentForm = () => {
    setContentFormData({ text: '' });
    setShowContentForm(false);
  };

  const resetVideoForm = () => {
    setVideoFormData({
      url: '',
      title: '',
      description: '',
      order: 1,
      status: 'active'
    });
    setShowVideoForm(false);
  };

  const resetAudioForm = () => {
    setAudioFormData({
      url: '',
      title: '',
      description: '',
      order: 1,
      status: 'active'
    });
    setShowAudioForm(false);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: 'default',
      inactive: 'secondary',
      draft: 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading subtopics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={() => navigate(`/admin/learning-modules/${topic?.module_id}/topics`)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Topics</span>
          </Button>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subtopic Content</h1>
          <p className="text-gray-600 mt-2">
            {topic ? `Managing subtopics for "${topic.title}"` : 'Loading topic...'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Subtopics List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Subtopics ({subtopics.length})</CardTitle>
              <Button onClick={() => setShowForm(true)} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {subtopics.length === 0 ? (
                <div className="text-center py-4">
                  <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">No subtopics</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {subtopics.map((subtopic) => (
                    <div
                      key={subtopic.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedSubtopic?.id === subtopic.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleSubtopicSelect(subtopic)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{subtopic.title}</p>
                          {subtopic.description && (
                            <p className="text-xs text-gray-500 line-clamp-1">{subtopic.description}</p>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          {getStatusBadge(subtopic.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Subtopic Form */}
          {showForm && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-sm">{editingSubtopic ? 'Edit Subtopic' : 'Create Subtopic'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubtopicSubmit} className="space-y-3">
                  <div>
                    <Label htmlFor="subtopic-title" className="text-xs">Title *</Label>
                    <Input
                      id="subtopic-title"
                      value={formData.title || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter title"
                      className="mt-1 text-sm"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subtopic-description" className="text-xs">Description</Label>
                    <Textarea
                      id="subtopic-description"
                      value={formData.description || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter description"
                      className="mt-1 text-sm"
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="subtopic-order" className="text-xs">Order</Label>
                      <Input
                        id="subtopic-order"
                        type="number"
                        value={formData.order || 1}
                        onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                        className="mt-1 text-sm"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subtopic-status" className="text-xs">Status</Label>
                      <Select
                        value={formData.status || 'draft'}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as any }))}
                      >
                        <SelectTrigger className="mt-1 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button type="submit" size="sm" className="flex-1">
                      {editingSubtopic ? 'Update' : 'Create'}
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={resetSubtopicForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Content Management */}
        <div className="lg:col-span-3">
          {selectedSubtopic ? (
            <div className="space-y-6">
              {/* Content */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Content</span>
                  </CardTitle>
                  <Button onClick={() => setShowContentForm(true)} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    {content ? 'Edit' : 'Add'} Content
                  </Button>
                </CardHeader>
                <CardContent>
                  {content ? (
                    <div className="prose max-w-none">
                      <div dangerouslySetInnerHTML={{ __html: content.text }} />
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p>No content added yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Videos */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                                     <CardTitle className="flex items-center space-x-2">
                     <VideoIcon className="h-5 w-5" />
                     <span>Videos ({videos.length})</span>
                   </CardTitle>
                  <Button onClick={() => setShowVideoForm(true)} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Video
                  </Button>
                </CardHeader>
                <CardContent>
                  {videos.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <VideoIcon className="h-8 w-8 mx-auto mb-2" />
                      <p>No videos added yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {videos.map((video) => (
                        <div key={video.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">{video.title || 'Untitled Video'}</p>
                            {video.description && (
                              <p className="text-sm text-gray-500">{video.description}</p>
                            )}
                            <p className="text-xs text-gray-400">{video.url}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteVideo(video.id!)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Audios */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Music className="h-5 w-5" />
                    <span>Audios ({audios.length})</span>
                  </CardTitle>
                  <Button onClick={() => setShowAudioForm(true)} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Audio
                  </Button>
                </CardHeader>
                <CardContent>
                  {audios.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Music className="h-8 w-8 mx-auto mb-2" />
                      <p>No audios added yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {audios.map((audio) => (
                        <div key={audio.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">{audio.title || 'Untitled Audio'}</p>
                            {audio.description && (
                              <p className="text-sm text-gray-500">{audio.description}</p>
                            )}
                            <p className="text-xs text-gray-400">{audio.url}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteAudio(audio.id!)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Select a subtopic to manage its content</p>
              </CardContent>
            </Card>
          )}

          {/* Content Form */}
          {showContentForm && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>{content ? 'Edit Content' : 'Add Content'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContentSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="content-text">Content Text</Label>
                    <Textarea
                      id="content-text"
                      value={contentFormData.text || ''}
                      onChange={(e) => setContentFormData(prev => ({ ...prev, text: e.target.value }))}
                      placeholder="Enter content text (supports HTML)"
                      rows={8}
                      className="mt-1"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button type="submit" className="flex-1">
                      {content ? 'Update Content' : 'Add Content'}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetContentForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Video Form */}
          {showVideoForm && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Add Video</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleVideoSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="video-url">Video URL *</Label>
                    <Input
                      id="video-url"
                      value={videoFormData.url || ''}
                      onChange={(e) => setVideoFormData(prev => ({ ...prev, url: e.target.value }))}
                      placeholder="Enter YouTube URL or direct video link"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="video-title">Title</Label>
                    <Input
                      id="video-title"
                      value={videoFormData.title || ''}
                      onChange={(e) => setVideoFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter video title"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="video-description">Description</Label>
                    <Textarea
                      id="video-description"
                      value={videoFormData.description || ''}
                      onChange={(e) => setVideoFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter video description"
                      rows={2}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="video-order">Display Order</Label>
                      <Input
                        id="video-order"
                        type="number"
                        value={videoFormData.order || 1}
                        onChange={(e) => setVideoFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="video-status">Status</Label>
                      <Select
                        value={videoFormData.status || 'active'}
                        onValueChange={(value) => setVideoFormData(prev => ({ ...prev, status: value as any }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button type="submit" className="flex-1">
                      Add Video
                    </Button>
                    <Button type="button" variant="outline" onClick={resetVideoForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Audio Form */}
          {showAudioForm && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Add Audio</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAudioSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="audio-url">Audio URL *</Label>
                    <Input
                      id="audio-url"
                      value={audioFormData.url || ''}
                      onChange={(e) => setAudioFormData(prev => ({ ...prev, url: e.target.value }))}
                      placeholder="Enter audio file URL or streaming link"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="audio-title">Title</Label>
                    <Input
                      id="audio-title"
                      value={audioFormData.title || ''}
                      onChange={(e) => setAudioFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter audio title"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="audio-description">Description</Label>
                    <Textarea
                      id="audio-description"
                      value={audioFormData.description || ''}
                      onChange={(e) => setAudioFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter audio description"
                      rows={2}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="audio-order">Display Order</Label>
                      <Input
                        id="audio-order"
                        type="number"
                        value={audioFormData.order || 1}
                        onChange={(e) => setAudioFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="audio-status">Status</Label>
                      <Select
                        value={audioFormData.status || 'active'}
                        onValueChange={(value) => setAudioFormData(prev => ({ ...prev, status: value as any }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button type="submit" className="flex-1">
                      Add Audio
                    </Button>
                    <Button type="button" variant="outline" onClick={resetAudioForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubtopicContentPage;
