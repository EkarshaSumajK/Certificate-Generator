"use client";

import React, { useState } from 'react';
import { ArrowLeft, ImageIcon, CheckCircle2, AlertTriangle, ArrowRight, Maximize2, Palette, Layers } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TemplateUpload } from '@/components/template-upload';
import { TemplatePreview } from '@/components/template-preview';
import { useRouter } from 'next/navigation';
import { useCurrentTemplate, useTemplateError } from '@/stores/template-store';
import { useCSVData } from '@/stores/csv-store';
import { WorkflowProgress } from '@/components/workflow-progress';

export default function UploadTemplatePage() {
  const template = useCurrentTemplate();
  const error = useTemplateError();
  const csvData = useCSVData();
  const [uploadComplete, setUploadComplete] = useState(false);
  const router = useRouter();

  const completedSteps: ('csv' | 'template' | 'editor')[] = [];
  if (csvData) completedSteps.push('csv');
  if (template) completedSteps.push('template');

  const handleContinue = () => router.push('/dashboard/editor');

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col">

      {/* Page header */}
      <div className="border-b border-border bg-background/95 backdrop-blur-sm px-6 py-4 shrink-0">
        <div className="mx-auto max-w-6xl">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="h-7 px-2 text-[12px] text-muted-foreground hover:text-foreground -ml-2 mb-3">
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-foreground leading-tight">Upload Template</h1>
              <p className="text-[12px] text-muted-foreground">Step 2 of 3</p>
            </div>
          </div>
          <WorkflowProgress currentStep="template" completedSteps={completedSteps} />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 mx-auto w-full max-w-6xl px-6 py-7">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* Left: primary content */}
          <div className="lg:col-span-2 space-y-5 animate-fade-up">

            {/* Section label */}
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
              <p className="text-[13px] font-semibold text-foreground">Upload your template image</p>
            </div>

            <TemplateUpload
              onUploadComplete={(ok) => setUploadComplete(ok)}
              validationOptions={{
                maxSizeBytes: 5 * 1024 * 1024,
                allowedTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'],
              }}
              maxFileSize={5 * 1024 * 1024}
            />

            {/* Success */}
            {uploadComplete && template && (
              <div className="flex items-center gap-3 p-4 rounded-lg border border-primary/25 bg-primary/5 animate-scale-in">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-foreground">Template uploaded</p>
                  <p className="text-[12px] text-muted-foreground">
                    &ldquo;{template.name}&rdquo;
                    {template.dimensions && ` · ${template.dimensions.width} × ${template.dimensions.height}px`}
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-3 p-4 rounded-lg border border-destructive/30 bg-destructive/5 animate-scale-in">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-foreground">Upload failed</p>
                  <p className="text-[12px] text-muted-foreground">{error}</p>
                </div>
              </div>
            )}

            {/* Preview */}
            {template && (
              <div className="space-y-3 pt-2 animate-fade-up">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                  <p className="text-[13px] font-semibold text-foreground">Preview your template</p>
                </div>
                <TemplatePreview className="min-h-[280px]" showActions={true} />
              </div>
            )}

            {/* Visual placeholder — empty state */}
            {!template && (
              <div className="rounded-xl border-2 border-dashed border-border bg-muted/20 p-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-4 opacity-40">
                  {/* Mini certificate placeholder */}
                  <div className="w-32 h-20 rounded-lg border border-border bg-card flex flex-col items-center justify-center gap-1.5">
                    <div className="w-12 h-1.5 bg-border rounded-full" />
                    <div className="w-20 h-1 bg-border/60 rounded-full" />
                    <div className="w-16 h-1 bg-border/60 rounded-full" />
                    <div className="w-8 h-1 bg-border/40 rounded-full" />
                  </div>
                  <div className="w-24 h-16 rounded-lg border border-border bg-card flex flex-col items-center justify-center gap-1.5 opacity-60">
                    <div className="w-10 h-1.5 bg-border rounded-full" />
                    <div className="w-16 h-1 bg-border/60 rounded-full" />
                    <div className="w-12 h-1 bg-border/40 rounded-full" />
                  </div>
                </div>
                <p className="text-[12px] text-muted-foreground">Your template will appear here after upload</p>
              </div>
            )}

            {/* Continue CTA */}
            {template && (
              <div className="rounded-xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
                <div>
                  <p className="text-[14px] font-semibold text-foreground">Template ready</p>
                  <p className="text-[12px] text-muted-foreground">Open the editor to map fields and generate.</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" size="sm" className="text-[12px]" onClick={() => window.location.reload()}>
                    Replace
                  </Button>
                  <Button size="sm" className="text-[12px] gap-1.5 shadow-sm font-semibold" onClick={handleContinue}>
                    Next: Open Editor
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right: guide sidebar */}
          <div className="space-y-4 animate-fade-up-delay-1">

            {/* Template info — populated after upload */}
            {template?.dimensions && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 animate-scale-in">
                <p className="text-[12px] font-bold uppercase tracking-wider text-primary mb-3">Template info</p>
                <div className="space-y-2">
                  {[
                    { label: "File name", value: template.name },
                    { label: "Dimensions", value: `${template.dimensions.width} × ${template.dimensions.height}px` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between text-[12px] gap-2">
                      <span className="text-muted-foreground shrink-0">{label}</span>
                      <span className="font-medium text-foreground text-right truncate">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Requirements</p>
              <ul className="space-y-2.5">
                {[
                  { icon: <ImageIcon className="w-3.5 h-3.5" />, text: "PNG, JPG, JPEG, or SVG" },
                  { icon: <Maximize2 className="w-3.5 h-3.5" />, text: "Max size: 5 MB" },
                  { icon: <Layers className="w-3.5 h-3.5" />, text: "300 DPI+ for print quality" },
                  { icon: <Palette className="w-3.5 h-3.5" />, text: "Leave space for text fields" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[12px] text-muted-foreground">
                    <span className="text-primary/60 mt-0.5 shrink-0">{item.icon}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Design guidelines */}
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Design guidelines</p>
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-semibold text-primary mb-1.5">Recommended</p>
                  <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                    {["High-contrast background for text", "Uncluttered, spacious layout", "Reserved areas for dynamic data"].map((t) => (
                      <li key={t} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-primary/60 shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-destructive mb-1.5">Avoid</p>
                  <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                    {["Low-res or pixelated images", "Overcrowded design elements", "Poor color contrast"].map((t) => (
                      <li key={t} className="flex items-start gap-1.5">
                        <AlertTriangle className="w-3 h-3 text-destructive/60 shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Progress reminder */}
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Progress</p>
              <WorkflowProgress currentStep="template" completedSteps={completedSteps} className="flex-col gap-3" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
