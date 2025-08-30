import React, { useState, useEffect } from 'react';
import { MicroAppRegistry, MicroAppConfig } from '@/services/microAppRegistry';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, ExternalLink, AlertCircle } from 'lucide-react';

interface MicroAppLoaderProps {
  type: 'tutor' | 'simulator' | 'media' | 'content';
  appId: string;
  className?: string;
}

export const MicroAppLoader: React.FC<MicroAppLoaderProps> = ({ 
  type, 
  appId, 
  className = "w-full h-full" 
}) => {
  const [microApp, setMicroApp] = useState<MicroAppConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    const loadMicroApp = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const appConfig = await MicroAppRegistry.getMicroAppById(type, appId);
        
        if (!appConfig) {
          setError('Micro-app not found');
          return;
        }

        if (appConfig.status !== 'active') {
          setError('Micro-app is currently unavailable');
          return;
        }

        setMicroApp(appConfig);
      } catch (err) {
        setError('Failed to load micro-app');
        console.error('Error loading micro-app:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMicroApp();
  }, [type, appId]);

  const handleIframeLoad = () => {
    setIframeLoaded(true);
  };

  const handleIframeError = () => {
    setError('Failed to load micro-app content');
  };

  if (loading) {
    return (
      <div className={`${className} flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-lg`}>
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading {type}...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertCircle className="h-5 w-5" />
            Error Loading {type}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button 
            onClick={() => window.location.reload()} 
            variant="outline"
          >
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!microApp) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>No {type} found</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">
            The requested {type} could not be found.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      {/* Micro-app header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {type.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {microApp.name}
              </h2>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {type}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {microApp.status}
                </Badge>
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(microApp.subdomain_url, '_blank')}
            className="flex items-center gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            Open in New Tab
          </Button>
        </div>
      </div>

      {/* Micro-app content */}
      <div className="relative bg-gray-50 dark:bg-gray-900 flex-1">
        {!iframeLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="text-center">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Loading {microApp.name}...</p>
            </div>
          </div>
        )}
        
        <iframe
          src={microApp.subdomain_url}
          className="w-full h-full border-0 bg-white"
          title={microApp.name}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          onLoad={handleIframeLoad}
          onError={handleIframeError}
          style={{ minHeight: '600px' }}
        />
      </div>
    </div>
  );
};

// Enhanced Micro-App Grid component for displaying multiple micro-apps
interface MicroAppGridProps {
  type: 'tutor' | 'simulator' | 'media' | 'content';
  subject?: string;
  className?: string;
}

export const MicroAppGrid: React.FC<MicroAppGridProps> = ({ 
  type, 
  subject, 
  className = "" 
}) => {
  const [microApps, setMicroApps] = useState<MicroAppConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMicroApps = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let apps: MicroAppConfig[] = [];
        
        if (subject) {
          apps = await MicroAppRegistry.getMicroAppsBySubject(subject);
          // Filter by type
          apps = apps.filter(app => app.type === type);
        } else {
          switch (type) {
            case 'tutor':
              const tutors = await MicroAppRegistry.getTutors();
              apps = tutors.map(tutor => ({
                id: tutor.id,
                name: tutor.name,
                subdomain_url: tutor.subdomain_url,
                type: 'tutor' as const,
                status: tutor.status,
                metadata: tutor
              }));
              break;
            case 'simulator':
              const simulators = await MicroAppRegistry.getSimulators();
              apps = simulators.map(simulator => ({
                id: simulator.id,
                name: simulator.name,
                subdomain_url: simulator.subdomain_url,
                type: 'simulator' as const,
                status: simulator.status,
                metadata: simulator
              }));
              break;
            // Add cases for media and content when needed
          }
        }
        
        setMicroApps(apps);
      } catch (err) {
        setError('Failed to load micro-apps');
        console.error('Error loading micro-apps:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMicroApps();
  }, [type, subject]);

  if (loading) {
    return (
      <div className={`${className} flex items-center justify-center p-8`}>
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading {type}s...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${className} p-8`}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="h-5 w-5" />
              Error Loading {type}s
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (microApps.length === 0) {
    return (
      <div className={`${className} p-8`}>
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-600 dark:text-gray-400">
              No {type}s found{subject ? ` for ${subject}` : ''}.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`${className} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6`}>
      {microApps.map((app) => (
        <Card key={app.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{app.name}</CardTitle>
              <Badge variant={app.status === 'active' ? 'default' : 'secondary'}>
                {app.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {app.metadata.description || app.metadata.subject || 'No description available'}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => window.open(app.subdomain_url, '_blank')}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  Launch
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
