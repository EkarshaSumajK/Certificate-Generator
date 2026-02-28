"use client";

import React, { useState } from 'react';
import { ArrowLeft, FileSpreadsheet, CheckCircle2, AlertTriangle, ArrowRight, Table2, Hash } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CSVUpload } from '@/components/csv-upload';
import { CSVPreview } from '@/components/csv-preview';
import { useRouter } from 'next/navigation';
import { useCSVData, useCSVError } from '@/stores/csv-store';
import { useCurrentTemplate } from '@/stores/template-store';
import { WorkflowProgress } from '@/components/workflow-progress';

export default function UploadCSVPage() {
  const csvData = useCSVData();
  const error = useCSVError();
  const template = useCurrentTemplate();
  const [uploadComplete, setUploadComplete] = useState(false);
  const router = useRouter();

  const completedSteps: ('csv' | 'template' | 'editor')[] = [];
  if (csvData) completedSteps.push('csv');
  if (template) completedSteps.push('template');

  const handleContinue = () => router.push('/dashboard/upload-template');

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col">

      {/* Page header bar */}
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
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-foreground leading-tight">Upload CSV Data</h1>
              <p className="text-[12px] text-muted-foreground">Step 1 of 3</p>
            </div>
          </div>
          <WorkflowProgress currentStep="csv" completedSteps={completedSteps} />
        </div>
      </div>

      {/* Main content — 2-col on desktop */}
      <div className="flex-1 mx-auto w-full max-w-6xl px-6 py-7">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* Left: primary content */}
          <div className="lg:col-span-2 space-y-5 animate-fade-up">

            {/* Section label */}
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
              <p className="text-[13px] font-semibold text-foreground">Upload your file</p>
            </div>

            <CSVUpload
              onUploadComplete={(ok) => setUploadComplete(ok)}
              validationOptions={{ minRows: 1, maxRows: 10000, allowEmptyRows: false }}
              maxFileSize={10 * 1024 * 1024}
            />

            {/* Inline status */}
            {uploadComplete && csvData && (
              <div className="flex items-center gap-3 p-4 rounded-lg border border-primary/25 bg-primary/5 animate-scale-in">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-foreground">Upload successful</p>
                  <p className="text-[12px] text-muted-foreground">{csvData.totalRows} rows · {csvData.headers.length} columns detected</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {csvData.headers.slice(0, 3).map((h) => (
                    <span key={h} className="text-[10px] font-medium bg-muted border border-border text-muted-foreground px-2 py-0.5 rounded-full truncate max-w-[80px]">
                      {h}
                    </span>
                  ))}
                  {csvData.headers.length > 3 && (
                    <span className="text-[10px] text-muted-foreground/60">+{csvData.headers.length - 3}</span>
                  )}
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

            {/* Preview section */}
            {csvData && (
              <div className="space-y-3 pt-2 animate-fade-up">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                  <p className="text-[13px] font-semibold text-foreground">Preview your data</p>
                </div>
                <CSVPreview className="min-h-[280px]" showStats={true} maxDisplayColumns={8} />
              </div>
            )}

            {/* Sample format — empty state */}
            {!csvData && (
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Table2 className="w-4 h-4 text-muted-foreground" />
                  <p className="text-[13px] font-semibold text-foreground">Expected CSV format</p>
                </div>

                {/* Visual table preview */}
                <div className="rounded-lg overflow-hidden border border-border text-[11px] mb-3">
                  <div className="grid grid-cols-5 bg-muted/60 font-semibold text-muted-foreground">
                    {["Name", "Email", "Course", "Date", "Grade"].map((h) => (
                      <div key={h} className="px-3 py-2 border-r border-border last:border-r-0">{h}</div>
                    ))}
                  </div>
                  {[
                    ["John Doe", "john@email.com", "Web Dev", "2024-01-15", "A+"],
                    ["Jane Smith", "jane@email.com", "Design", "2024-01-20", "A"],
                    ["Alex Kim", "alex@email.com", "Python", "2024-01-22", "B+"],
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-5 text-muted-foreground border-t border-border">
                      {row.map((cell, j) => (
                        <div key={j} className="px-3 py-2 border-r border-border last:border-r-0 truncate">{cell}</div>
                      ))}
                    </div>
                  ))}
                </div>

                <pre className="font-mono text-[11px] text-muted-foreground/80 bg-muted/40 rounded-md px-4 py-3 overflow-x-auto">
{`Name,Email,Course,Date,Grade\nJohn Doe,john@email.com,Web Development,2024-01-15,A+`}
                </pre>
              </div>
            )}

            {/* Continue CTA */}
            {csvData && (
              <div className="rounded-xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
                <div>
                  <p className="text-[14px] font-semibold text-foreground">Data ready to use</p>
                  <p className="text-[12px] text-muted-foreground">Upload a certificate template next.</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" size="sm" className="text-[12px]" onClick={() => window.location.reload()}>
                    Replace file
                  </Button>
                  <Button size="sm" className="text-[12px] gap-1.5 shadow-sm font-semibold" onClick={handleContinue}>
                    Next: Upload Template
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right: guide sidebar */}
          <div className="space-y-4 animate-fade-up-delay-1">

            {/* Requirements */}
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Requirements</p>
              <ul className="space-y-2.5">
                {[
                  { icon: <Hash className="w-3.5 h-3.5" />, text: "First row must be column headers" },
                  { icon: <FileSpreadsheet className="w-3.5 h-3.5" />, text: "One recipient per row" },
                  { icon: <CheckCircle2 className="w-3.5 h-3.5" />, text: "Format: .csv only" },
                  { icon: <CheckCircle2 className="w-3.5 h-3.5" />, text: "Max file size: 10 MB" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[12px] text-muted-foreground">
                    <span className="text-primary/60 mt-0.5 shrink-0">{item.icon}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats — visible after upload */}
            {csvData && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 animate-scale-in">
                <p className="text-[12px] font-bold uppercase tracking-wider text-primary mb-3">File stats</p>
                <div className="space-y-2">
                  {[
                    { label: "Total rows", value: csvData.totalRows },
                    { label: "Columns", value: csvData.headers.length },
                    { label: "Certificates to make", value: csvData.totalRows },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between text-[12px]">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Progress reminder */}
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Progress</p>
              <WorkflowProgress currentStep="csv" completedSteps={completedSteps} className="flex-col gap-3" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
