import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import Button from '../ui/Button';
import { Check, Crown, Star, Zap } from 'lucide-react';

const SubscriptionManagement = ({ currentUser, onSubscriptionChange }) => {
  const [selectedPlan, setSelectedPlan] = useState(currentUser?.subscriptionTier || 'basic');
  
  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 29,
      icon: Star,
      description: 'Perfect for getting started',
      features: [
        'Business setup checklist',
        'Basic brand identity tools',
        'Market research templates',
        'Simple landing page builder',
        'Email support'
      ],
      limitations: [
        '1 active project',
        'Basic templates only',
        'Limited customization'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 79,
      icon: Zap,
      description: 'Best for growing businesses',
      popular: true,
      features: [
        'Everything in Basic',
        'Advanced branding tools',
        'Customer interview guides',
        'Competitor analysis tools',
        'Custom landing pages',
        'Social media optimization',
        'Priority support'
      ],
      limitations: [
        '5 active projects',
        'Advanced analytics'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 199,
      icon: Crown,
      description: 'For serious entrepreneurs',
      features: [
        'Everything in Pro',
        'AI-powered logo generation',
        'Market validation dashboard',
        'Advanced SEO tools',
        'White-label options',
        'Custom integrations',
        'Dedicated account manager',
        '1:1 consulting sessions'
      ],
      limitations: [
        'Unlimited projects',
        'Custom development'
      ]
    }
  ];
  
  const handleUpgrade = (planId) => {
    // In a real app, this would integrate with a payment processor
    onSubscriptionChange(planId);
    setSelectedPlan(planId);
  };
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-display mb-2">Choose Your Plan</h2>
        <p className="text-body text-text-secondary">
          Select the plan that best fits your entrepreneurial journey
        </p>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map(plan => {
          const IconComponent = plan.icon;
          const isCurrentPlan = currentUser?.subscriptionTier === plan.id;
          const isSelected = selectedPlan === plan.id;
          
          return (
            <Card
              key={plan.id}
              className={`relative ${
                plan.popular ? 'ring-2 ring-primary' : ''
              } ${
                isCurrentPlan ? 'bg-primary/5 border-primary' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-full ${
                    plan.popular ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                </div>
                
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                
                <div className="mt-4">
                  <span className="text-4xl font-bold text-text-primary">
                    ${plan.price}
                  </span>
                  <span className="text-text-secondary">/month</span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-text-primary">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t">
                  {isCurrentPlan ? (
                    <Button variant="outline" className="w-full" disabled>
                      Current Plan
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleUpgrade(plan.id)}
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                    >
                      {currentUser?.subscriptionTier === 'basic' && plan.id !== 'basic' 
                        ? 'Upgrade' : 'Select Plan'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Feature Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Comparison</CardTitle>
          <CardDescription>
            Compare what's included in each plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 pr-4">Features</th>
                  {plans.map(plan => (
                    <th key={plan.id} className="text-center py-3 px-4">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ['Active Projects', '1', '5', 'Unlimited'],
                  ['Brand Templates', 'Basic', 'Advanced', 'Premium + Custom'],
                  ['Market Research Tools', 'Templates', 'Guided Process', 'AI-Powered'],
                  ['Landing Page Builder', 'Basic', 'Advanced', 'Custom'],
                  ['Support', 'Email', 'Priority', 'Dedicated Manager'],
                  ['Analytics', 'Basic', 'Advanced', 'Custom Dashboard']
                ].map(([feature, basic, pro, premium], index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 pr-4 font-medium">{feature}</td>
                    <td className="text-center py-3 px-4">{basic}</td>
                    <td className="text-center py-3 px-4">{pro}</td>
                    <td className="text-center py-3 px-4">{premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionManagement;