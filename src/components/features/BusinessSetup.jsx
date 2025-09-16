import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Input } from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import ProgressTracker from '../ui/ProgressTracker';
import { CheckCircle, Circle, ExternalLink, FileText, Building } from 'lucide-react';

const BusinessSetup = ({ project, onUpdateProject }) => {
  const [businessData, setBusiness] = useState({
    businessName: '',
    businessType: '',
    state: '',
    ein: '',
    documents: {
      operatingAgreement: false,
      bylaws: false,
      taxElection: false,
    }
  });
  
  const setupSteps = [
    'Business Name',
    'Business Type',
    'Registration',
    'EIN Application',
    'Legal Documents'
  ];
  
  const getCurrentStep = () => {
    if (!businessData.businessName) return 0;
    if (!businessData.businessType) return 1;
    if (!businessData.state) return 2;
    if (!businessData.ein) return 3;
    return 4;
  };
  
  const businessTypes = [
    'LLC',
    'Corporation',
    'Partnership',
    'Sole Proprietorship',
    'S-Corporation'
  ];
  
  const states = [
    'Delaware', 'California', 'New York', 'Texas', 'Florida',
    'Nevada', 'Wyoming', 'Illinois', 'Georgia', 'Pennsylvania'
  ];
  
  const handleDocumentToggle = (docType) => {
    setBusiness(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docType]: !prev.documents[docType]
      }
    }));
  };
  
  const resources = [
    {
      title: 'IRS EIN Application',
      description: 'Apply for your Employer Identification Number',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online',
      icon: Building
    },
    {
      title: 'State Business Registration',
      description: 'Register your business with your state',
      url: '#',
      icon: FileText
    }
  ];
  
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-display mb-2">Business Setup Assistant</h2>
        <p className="text-body text-text-secondary">
          Let's get your business legally established with proper documentation.
        </p>
      </div>
      
      <ProgressTracker steps={setupSteps} currentStep={getCurrentStep()} />
      
      <div className="grid gap-6 md:grid-cols-2">
        {/* Setup Form */}
        <Card>
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>
              Fill out your business details to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Business Name *
              </label>
              <Input
                placeholder="Enter your business name"
                value={businessData.businessName}
                onChange={(e) => setBusiness(prev => ({
                  ...prev,
                  businessName: e.target.value
                }))}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Business Type *
              </label>
              <Select
                value={businessData.businessType}
                onChange={(e) => setBusiness(prev => ({
                  ...prev,
                  businessType: e.target.value
                }))}
              >
                <option value="">Select business type</option>
                {businessTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                State of Incorporation *
              </label>
              <Select
                value={businessData.state}
                onChange={(e) => setBusiness(prev => ({
                  ...prev,
                  state: e.target.value
                }))}
              >
                <option value="">Select state</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                EIN (Optional)
              </label>
              <Input
                placeholder="12-3456789"
                value={businessData.ein}
                onChange={(e) => setBusiness(prev => ({
                  ...prev,
                  ein: e.target.value
                }))}
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Legal Documents Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Legal Documents</CardTitle>
            <CardDescription>
              Essential documents for your business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries({
              operatingAgreement: 'Operating Agreement',
              bylaws: 'Corporate Bylaws',
              taxElection: 'Tax Election Forms'
            }).map(([key, label]) => (
              <div key={key} className="flex items-center space-x-3">
                <button
                  onClick={() => handleDocumentToggle(key)}
                  className="flex-shrink-0"
                >
                  {businessData.documents[key] ? (
                    <CheckCircle className="h-5 w-5 text-accent" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                <span className="text-sm text-text-primary">{label}</span>
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium text-text-primary mb-3">
                Helpful Resources
              </h4>
              <div className="space-y-2">
                {resources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <resource.icon className="h-4 w-4 text-text-secondary" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary">
                        {resource.title}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {resource.description}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-text-secondary" />
                  </a>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex justify-end">
        <Button
          onClick={() => onUpdateProject({
            ...project,
            businessSetup: businessData,
            updatedAt: new Date().toISOString()
          })}
          disabled={!businessData.businessName || !businessData.businessType}
        >
          Save Progress
        </Button>
      </div>
    </div>
  );
};

export default BusinessSetup;