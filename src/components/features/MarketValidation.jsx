import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Input, Textarea } from '../ui/Input';
import Button from '../ui/Button';
import { Users, MessageSquare, TrendingUp, FileText } from 'lucide-react';

const MarketValidation = ({ project, onUpdateProject }) => {
  const [validationData, setValidation] = useState({
    targetCustomer: '',
    keyQuestions: [],
    interviewFindings: '',
    surveyResults: '',
    competitorAnalysis: []
  });
  
  const [newQuestion, setNewQuestion] = useState('');
  const [newCompetitor, setNewCompetitor] = useState({ name: '', strengths: '', weaknesses: '' });
  
  const suggestionTemplates = {
    customerInterview: [
      "What's your biggest challenge with [problem area]?",
      "How do you currently solve this problem?",
      "What would an ideal solution look like?",
      "How much would you pay for this solution?",
      "Who else is involved in this decision?"
    ],
    survey: [
      "Rate the importance of [feature] (1-10)",
      "How often do you encounter [problem]?",
      "What's your budget for [solution category]?",
      "Which competitor do you currently use?",
      "What would make you switch to a new solution?"
    ]
  };
  
  const addQuestion = () => {
    if (newQuestion.trim()) {
      setValidation(prev => ({
        ...prev,
        keyQuestions: [...prev.keyQuestions, newQuestion.trim()]
      }));
      setNewQuestion('');
    }
  };
  
  const removeQuestion = (index) => {
    setValidation(prev => ({
      ...prev,
      keyQuestions: prev.keyQuestions.filter((_, i) => i !== index)
    }));
  };
  
  const addCompetitor = () => {
    if (newCompetitor.name.trim()) {
      setValidation(prev => ({
        ...prev,
        competitorAnalysis: [...prev.competitorAnalysis, newCompetitor]
      }));
      setNewCompetitor({ name: '', strengths: '', weaknesses: '' });
    }
  };
  
  const removeCompetitor = (index) => {
    setValidation(prev => ({
      ...prev,
      competitorAnalysis: prev.competitorAnalysis.filter((_, i) => i !== index)
    }));
  };
  
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-display mb-2">Market Validation Toolkit</h2>
        <p className="text-body text-text-secondary">
          Validate your business idea with structured research and customer feedback.
        </p>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Target Customer Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Target Customer Profile</span>
            </CardTitle>
            <CardDescription>
              Define who your ideal customers are
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Describe your target customer: demographics, pain points, behaviors, needs..."
              value={validationData.targetCustomer}
              onChange={(e) => setValidation(prev => ({
                ...prev,
                targetCustomer: e.target.value
              }))}
              rows={6}
            />
          </CardContent>
        </Card>
        
        {/* Interview Question Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Interview Questions</span>
            </CardTitle>
            <CardDescription>
              Create questions for customer interviews
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Add a new question..."
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addQuestion()}
              />
              <Button onClick={addQuestion} size="sm">Add</Button>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Suggested Questions:
              </label>
              {suggestionTemplates.customerInterview.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setNewQuestion(question)}
                  className="w-full p-2 text-left text-sm rounded border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
            
            {validationData.keyQuestions.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Your Questions:
                </label>
                {validationData.keyQuestions.map((question, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                    <span className="flex-1 text-sm">{question}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeQuestion(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Interview Findings */}
        <Card>
          <CardHeader>
            <CardTitle>Interview Findings</CardTitle>
            <CardDescription>
              Summarize key insights from customer interviews
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="What did you learn from customer interviews? Key pain points, desires, objections..."
              value={validationData.interviewFindings}
              onChange={(e) => setValidation(prev => ({
                ...prev,
                interviewFindings: e.target.value
              }))}
              rows={6}
            />
          </CardContent>
        </Card>
        
        {/* Survey Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Survey Results</span>
            </CardTitle>
            <CardDescription>
              Record insights from surveys and quantitative research
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Survey findings, statistics, validation metrics..."
              value={validationData.surveyResults}
              onChange={(e) => setValidation(prev => ({
                ...prev,
                surveyResults: e.target.value
              }))}
              rows={6}
            />
          </CardContent>
        </Card>
      </div>
      
      {/* Competitor Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Competitor Analysis</span>
          </CardTitle>
          <CardDescription>
            Analyze your competition to understand the market landscape
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              placeholder="Competitor name"
              value={newCompetitor.name}
              onChange={(e) => setNewCompetitor(prev => ({
                ...prev,
                name: e.target.value
              }))}
            />
            <Input
              placeholder="Their strengths"
              value={newCompetitor.strengths}
              onChange={(e) => setNewCompetitor(prev => ({
                ...prev,
                strengths: e.target.value
              }))}
            />
            <div className="flex space-x-2">
              <Input
                placeholder="Their weaknesses"
                value={newCompetitor.weaknesses}
                onChange={(e) => setNewCompetitor(prev => ({
                  ...prev,
                  weaknesses: e.target.value
                }))}
              />
              <Button onClick={addCompetitor} size="sm">Add</Button>
            </div>
          </div>
          
          {validationData.competitorAnalysis.length > 0 && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-text-primary">
                Competitor Analysis:
              </label>
              {validationData.competitorAnalysis.map((competitor, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{competitor.name}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCompetitor(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-green-600">Strengths: </span>
                      {competitor.strengths}
                    </div>
                    <div>
                      <span className="font-medium text-red-600">Weaknesses: </span>
                      {competitor.weaknesses}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex justify-end">
        <Button
          onClick={() => onUpdateProject({
            ...project,
            marketResearch: validationData,
            updatedAt: new Date().toISOString()
          })}
        >
          Save Research
        </Button>
      </div>
    </div>
  );
};

export default MarketValidation;