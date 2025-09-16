import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Input } from '../ui/Input';
import Button from '../ui/Button';
import { Palette, Type, Lightbulb, Download, RefreshCw } from 'lucide-react';

const BrandingKit = ({ project, onUpdateProject }) => {
  const [brandingData, setBranding] = useState({
    logoStyle: 'modern',
    primaryColor: '#3b82f6',
    secondaryColor: '#10b981',
    fontPair: 'Inter + Merriweather',
    tagline: '',
    generatedTaglines: []
  });
  
  const logoStyles = [
    { id: 'modern', name: 'Modern', preview: '○' },
    { id: 'classic', name: 'Classic', preview: '◊' },
    { id: 'playful', name: 'Playful', preview: '★' },
    { id: 'minimal', name: 'Minimal', preview: '□' }
  ];
  
  const colorPalettes = [
    { name: 'Ocean Blue', primary: '#3b82f6', secondary: '#10b981' },
    { name: 'Forest Green', primary: '#059669', secondary: '#f59e0b' },
    { name: 'Sunset Orange', primary: '#ea580c', secondary: '#dc2626' },
    { name: 'Royal Purple', primary: '#7c3aed', secondary: '#e11d48' }
  ];
  
  const fontPairs = [
    'Inter + Merriweather',
    'Roboto + Playfair Display',
    'Open Sans + Lora',
    'Poppins + Source Serif Pro'
  ];
  
  const generateTaglines = () => {
    const templates = [
      `Revolutionizing ${project.industry}`,
      `Your ${project.industry} Solution`,
      `Innovation in ${project.industry}`,
      `Transforming ${project.industry} Experience`,
      `Next-Gen ${project.industry} Platform`
    ];
    
    setBranding(prev => ({
      ...prev,
      generatedTaglines: templates
    }));
  };
  
  const selectTagline = (tagline) => {
    setBranding(prev => ({
      ...prev,
      tagline
    }));
  };
  
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-display mb-2">Brand Identity Generator</h2>
        <p className="text-body text-text-secondary">
          Create a professional brand identity that represents your business perfectly.
        </p>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Logo Style Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5" />
              <span>Logo Style</span>
            </CardTitle>
            <CardDescription>
              Choose a style that reflects your brand personality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {logoStyles.map(style => (
                <button
                  key={style.id}
                  onClick={() => setBranding(prev => ({
                    ...prev,
                    logoStyle: style.id
                  }))}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    brandingData.logoStyle === style.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{style.preview}</div>
                  <div className="text-sm font-medium">{style.name}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Color Palette */}
        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
            <CardDescription>
              Select colors that represent your brand
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {colorPalettes.map((palette, index) => (
                <button
                  key={index}
                  onClick={() => setBranding(prev => ({
                    ...prev,
                    primaryColor: palette.primary,
                    secondaryColor: palette.secondary
                  }))}
                  className={`w-full p-3 rounded-lg border-2 transition-colors ${
                    brandingData.primaryColor === palette.primary
                      ? 'border-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      <div
                        className="w-6 h-6 rounded"
                        style={{ backgroundColor: palette.primary }}
                      />
                      <div
                        className="w-6 h-6 rounded"
                        style={{ backgroundColor: palette.secondary }}
                      />
                    </div>
                    <span className="text-sm font-medium">{palette.name}</span>
                  </div>
                </button>
              ))}
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Custom Primary Color
                </label>
                <div className="flex space-x-2">
                  <input
                    type="color"
                    value={brandingData.primaryColor}
                    onChange={(e) => setBranding(prev => ({
                      ...prev,
                      primaryColor: e.target.value
                    }))}
                    className="w-12 h-10 rounded border"
                  />
                  <Input
                    value={brandingData.primaryColor}
                    onChange={(e) => setBranding(prev => ({
                      ...prev,
                      primaryColor: e.target.value
                    }))}
                    placeholder="#3b82f6"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Typography */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Type className="h-5 w-5" />
              <span>Typography</span>
            </CardTitle>
            <CardDescription>
              Choose fonts that complement your brand
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {fontPairs.map((pair, index) => (
                <button
                  key={index}
                  onClick={() => setBranding(prev => ({
                    ...prev,
                    fontPair: pair
                  }))}
                  className={`w-full p-3 text-left rounded-lg border-2 transition-colors ${
                    brandingData.fontPair === pair
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium">{pair}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Tagline Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5" />
              <span>Tagline Generator</span>
            </CardTitle>
            <CardDescription>
              Create compelling taglines for your brand
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={generateTaglines}
              variant="outline"
              className="w-full flex items-center space-x-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Generate Taglines</span>
            </Button>
            
            {brandingData.generatedTaglines.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Generated Options:
                </label>
                {brandingData.generatedTaglines.map((tagline, index) => (
                  <button
                    key={index}
                    onClick={() => selectTagline(tagline)}
                    className={`w-full p-2 text-left text-sm rounded border transition-colors ${
                      brandingData.tagline === tagline
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {tagline}
                  </button>
                ))}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Custom Tagline:
              </label>
              <Input
                placeholder="Enter your own tagline"
                value={brandingData.tagline}
                onChange={(e) => setBranding(prev => ({
                  ...prev,
                  tagline: e.target.value
                }))}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Brand Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Brand Preview</CardTitle>
          <CardDescription>
            See how your brand identity comes together
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="p-8 rounded-lg text-center"
            style={{ backgroundColor: brandingData.primaryColor + '10' }}
          >
            <div
              className="w-16 h-16 rounded-lg mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white"
              style={{ backgroundColor: brandingData.primaryColor }}
            >
              {project.projectName.charAt(0)}
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: brandingData.primaryColor }}>
              {project.projectName}
            </h3>
            {brandingData.tagline && (
              <p className="text-text-secondary">{brandingData.tagline}</p>
            )}
            <div className="flex justify-center space-x-2 mt-4">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: brandingData.primaryColor }}
              />
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: brandingData.secondaryColor }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-between">
        <Button
          variant="outline"
          className="flex items-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Export Brand Kit</span>
        </Button>
        
        <Button
          onClick={() => onUpdateProject({
            ...project,
            branding: brandingData,
            updatedAt: new Date().toISOString()
          })}
        >
          Save Brand Identity
        </Button>
      </div>
    </div>
  );
};

export default BrandingKit;