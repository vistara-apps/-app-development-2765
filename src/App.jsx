import React, { useState, useEffect } from 'react';
import AppShell from './components/layout/AppShell';
import OnboardingCarousel from './components/features/OnboardingCarousel';
import ProjectSetup from './components/features/ProjectSetup';
import BusinessSetup from './components/features/BusinessSetup';
import BrandingKit from './components/features/BrandingKit';
import MarketValidation from './components/features/MarketValidation';
import DigitalPresence from './components/features/DigitalPresence';
import SubscriptionManagement from './components/features/SubscriptionManagement';
import ProgressTracker from './components/ui/ProgressTracker';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/Card';
import Button from './components/ui/Button';
import { Briefcase, Palette, Users, Globe, Settings, Plus, TrendingUp } from 'lucide-react';

function App() {
  const [currentUser, setCurrentUser] = useState({
    userId: 'user_1',
    email: 'entrepreneur@example.com',
    subscriptionTier: 'basic',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  
  const [currentProject, setCurrentProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [currentView, setCurrentView] = useState('onboarding');
  const [showProfile, setShowProfile] = useState(false);
  
  // Load demo data
  useEffect(() => {
    const demoProject = {
      projectId: 'proj_demo',
      userId: currentUser.userId,
      projectName: 'Demo Startup',
      description: 'A revolutionary tech platform',
      industry: 'Technology',
      status: 'setup',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setProjects([demoProject]);
    setCurrentProject(demoProject);
  }, []);
  
  const features = [
    {
      id: 'business-setup',
      name: 'Business Setup',
      description: 'Legal formation and documentation',
      icon: Briefcase,
      completed: currentProject?.businessSetup?.businessName ? true : false
    },
    {
      id: 'branding',
      name: 'Brand Identity',
      description: 'Logo, colors, and brand guidelines',
      icon: Palette,
      completed: currentProject?.branding?.logoStyle ? true : false
    },
    {
      id: 'market-validation',
      name: 'Market Research',
      description: 'Customer validation and competitor analysis',
      icon: Users,
      completed: currentProject?.marketResearch?.targetCustomer ? true : false
    },
    {
      id: 'digital-presence',
      name: 'Digital Presence',
      description: 'Landing pages and social media',
      icon: Globe,
      completed: currentProject?.digitalPresence?.landingPage?.headline ? true : false
    }
  ];
  
  const handleOnboardingComplete = () => {
    if (currentProject) {
      setCurrentView('dashboard');
    } else {
      setCurrentView('project-setup');
    }
  };
  
  const handleProjectCreate = (projectData) => {
    const newProject = {
      ...projectData,
      userId: currentUser.userId
    };
    setProjects([...projects, newProject]);
    setCurrentProject(newProject);
    setCurrentView('dashboard');
  };
  
  const handleProjectUpdate = (updatedProject) => {
    setProjects(projects.map(p => 
      p.projectId === updatedProject.projectId ? updatedProject : p
    ));
    setCurrentProject(updatedProject);
  };
  
  const handleSubscriptionChange = (newTier) => {
    setCurrentUser({
      ...currentUser,
      subscriptionTier: newTier,
      updatedAt: new Date().toISOString()
    });
    setShowProfile(false);
  };
  
  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingCarousel onComplete={handleOnboardingComplete} />;
      
      case 'project-setup':
        return <ProjectSetup onProjectCreate={handleProjectCreate} />;
      
      case 'business-setup':
        return (
          <BusinessSetup
            project={currentProject}
            onUpdateProject={handleProjectUpdate}
          />
        );
      
      case 'branding':
        return (
          <BrandingKit
            project={currentProject}
            onUpdateProject={handleProjectUpdate}
          />
        );
      
      case 'market-validation':
        return (
          <MarketValidation
            project={currentProject}
            onUpdateProject={handleProjectUpdate}
          />
        );
      
      case 'digital-presence':
        return (
          <DigitalPresence
            project={currentProject}
            onUpdateProject={handleProjectUpdate}
          />
        );
      
      case 'subscription':
        return (
          <SubscriptionManagement
            currentUser={currentUser}
            onSubscriptionChange={handleSubscriptionChange}
          />
        );
      
      default:
        return (
          <div className="space-y-6">
            {/* Project Overview */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-display">Welcome back!</h1>
                <p className="text-body text-text-secondary">
                  Continue building {currentProject?.projectName || 'your project'}
                </p>
              </div>
              <Button
                onClick={() => setCurrentView('project-setup')}
                className="mt-4 sm:mt-0 flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>New Project</span>
              </Button>
            </div>
            
            {/* Progress Overview */}
            {currentProject && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Project Progress</span>
                  </CardTitle>
                  <CardDescription>
                    Track your progress across all launch activities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ProgressTracker
                    steps={features.map(f => f.name)}
                    currentStep={features.findIndex(f => !f.completed)}
                    className="mb-6"
                  />
                  <div className="text-sm text-text-secondary">
                    {features.filter(f => f.completed).length} of {features.length} modules completed
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Feature Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map(feature => {
                const IconComponent = feature.icon;
                return (
                  <Card
                    key={feature.id}
                    variant="hoverable"
                    className={`cursor-pointer transition-all ${
                      feature.completed ? 'bg-accent/5 border-accent' : ''
                    }`}
                    onClick={() => setCurrentView(feature.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          feature.completed ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-heading mb-1">{feature.name}</h3>
                          <p className="text-caption text-text-secondary">
                            {feature.description}
                          </p>
                          {feature.completed && (
                            <div className="mt-2">
                              <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">
                                Completed
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks to help you move forward
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentView('subscription')}
                    className="justify-start"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Subscription
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentView('branding')}
                    className="justify-start"
                  >
                    <Palette className="h-4 w-4 mr-2" />
                    Download Brand Kit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentView('digital-presence')}
                    className="justify-start"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Launch Website
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };
  
  return (
    <AppShell
      currentUser={currentUser}
      onProfileClick={() => setShowProfile(!showProfile)}
    >
      {showProfile && (
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">{currentUser.email}</h3>
                <p className="text-sm text-text-secondary">
                  {currentUser.subscriptionTier} Plan
                </p>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentView('subscription')}
                >
                  Manage Plan
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowProfile(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {currentView !== 'onboarding' && currentView !== 'project-setup' && currentView !== 'dashboard' && (
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => setCurrentView('dashboard')}
            className="mb-4"
          >
            ← Back to Dashboard
          </Button>
        </div>
      )}
      
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;