import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { VideoGenerator } from './components/VideoGenerator';
import { Toaster } from '@/components/ui/toaster';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background">
        <VideoGenerator />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}