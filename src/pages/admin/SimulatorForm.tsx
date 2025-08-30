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
import { simulatorService, Simulator } from '@/services/adminService';

interface SimulatorFormData {
  name: string;
  type: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: string[];
  config: string;
  url?: string;
  externalUrl?: string;
  isExternal?: boolean;
  thumbnailUrl?: string;
}

const SimulatorForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [newTopic, setNewTopic] = useState('');

  const [formData, setFormData] = useState<SimulatorFormData>({
    name: '',
    type: '',
    description: '',
    status: 'draft',
    difficulty: 'beginner',
    topics: [],
    config: '',
    url: '',
    externalUrl: '',
    isExternal: false,
    thumbnailUrl: ''
  });

  const isEditing = !!id;

  useEffect(() => {
    const loadSimulator = async () => {
      if (isEditing && id) {
        try {
          const simulator = await simulatorService.getById(id);
          if (simulator) {
            setFormData({
              name: simulator.name,
              type: simulator.type,
              description: simulator.description,
              status: simulator.status,
              difficulty: simulator.difficulty,
              topics: simulator.topics,
              config: JSON.stringify(simulator.config, null, 2),
              url: simulator.url || '',
              externalUrl: simulator.externalUrl || '',
              isExternal: simulator.isExternal || false,
              thumbnailUrl: simulator.thumbnailUrl || ''
            });
          }
        } catch (error) {
          console.error('Error loading simulator:', error);
          toast({
            title: 'Error',
            description: 'Failed to load simulator data. Please try again.',
            variant: 'destructive',
          });
        }
      }
    };

    loadSimulator();
  }, [id, isEditing, toast]);

  const handleInputChange = (field: keyof SimulatorFormData, value: string | boolean | string[]) => {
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
      if (!formData.name || !formData.type || !formData.description) {
        toast({
          title: 'Validation Error',
          description: 'Please fill in all required fields.',
          variant: 'destructive',
        });
        return;
      }

      // Parse config JSON
      let parsedConfig;
      try {
        parsedConfig = JSON.parse(formData.config);
      } catch (error) {
        toast({
          title: 'Invalid JSON',
          description: 'Please enter valid JSON configuration.',
          variant: 'destructive',
        });
        return;
      }

      const simulatorData = {
        name: formData.name,
        type: formData.type,
        description: formData.description,
        status: formData.status,
        difficulty: formData.difficulty,
        topics: formData.topics,
        config: parsedConfig,
        url: formData.url,
        externalUrl: formData.externalUrl,
        isExternal: formData.isExternal,
        thumbnailUrl: formData.thumbnailUrl
      };

      if (isEditing && id) {
        await simulatorService.update(id, simulatorData);
        toast({
          title: 'Success',
          description: 'Simulator updated successfully.',
        });
      } else {
        await simulatorService.create(simulatorData);
        toast({
          title: 'Success',
          description: 'Simulator created successfully.',
        });
      }

      navigate('/admin/simulators');
    } catch (error) {
      console.error('Error saving simulator:', error);
      toast({
        title: 'Error',
        description: 'Failed to save simulator. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/simulators')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Simulators
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Edit Simulator' : 'Create New Simulator'}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter simulator name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="type">Type *</Label>
                <Input
                  id="type"
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  placeholder="e.g., Trading, Accounting, Finance"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe what this simulator does"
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
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* External Integration */}
        <Card className="mt-6">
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
              <Label htmlFor="isExternal">This is an external simulator app</Label>
            </div>
            
            {formData.isExternal && (
              <>
                <div>
                  <Label htmlFor="externalUrl">External App URL *</Label>
                  <Input
                    id="externalUrl"
                    value={formData.externalUrl}
                    onChange={(e) => handleInputChange('externalUrl', e.target.value)}
                    placeholder="https://your-simulator-app.com"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    URL to the external simulator application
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
                    Optional: Custom thumbnail image for the simulator
                  </p>
                </div>
              </>
            )}

            {!formData.isExternal && (
              <div>
                <Label htmlFor="url">Simulator URL</Label>
                <Input
                  id="url"
                  value={formData.url}
                  onChange={(e) => handleInputChange('url', e.target.value)}
                  placeholder="https://your-simulator.com"
                />
                <p className="text-xs text-gray-500 mt-1">
                  URL to the simulator if hosted elsewhere
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Topics */}
        <Card className="mt-6">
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

        {/* Configuration JSON */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Configuration JSON</CardTitle>
          </CardHeader>
          <CardContent>
            <Label htmlFor="config">Configuration (JSON format)</Label>
            <Textarea
              id="config"
              value={formData.config}
              onChange={(e) => handleInputChange('config', e.target.value)}
              placeholder='{"key": "value"}'
              rows={8}
              className="font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter configuration in valid JSON format
            </p>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            className="min-w-[120px]"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SimulatorForm;
