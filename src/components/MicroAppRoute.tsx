import React from 'react';
import { useParams } from 'react-router-dom';
import { MicroAppLoader } from './MicroAppLoader';

interface MicroAppRouteProps {
  type: 'tutor' | 'simulator' | 'media' | 'content';
}

export const MicroAppRoute: React.FC<MicroAppRouteProps> = ({ type }) => {
  const { id } = useParams<{ id: string }>();
  
  if (!id) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Invalid Micro-App ID</h1>
          <p className="text-gray-600 dark:text-gray-400">
            No {type} ID provided in the URL.
          </p>
        </div>
      </div>
    );
  }

  return <MicroAppLoader type={type} appId={id} />;
};
