import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Input, Textarea } from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { Globe, Eye, Share2, Smartphone, Monitor } from 'lucide-react';

const DigitalPresence = ({ project, onUpdateProject }) => {
  const [digitalData, setDigital] = useState({
    landingPage: {
      headline: '',
      subheadline: '',
      ctaText: 'Get Started',
      template: 'modern'
    },
    socialProfiles: {
      twitter: '',
      linkedin: '',
      facebook: '',
      instagram: ''
    },
    seoKeywords: [],
    analytics: {
      googleAnalytics: false,
      facebookPixel: false,
      hotjar: false
    }
  });
  
  const [newKeyword, setNewKeyword] = useState('');
  const [previewMode, setPreviewMode] = useState('desktop');
  
  const landingPageTemplates = [
    { id: 'modern', name: 'Modern SaaS', description: 'Clean, minimal design for tech companies' },
    { id: 'creative', name: 'Creative Agency', description: 'Bold, visual design for creative businesses' },
    { id: 'professional', name: 'Professional Services', description: 'Trust-focused design for consultants' },
    { id: 'ecommerce', name: 'E-commerce', description: 'Product-focused design for online stores' }
  ];
  
  const addKeyword = () => {
    if (newKeyword.trim() && !digitalData.seoKeywords.includes(newKeyword.trim())) {
      setDigital(prev => ({
        ...prev,
        seoKeywords: [...prev.seoKeywords, newKeyword.trim()]
      }));
      setNewKeyword('');
    }
  };
  
  const removeKeyword = (keyword) => {
    setDigital(prev => ({
      ...prev,
      seoKeywords: prev.seoKeywords.filter(k => k !== keyword)
    }));
  };
  
  const generateContent = () => {
    const headlines = [
      `Transform Your ${project.industry} Experience`,
      `The Future of ${project.industry} is Here`,
      `Revolutionize Your ${project.industry} Workflow`,
      `Unlock ${project.industry} Success`,
      `Your ${project.industry} Solution Starts Here`
    ];
    
    const subheadlines = [
      `Join thousands of professionals who trust ${project.projectName} for their ${project.industry.toLowerCase()} needs.`,
      `Streamline your operations and boost productivity with our innovative platform.`,
      `Experience the difference with our cutting-edge ${project.industry.toLowerCase()} solution.`
    ];
    
    setDigital(prev => ({
      ...prev,
      landingPage: {
        ...prev.landingPage,
        headline: headlines[Math.floor(Math.random() * headlines.length)],
        subheadline: subheadlines[Math.floor(Math.random() * subheadlines.length)]
      }
    }));
  };
  
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-display mb-2">Digital Presence Foundation</h2>
        <p className="text-body text-text-secondary">
          Establish your online presence with a professional landing page and optimized social profiles.
        </p>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Landing Page Builder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>Landing Page Builder</span>
            </CardTitle>
            <CardDescription>
              Create a professional landing page for your business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">
                    Template Style
                  </label>
                  <Select
                    value={digitalData.landingPage.template}
                    onChange={(e) => setDigital(prev => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, template: e.target.value }
                    }))}
                  >
                    {landingPageTemplates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </Select>
                  <p className="text-xs text-text-secondary">
                    {landingPageTemplates.find(t => t.id === digitalData.landingPage.template)?.description}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">
                    Main Headline
                  </label>
                  <Input
                    placeholder="Your compelling headline"
                    value={digitalData.landingPage.headline}
                    onChange={(e) => setDigital(prev => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, headline: e.target.value }
                    }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">
                    Subheadline
                  </label>
                  <Textarea
                    placeholder="Supporting text that explains your value proposition"
                    value={digitalData.landingPage.subheadline}
                    onChange={(e) => setDigital(prev => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, subheadline: e.target.value }
                    }))}
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">
                    Call-to-Action Button
                  </label>
                  <Input
                    placeholder="Get Started"
                    value={digitalData.landingPage.ctaText}
                    onChange={(e) => setDigital(prev => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, ctaText: e.target.value }
                    }))}
                  />
                </div>
                
                <Button
                  onClick={generateContent}
                  variant="outline"
                  className="w-full"
                >
                  Generate Content Suggestions
                </Button>
              </div>
              
              {/* Preview */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">
                    Preview
                  </label>
                  <div className="flex space-x-2">
                    <Button
                      variant={previewMode === 'desktop' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setPreviewMode('desktop')}
                    >
                      <Monitor className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={previewMode === 'mobile' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setPreviewMode('mobile')}
                    >
                      <Smartphone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className={clsx(
                  'border rounded-lg overflow-hidden bg-white',
                  previewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
                )}>
                  <div className="p-6 text-center space-y-4">
                    <h1 className={clsx(
                      'font-bold text-gray-900',
                      previewMode === 'mobile' ? 'text-xl' : 'text-2xl'
                    )}>
                      {digitalData.landingPage.headline || 'Your Headline Here'}
                    </h1>
                    <p className={clsx(
                      'text-gray-600',
                      previewMode === 'mobile' ? 'text-sm' : 'text-base'
                    )}>
                      {digitalData.landingPage.subheadline || 'Your subheadline explaining your value proposition will appear here.'}
                    </p>
                    <Button className="bg-primary text-white">
                      {digitalData.landingPage.ctaText}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Social Media Profiles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Share2 className="h-5 w-5" />
              <span>Social Media Setup</span>
            </CardTitle>
            <CardDescription>
              Optimize your social media profiles
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries({
              twitter: 'Twitter/X Username',
              linkedin: 'LinkedIn Company Page',
              facebook: 'Facebook Page',
              instagram: 'Instagram Handle'
            }).map(([platform, label]) => (
              <div key={platform} className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  {label}
                </label>
                <Input
                  placeholder={`@${project.projectName.toLowerCase().replace(/\s+/g, '')}`}
                  value={digitalData.socialProfiles[platform]}
                  onChange={(e) => setDigital(prev => ({
                    ...prev,
                    socialProfiles: {
                      ...prev.socialProfiles,
                      [platform]: e.target.value
                    }
                  }))}
                />
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium text-text-primary mb-2">
                Profile Optimization Tips:
              </h4>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• Use consistent branding across all platforms</li>
                <li>• Include your tagline in bio/description</li>
                <li>• Add website link and contact information</li>
                <li>• Use high-quality profile and cover images</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* SEO & Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>SEO & Analytics</span>
            </CardTitle>
            <CardDescription>
              Optimize for search engines and track performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                SEO Keywords
              </label>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add keyword"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
                />
                <Button onClick={addKeyword} size="sm">Add</Button>
              </div>
              {digitalData.seoKeywords.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {digitalData.seoKeywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md flex items-center space-x-1"
                    >
                      <span>{keyword}</span>
                      <button
                        onClick={() => removeKeyword(keyword)}
                        className="text-primary hover:text-primary/70"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-3 pt-4 border-t">
              <label className="text-sm font-medium text-text-primary">
                Analytics Tools
              </label>
              {Object.entries({
                googleAnalytics: 'Google Analytics',
                facebookPixel: 'Facebook Pixel',
                hotjar: 'Hotjar (User Behavior)'
              }).map(([tool, label]) => (
                <div key={tool} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={tool}
                    checked={digitalData.analytics[tool]}
                    onChange={(e) => setDigital(prev => ({
                      ...prev,
                      analytics: {
                        ...prev.analytics,
                        [tool]: e.target.checked
                      }
                    }))}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor={tool} className="text-sm text-text-primary">
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex justify-between">
        <Button variant="outline">
          Export Landing Page Code
        </Button>
        <Button
          onClick={() => onUpdateProject({
            ...project,
            digitalPresence: digitalData,
            updatedAt: new Date().toISOString()
          })}
        >
          Save Digital Presence
        </Button>
      </div>
    </div>
  );
};

export default DigitalPresence;