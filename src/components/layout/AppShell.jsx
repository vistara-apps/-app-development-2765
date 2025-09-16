import React from 'react';
import { clsx } from 'clsx';
import { Rocket, User, Settings } from 'lucide-react';
import Button from '../ui/Button';

const AppShell = ({ children, currentUser, onProfileClick }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Rocket className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-heading text-text-primary">LaunchKit Pro</h1>
                <p className="text-xs text-text-secondary">Your All-in-One Launchpad</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {currentUser && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary">
                    {currentUser.subscriptionTier} Plan
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onProfileClick}
                    className="flex items-center space-x-2"
                  >
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{currentUser.email}</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;