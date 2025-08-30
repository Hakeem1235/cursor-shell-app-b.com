import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Save, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { tutorService, Tutor } from '@/services/adminService';

interface TutorFormData {
  name: string;
  subject: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: string[];
  instructions: string;
  modelConfig: string;
  externalUrl?: string;
  isExternal?: boolean;
  thumbnailUrl?: string;
}

const TutorForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [newTopic, setNewTopic] = useState('');

  const [formData, setFormData] = useState<TutorFormData>({
    name: '',
    subject: '',
    description: '',
    status: 'draft',
    difficulty: 'beginner',
    topics: [],
    instructions: '',
    modelConfig: '',
    externalUrl: '',
    isExternal: false,
    thumbnailUrl: ''
  });

  const isEditing = !!id;

  useEffect(() => {
    const loadTutor = async () => {
      if (isEditing && id) {
        try {
          const tutor = await tutorService.getById(id);
          if (tutor) {
            setFormData({
              name: tutor.name,
              subject: tutor.subject,
              description: tutor.description,
              status: tutor.status,
              difficulty: tutor.difficulty,
              topics: tutor.topics,
              instructions: tutor.instructions,
              modelConfig: tutor.modelConfig,
              externalUrl: tutor.externalUrl || '',
              isExternal: tutor.isExternal || false,
              thumbnailUrl: tutor.thumbnailUrl || ''
            });
          }
        } catch (error) {
          console.error('Error loading tutor:', error);
          toast({
            title: 'Error',
            description: 'Failed to load tutor data. Please try again.',
            variant: 'destructive',
          });
        }
      }
    };

    loadTutor();
  }, [id, isEditing, toast]);

  const handleInputChange = (field: keyof TutorFormData, value: string | string[] | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTopic = () => {
    if (newTopic.trim() && !formData.topics.includes(newTopic.trim())) {
      handleInputChange('topics', [...formData.topics, newTopic.trim()]);
      setNewTopic('');
    }
  };

  const removeTopic = (topicToRemove: string) => {
    handleInputChange('topics', formData.topics.filter(topic => topic !== topicToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate form
      if (!formData.name || !formData.subject || !formData.description) {
        throw new Error('Please fill in all required fields');
      }

      if (isEditing && id) {
        // Update existing tutor
        await tutorService.update(id, formData);
        toast({
          title: 'Tutor Updated',
          description: 'The tutor has been updated successfully.',
        });
      } else {
        // Create new tutor
        await tutorService.create(formData);
        toast({
          title: 'Tutor Created',
          description: 'The new tutor has been created successfully.',
        });
      }

      navigate('/admin/tutors');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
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
          onClick={() => navigate('/admin/tutors')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tutors
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Tutor' : 'Add New Tutor'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {isEditing ? 'Update tutor configuration' : 'Create a new AI tutor'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter tutor name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="e.g., Accounting, Statistics"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe what this tutor specializes in"
                    rows={3}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => handleInputChange('status', value as any)}
                    >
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
                  <div>
                    <Label htmlFor="difficulty">Difficulty Level</Label>
                    <Select
                      value={formData.difficulty}
                      onValueChange={(value) => handleInputChange('difficulty', value as any)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="modelConfig">AI Model</Label>
                  <Select
                    value={formData.modelConfig}
                    onValueChange={(value) => handleInputChange('modelConfig', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      <SelectItem value="claude-3">Claude-3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* External Integration */}
            <Card>
              <CardHeader>
                <CardTitle>External Integration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isExternal"
                    checked={formData.isExternal}
                    onChange={(e) => handleInputChange('isExternal', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="isExternal">This is an external AI tutor app</Label>
                </div>
                
                {formData.isExternal && (
                  <>
                    <div>
                      <Label htmlFor="externalUrl">External App URL *</Label>
                      <Input
                        id="externalUrl"
                        value={formData.externalUrl}
                        onChange={(e) => handleInputChange('externalUrl', e.target.value)}
                        placeholder="https://your-tutor-app.com"
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        URL to the external AI tutor application
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                      <Input
                        id="thumbnailUrl"
                        value={formData.thumbnailUrl}
                        onChange={(e) => handleInputChange('thumbnailUrl', e.target.value)}
                        placeholder="https://example.com/thumbnail.jpg"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Optional: Custom thumbnail image for the tutor
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Topics */}
            <Card>
              <CardHeader>
                <CardTitle>Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="Add a topic"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTopic())}
                  />
                  <Button type="button" onClick={addTopic} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.topics.map((topic, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {topic}
                      <button
                        type="button"
                        onClick={() => removeTopic(topic)}
                        className="ml-1 hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>AI Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <Label htmlFor="instructions">System Instructions</Label>
                <Textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) => handleInputChange('instructions', e.target.value)}
                  placeholder="Define how the AI tutor should behave and respond..."
                  rows={6}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {isEditing ? 'Update Tutor' : 'Create Tutor'}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/admin/tutors')}
                  className="w-full"
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Name</Label>
                  <p className="text-sm text-gray-600">{formData.name || 'Not set'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Subject</Label>
                  <p className="text-sm text-gray-600">{formData.subject || 'Not set'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge variant={formData.status === 'active' ? 'default' : 'secondary'}>
                    {formData.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Topics ({formData.topics.length})</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {formData.topics.slice(0, 3).map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                    {formData.topics.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{formData.topics.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TutorForm;
