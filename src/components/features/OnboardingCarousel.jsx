import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight, Briefcase, Palette, Users, Globe } from 'lucide-react';
import Button from '../ui/Button';
import { Card, CardContent } from '../ui/Card';

const OnboardingCarousel = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      icon: Briefcase,
      title: 'Business Setup Made Simple',
      description: 'Get help with business registration, EIN setup, and essential legal documents. We guide you through every step.',
      color: 'bg-blue-500',
    },
    {
      icon: Palette,
      title: 'Create Your Brand Identity',
      description: 'Design professional logos, choose color palettes, and craft compelling taglines that make your business stand out.',
      color: 'bg-purple-500',
    },
    {
      icon: Users,
      title: 'Validate Your Market',
      description: 'Use our research tools to understand your customers, validate your ideas, and analyze your competition.',
      color: 'bg-green-500',
    },
    {
      icon: Globe,
      title: 'Build Your Digital Presence',
      description: 'Create landing pages, optimize social profiles, and establish your online footprint from day one.',
      color: 'bg-orange-500',
    },
  ];
  
  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };
  
  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative h-96 flex items-center justify-center">
            <div className="text-center px-8 py-12">
              <div className={clsx(
                'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6',
                slides[currentSlide].color
              )}>
                {React.createElement(slides[currentSlide].icon, {
                  className: 'h-8 w-8 text-white'
                })}
              </div>
              
              <h2 className="text-display mb-4 text-text-primary">
                {slides[currentSlide].title}
              </h2>
              
              <p className="text-body text-text-secondary mb-8 max-w-md mx-auto">
                {slides[currentSlide].description}
              </p>
              
              {/* Progress Dots */}
              <div className="flex justify-center space-x-2 mb-8">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={clsx(
                      'w-3 h-3 rounded-full transition-colors',
                      index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                    )}
                  />
                ))}
              </div>
              
              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className="flex items-center space-x-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>
                
                <Button
                  onClick={nextSlide}
                  className="flex items-center space-x-2"
                >
                  <span>{currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingCarousel;