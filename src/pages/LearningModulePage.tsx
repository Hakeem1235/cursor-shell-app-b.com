import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChevronDown, ChevronRight, Play, BookOpen, Video as VideoIcon, Music, FileText, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { shellService } from '../services/shellService';
import { LearningModule, Topic, Subtopic, ContentItem, Video, Audio } from '../services/adminService';

interface TopicWithSubtopics extends Topic {
  subtopics: (Subtopic & {
    content: ContentItem | null;
    videos: Video[];
    audios: Audio[];
  })[];
}

interface ModuleWithTopics extends LearningModule {
  topics: TopicWithSubtopics[];
}

export default function LearningModulePage() {
  const { module: moduleId } = useParams<{ module: string }>();
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const [module, setModule] = useState<ModuleWithTopics | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedTopics, setExpandedTopics] = useState<string[]>([]);
  const [expandedSubtopics, setExpandedSubtopics] = useState<string[]>([]);
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | null>(null);

  useEffect(() => {
    if (moduleId) {
      loadModuleData();
    }
  }, [moduleId]);

  const loadModuleData = async () => {
    try {
      setLoading(true);
      const moduleData = await shellService.getCompleteModuleStructure(moduleId!);
      setModule(moduleData);
      
      // Auto-expand first topic and subtopic
      if (moduleData && moduleData.topics && moduleData.topics.length > 0) {
        const firstTopic = moduleData.topics[0];
        setExpandedTopics([firstTopic.id!]);
        
        if (firstTopic.subtopics && firstTopic.subtopics.length > 0) {
          const firstSubtopic = firstTopic.subtopics[0];
          setExpandedSubtopics([firstSubtopic.id!]);
          setSelectedSubtopic(firstSubtopic.id!);
        }
      }
    } catch (error) {
      console.error('Error loading module data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTopic = (topicId: string) => {
    setExpandedTopics(prev =>
      prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const toggleSubtopic = (subtopicId: string) => {
    setExpandedSubtopics(prev =>
      prev.includes(subtopicId)
        ? prev.filter(id => id !== subtopicId)
        : [...prev, subtopicId]
    );
  };

  const selectSubtopic = (subtopicId: string) => {
    setSelectedSubtopic(subtopicId);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: 'default',
      inactive: 'secondary',
      draft: 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  const extractYouTubeVideoId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const renderVideoPlayer = (video: Video) => {
    const videoId = extractYouTubeVideoId(video.url);
    
    if (videoId) {
      return (
        <div key={video.id} className="mb-6">
          <h4 className="text-lg font-semibold mb-2">{video.title || 'Video'}</h4>
          {video.description && (
            <p className="text-gray-600 mb-3">{video.description}</p>
          )}
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${videoId}`}
              title={video.title || 'Video'}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      );
    } else {
      return (
        <div key={video.id} className="mb-6">
          <h4 className="text-lg font-semibold mb-2">{video.title || 'Video'}</h4>
          {video.description && (
            <p className="text-gray-600 mb-3">{video.description}</p>
          )}
          <video
            className="w-full rounded-lg"
            controls
            src={video.url}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }
  };

  const renderAudioPlayer = (audio: Audio) => {
    return (
      <div key={audio.id} className="mb-6">
        <h4 className="text-lg font-semibold mb-2">{audio.title || 'Audio'}</h4>
        {audio.description && (
          <p className="text-gray-600 mb-3">{audio.description}</p>
        )}
        <audio
          className="w-full"
          controls
          src={audio.url}
        >
          Your browser does not support the audio tag.
        </audio>
      </div>
    );
  };

  const getSelectedSubtopicData = () => {
    if (!module || !selectedSubtopic) return null;
    
    for (const topic of module.topics) {
      for (const subtopic of topic.subtopics) {
        if (subtopic.id === selectedSubtopic) {
          return subtopic;
        }
      }
    }
    return null;
  };

  const selectedSubtopicData = getSelectedSubtopicData();

  if (loading) {
    return (
      <div className={`min-h-screen ${
        isDarkMode 
          ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
          : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
      }`}>
        <Navbar />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className={`${isDarkMode ? 'text-white' : 'text-gray-600'}`}>Loading learning module...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className={`min-h-screen ${
        isDarkMode 
          ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
          : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
      }`}>
        <Navbar />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                Module Not Found
              </h2>
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                The learning module you're looking for doesn't exist or is not available.
              </p>
              <Link to="/dashboard">
                <Button>Back to Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${
      isDarkMode 
        ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
    }`}>
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
            
            <div className="space-y-2">
              <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {module.title}
              </h1>
              <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'} text-lg`}>
                {module.description}
              </p>
              <div className="flex items-center space-x-4">
                {getStatusBadge(module.status)}
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {module.topics.length} topics
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Topics Navigation */}
            <div className="lg:col-span-1">
              <Card className={
                isDarkMode 
                  ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                  : 'bg-white/70 border-blue-200'
              }>
                <CardHeader>
                  <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                    <BookOpen className="h-5 w-5" />
                    <span>Topics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {module.topics.map((topic) => (
                      <div key={topic.id} className="space-y-1">
                        <button
                          onClick={() => toggleTopic(topic.id!)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                            isDarkMode 
                              ? 'text-[#CFCFCF] hover:text-[#00FFD6] hover:bg-[#2E2F36]/50' 
                              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          <span className="font-medium">{topic.title}</span>
                          {expandedTopics.includes(topic.id!) ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </button>
                        
                        {expandedTopics.includes(topic.id!) && (
                          <div className="ml-4 space-y-1">
                            {topic.subtopics.map((subtopic) => (
                              <button
                                key={subtopic.id}
                                onClick={() => {
                                  toggleSubtopic(subtopic.id!);
                                  selectSubtopic(subtopic.id!);
                                }}
                                className={`w-full flex items-center justify-between p-2 rounded-md transition-all text-sm ${
                                  selectedSubtopic === subtopic.id
                                    ? isDarkMode 
                                      ? 'text-[#00FFD6] bg-[#00FFD6]/10' 
                                      : 'text-blue-600 bg-blue-100'
                                    : isDarkMode 
                                      ? 'text-[#CFCFCF] hover:text-[#A8FF00] hover:bg-[#2E2F36]/30' 
                                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                }`}
                              >
                                <span>{subtopic.title}</span>
                                                                 <div className="flex items-center space-x-1">
                                   {subtopic.content && <FileText size={12} />}
                                   {subtopic.videos.length > 0 && <VideoIcon size={12} />}
                                   {subtopic.audios.length > 0 && <Music size={12} />}
                                 </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Content Display */}
            <div className="lg:col-span-2">
              {selectedSubtopicData ? (
                <div className="space-y-6">
                  {/* Subtopic Header */}
                  <Card className={
                    isDarkMode 
                      ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                      : 'bg-white/70 border-blue-200'
                  }>
                    <CardHeader>
                      <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {selectedSubtopicData.title}
                      </CardTitle>
                      {selectedSubtopicData.description && (
                        <p className={`${isDarkMode ? 'text-[#CFCFCF]' : 'text-gray-600'}`}>
                          {selectedSubtopicData.description}
                        </p>
                      )}
                    </CardHeader>
                  </Card>

                  {/* Text Content */}
                  {selectedSubtopicData.content && (
                    <Card className={
                      isDarkMode 
                        ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                        : 'bg-white/70 border-blue-200'
                    }>
                      <CardHeader>
                        <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                          <FileText className="h-5 w-5" />
                          <span>Content</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div 
                          className={`prose max-w-none ${isDarkMode ? 'prose-invert' : ''}`}
                          dangerouslySetInnerHTML={{ __html: selectedSubtopicData.content.text }}
                        />
                      </CardContent>
                    </Card>
                  )}

                  {/* Videos */}
                  {selectedSubtopicData.videos.length > 0 && (
                    <Card className={
                      isDarkMode 
                        ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                        : 'bg-white/70 border-blue-200'
                    }>
                      <CardHeader>
                                                 <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                           <VideoIcon className="h-5 w-5" />
                           <span>Videos ({selectedSubtopicData.videos.length})</span>
                         </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {selectedSubtopicData.videos.map(renderVideoPlayer)}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Audios */}
                  {selectedSubtopicData.audios.length > 0 && (
                    <Card className={
                      isDarkMode 
                        ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                        : 'bg-white/70 border-blue-200'
                    }>
                      <CardHeader>
                        <CardTitle className={`${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center space-x-2`}>
                          <Music className="h-5 w-5" />
                          <span>Audios ({selectedSubtopicData.audios.length})</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {selectedSubtopicData.audios.map(renderAudioPlayer)}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <Card className={
                  isDarkMode 
                    ? 'bg-[#2E2F36]/50 border-[#00FFD6]/20' 
                    : 'bg-white/70 border-blue-200'
                }>
                  <CardContent className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                      Select a subtopic to view its content
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
