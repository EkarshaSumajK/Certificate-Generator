"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WorkflowProgress } from "@/components/workflow-progress";
import { useCSVData } from "@/stores/csv-store";
import { useCurrentTemplate } from "@/stores/template-store";
import { ArrowRight, FileSpreadsheet, ImageIcon, Wand2, CheckCircle2, Sparkles } from "lucide-react";

/* Circular progress ring */
function ProgressRing({ pct }: { pct: number }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" className="-rotate-90">
      <circle cx="36" cy="36" r={r} strokeWidth="5" className="stroke-border fill-none" />
      <circle
        cx="36" cy="36" r={r} strokeWidth="5"
        fill="none"
        className="stroke-primary transition-all duration-700 ease-out"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function DashboardHome() {
  const { user } = useUser();
  const csvData = useCSVData();
  const template = useCurrentTemplate();

  const completedSteps: ('csv' | 'template' | 'editor')[] = [];
  if (csvData) completedSteps.push('csv');
  if (template) completedSteps.push('template');

  const currentStep = !csvData ? 'csv' : !template ? 'template' : 'editor';
  const progress = completedSteps.length;
  const pct = Math.round((progress / 2) * 100);

  const getNextAction = () => {
    if (!csvData) return {
      title: "Upload your CSV data",
      description: "Import recipient names, courses, and any fields you need.",
      href: "/dashboard/upload-csv",
      buttonText: "Upload CSV",
      icon: <FileSpreadsheet className="w-4 h-4" />,
    };
    if (!template) return {
      title: "Upload a certificate template",
      description: "Add the background image that will be used for all certificates.",
      href: "/dashboard/upload-template",
      buttonText: "Upload Template",
      icon: <ImageIcon className="w-4 h-4" />,
    };
    return {
      title: "Open the editor",
      description: "Map CSV columns to text fields and generate your full batch.",
      href: "/dashboard/editor",
      buttonText: "Open Editor",
      icon: <Wand2 className="w-4 h-4" />,
    };
  };

  const nextAction = getNextAction();
  const allDone = progress === 2;

  return (
    <div className="min-h-[calc(100vh-56px)]">

      {/* ── Hero header ─────────────────────────────── */}
      <div className="border-b border-border bg-gradient-to-br from-background via-background to-primary/5 px-6 py-8">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-6">
          <div className="animate-fade-up">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {allDone ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  Ready to generate!
                </span>
              ) : (
                <>Welcome, {user?.firstName || "there"}</>
              )}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {progress === 0 && "Start by uploading your CSV data to begin."}
              {progress === 1 && "One step down — upload your template next."}
              {progress === 2 && "All set. Open the editor to design and export."}
            </p>
          </div>

          {/* Progress ring */}
          <div className="animate-fade-up-delay-1 shrink-0 hidden sm:flex flex-col items-center gap-1">
            <div className="relative">
              <ProgressRing pct={pct} />
              <span className="absolute inset-0 flex items-center justify-center text-[13px] font-bold text-foreground">
                {pct}%
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">{progress}/2 steps</p>
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-6 py-8 space-y-6">

        {/* Workflow progress */}
        <div className="animate-fade-up rounded-xl border border-border bg-card p-5 shadow-xs">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground mb-4">Your workflow</p>
          <WorkflowProgress currentStep={currentStep} completedSteps={completedSteps} />
        </div>

        {/* Next action — prominent card */}
        <div className="animate-fade-up-delay-1 relative rounded-xl border border-primary/25 bg-card overflow-hidden shadow-sm">
          {/* Left accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl" />
          <div className="pl-6 pr-5 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm">
              {nextAction.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-foreground">{nextAction.title}</p>
              <p className="text-[13px] text-muted-foreground mt-0.5">{nextAction.description}</p>
            </div>
            <Link href={nextAction.href} className="shrink-0">
              <Button className="gap-2 text-sm font-semibold shadow-md hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                {nextAction.buttonText}
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Step cards */}
        <div className="animate-fade-up-delay-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              step: 'csv' as const,
              label: "Step 1",
              title: "CSV Data",
              href: "/dashboard/upload-csv",
              description: csvData
                ? `${csvData.totalRows} rows · ${csvData.headers.length} columns`
                : "No data uploaded yet",
              icon: <FileSpreadsheet className="w-4 h-4" />,
            },
            {
              step: 'template' as const,
              label: "Step 2",
              title: "Template",
              href: "/dashboard/upload-template",
              description: template
                ? `"${template.name}" ready`
                : "No template uploaded yet",
              icon: <ImageIcon className="w-4 h-4" />,
            },
            {
              step: 'editor' as const,
              label: "Step 3",
              title: "Editor",
              href: "/dashboard/editor",
              description: allDone ? "Design & generate" : "Map fields and generate",
              icon: <Wand2 className="w-4 h-4" />,
            },
          ].map((item) => {
            const isDone = completedSteps.includes(item.step);
            const isCurrent = currentStep === item.step;

            return (
              <Link href={item.href} key={item.step} className="group">
                <div className={`relative rounded-xl border p-4 h-full transition-all duration-200 cursor-pointer
                  ${isDone
                    ? 'border-primary/30 bg-primary/5 hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5'
                    : isCurrent
                      ? 'border-primary/40 bg-card hover:border-primary/60 hover:shadow-md hover:-translate-y-0.5'
                      : 'border-border bg-card/60 opacity-60 hover:opacity-100 hover:border-border'
                  }`}
                >
                  {isDone && (
                    <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-colors
                    ${isDone ? 'bg-primary text-primary-foreground' : isCurrent ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : item.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[13px] font-semibold text-foreground">{item.title}</p>
                    {isCurrent && !isDone && (
                      <span className="text-[10px] font-bold bg-primary text-primary-foreground px-1.5 py-px rounded-full">
                        UP NEXT
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Tips — only when no CSV yet */}
        {!csvData && (
          <div className="animate-fade-up-delay-3 rounded-xl border border-border bg-muted/20 p-5">
            <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-4">
              Quick start guide
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  icon: <FileSpreadsheet className="w-4 h-4" />,
                  title: "Prepare your CSV",
                  body: "Include columns like Name, Course, Date. One recipient per row.",
                },
                {
                  icon: <ImageIcon className="w-4 h-4" />,
                  title: "Use any image format",
                  body: "PNG, JPG, or SVG. High-res templates give the best print quality.",
                },
                {
                  icon: <Wand2 className="w-4 h-4" />,
                  title: "Preview before bulk",
                  body: "Use Preview in the editor to check the first certificate before exporting.",
                },
              ].map((tip) => (
                <div key={tip.title} className="flex gap-3">
                  <div className="w-7 h-7 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    {tip.icon}
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-foreground mb-0.5">{tip.title}</p>
                    <p className="text-[12px] text-muted-foreground leading-relaxed">{tip.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All done state */}
        {allDone && (
          <div className="animate-fade-up-delay-3 rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <p className="text-[15px] font-semibold text-foreground mb-1">Everything is set up</p>
            <p className="text-[13px] text-muted-foreground mb-4">
              CSV loaded · Template ready · Open the editor to map fields and generate.
            </p>
            <Link href="/dashboard/editor">
              <Button className="gap-2 shadow-md">
                <Wand2 className="w-4 h-4" />
                Open Editor
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
