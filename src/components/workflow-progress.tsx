"use client";

import React from 'react';
import { Check, FileSpreadsheet, ImageIcon, Wand2 } from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface WorkflowProgressProps {
  currentStep: 'csv' | 'template' | 'editor';
  completedSteps: ('csv' | 'template' | 'editor')[];
  className?: string;
}

export function WorkflowProgress({
  currentStep,
  completedSteps,
  className = "",
}: WorkflowProgressProps) {
  const steps: WorkflowStep[] = [
    {
      id: 'csv',
      title: 'Upload CSV',
      description: 'Recipient data',
      icon: <FileSpreadsheet className="w-3.5 h-3.5" />,
    },
    {
      id: 'template',
      title: 'Upload Template',
      description: 'Certificate background',
      icon: <ImageIcon className="w-3.5 h-3.5" />,
    },
    {
      id: 'editor',
      title: 'Create',
      description: 'Design & generate',
      icon: <Wand2 className="w-3.5 h-3.5" />,
    },
  ];

  const getStatus = (stepId: string) => {
    if (completedSteps.includes(stepId as 'csv' | 'template' | 'editor')) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  const isConnectorActive = (index: number) => {
    const nextStepId = steps[index + 1]?.id;
    return completedSteps.includes(nextStepId as 'csv' | 'template' | 'editor') ||
      index < steps.findIndex(s => s.id === currentStep);
  };

  return (
    <div className={`flex items-center ${className}`}>
      {steps.map((step, index) => {
        const status = getStatus(step.id);
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Step indicator */}
              <div
                className={`shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  status === 'completed'
                    ? 'bg-primary border-primary text-primary-foreground'
                    : status === 'current'
                      ? 'bg-background border-primary text-primary shadow-sm'
                      : 'bg-muted border-border text-muted-foreground'
                }`}
              >
                {status === 'completed' ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  step.icon
                )}
              </div>

              {/* Step label */}
              <div className="min-w-0 hidden sm:block">
                <p className={`text-[13px] font-semibold leading-tight truncate ${
                  status === 'completed'
                    ? 'text-primary'
                    : status === 'current'
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                }`}>
                  {step.title}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">{step.description}</p>
              </div>
            </div>

            {/* Connector */}
            {!isLast && (
              <div className={`flex-1 h-px mx-3 transition-colors duration-300 ${
                isConnectorActive(index) ? 'bg-primary' : 'bg-border'
              }`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
