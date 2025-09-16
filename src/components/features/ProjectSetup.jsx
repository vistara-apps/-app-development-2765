import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Input } from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const ProjectSetup = ({ onProjectCreate }) => {
  const [projectData, setProjectData] = useState({
    projectName: '',
    description: '',
    industry: '',
  });
  
  const industries = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Retail',
    'Food & Beverage',
    'Consulting',
    'Real Estate',
    'Manufacturing',
    'Other',
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (projectData.projectName && projectData.industry) {
      onProjectCreate({
        ...projectData,
        projectId: `proj_${Date.now()}`,
        status: 'setup',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  };
  
  const handleChange = (field, value) => {
    setProjectData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create Your First Project</CardTitle>
          <CardDescription>
            Let's start by setting up your business project. This will help us personalize your experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Project Name *
              </label>
              <Input
                placeholder="e.g., My Awesome Startup"
                value={projectData.projectName}
                onChange={(e) => handleChange('projectName', e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Industry *
              </label>
              <Select
                value={projectData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                required
              >
                <option value="">Select an industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Description
              </label>
              <Input
                placeholder="Brief description of your business idea"
                value={projectData.description}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>
            
            <Button
              type="submit"
              className="w-full"
              disabled={!projectData.projectName || !projectData.industry}
            >
              Create Project
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectSetup;