"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ArrowLeft, AlertTriangle, Info, Eye, Download, Loader2, FileSpreadsheet, ImageIcon, Wand2, CheckCircle2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogClose
} from '@/components/ui/dialog';
import { CanvasToolbar } from '@/components/canvas/canvas-toolbar';
import { CanvasPropertiesPanel } from '@/components/canvas/canvas-properties-panel';

import { useCurrentTemplate } from '@/stores/template-store';
import { useCSVData } from '@/stores/csv-store';
import { useCanvasStore } from '@/stores/canvas-store';
import type { TextElement } from '@/lib/types/canvas';
import { toast } from 'sonner';

const CanvasStage = dynamic(() => import('@/components/canvas/canvas-stage').then(m => m.CanvasStage), { ssr: false });

/* Canvas empty state illustration */
function CanvasEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-12 select-none">
      {/* Illustrated certificate frames */}
      <div className="relative mb-6">
        <div className="absolute -left-8 -top-2 w-20 h-14 rounded-lg border-2 border-dashed border-border/40 bg-muted/20 -rotate-6 opacity-50" />
        <div className="relative w-28 h-18 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 flex items-center justify-center p-3">
          <div className="space-y-1.5 w-full">
            <div className="w-full h-1.5 bg-primary/20 rounded-full" />
            <div className="w-3/4 h-1 bg-border rounded-full mx-auto" />
            <div className="w-5/6 h-1 bg-border rounded-full mx-auto" />
            <div className="w-1/2 h-1 bg-border/60 rounded-full mx-auto" />
          </div>
        </div>
        <div className="absolute -right-8 -top-2 w-20 h-14 rounded-lg border-2 border-dashed border-border/40 bg-muted/20 rotate-6 opacity-50" />
      </div>

      <p className="text-[14px] font-semibold text-foreground mb-1.5">No template loaded</p>
      <p className="text-[12px] text-muted-foreground mb-4 max-w-[200px] leading-relaxed">
        Upload a certificate background image to start designing.
      </p>
      <Button size="sm" asChild className="gap-2 text-[12px] shadow-sm">
        <Link href="/dashboard/upload-template">
          <ImageIcon className="w-3.5 h-3.5" />
          Upload template
        </Link>
      </Button>
    </div>
  );
}

export default function EditorPage() {
  const template = useCurrentTemplate();
  const csvData = useCSVData();
  const setBackground = useCanvasStore((s) => s.setBackground);
  const setCanvasSize = useCanvasStore((s) => s.setCanvasSize);
  const addElement = useCanvasStore((s) => s.addElement);
  const applyRowData = useCanvasStore((s) => s.applyRowData);
  const exportCanvas = useCanvasStore((s) => s.exportCanvas);
  const elementsLength = useCanvasStore((s) => s.elements.length);

  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [customCount, setCustomCount] = useState<number | ''>('');

  useEffect(() => {
    if (!template?.dataUrl) return;
    const img = new window.Image();
    img.onload = () => {
      const width = template.dimensions?.width || img.width;
      const height = template.dimensions?.height || img.height;
      setBackground({ type: 'image', value: template.dataUrl, width, height });
      setCanvasSize(width, height);
    };
    img.src = template.dataUrl;
  }, [template, setBackground, setCanvasSize]);

  useEffect(() => {
    if (elementsLength === 0 && template) {
      addElement({
        type: 'text', x: 80, y: 80, width: 360, height: 60,
        text: 'Recipient Name', fontSize: 36, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#111827', align: 'center',
        verticalAlign: 'middle', rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
      } as Omit<TextElement, 'id' | 'zIndex'>);
    }
  }, [elementsLength, addElement, template]);

  useEffect(() => {
    const preventDefault = (e: DragEvent) => e.preventDefault();
    window.addEventListener('dragover', preventDefault);
    window.addEventListener('drop', preventDefault);
    return () => {
      window.removeEventListener('dragover', preventDefault);
      window.removeEventListener('drop', preventDefault);
    };
  }, []);

  const handleGenerateCertificates = async () => {
    if (!csvData || !template) {
      toast.error("Missing data", { description: "Upload both CSV data and a template before generating." });
      return;
    }
    setIsGenerating(true);
    setGenerationProgress(0);

    const zip = new JSZip();
    const usedNames = new Set<string>();
    let successCount = 0;
    const errorRows: number[] = [];

    const totalRows = csvData.rows.length;
    const limit = typeof customCount === 'number' && customCount > 0
      ? Math.min(Math.floor(customCount), totalRows)
      : totalRows;
    const rowsToProcess = csvData.rows.slice(0, limit);

    for (const [index, row] of rowsToProcess.entries()) {
      try {
        applyRowData(row);
        await new Promise(resolve => setTimeout(resolve, 50));
        const dataUrl = await exportCanvas();
        if (dataUrl) {
          const rawName = row[csvData.headers[0]]?.toString().trim() || `Certificate_${index + 1}`;
          const sanitize = (s: string) => s.replace(/[\\/:*?"<>|]+/g, '').replace(/\s+/g, ' ').trim();
          const baseName = sanitize(rawName) || `Certificate_${index + 1}`;
          let fileName = `${baseName}.png`;
          let dupe = 1;
          while (usedNames.has(fileName)) { fileName = `${baseName} (${dupe++}).png`; }
          usedNames.add(fileName);
          zip.file(fileName, dataUrl.split(',')[1], { base64: true });
          successCount++;
        } else { throw new Error('Export returned null'); }
      } catch (err) {
        console.error(`Error on row ${index + 1}:`, err);
        errorRows.push(index + 1);
      }
      setGenerationProgress(Math.round(((index + 1) / limit) * 100));
    }

    if (successCount > 0) {
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, "certificates.zip");
      toast.success("Certificates ready!", {
        description: `${successCount} of ${limit} exported successfully.`,
      });
    }
    if (errorRows.length > 0) {
      toast.error("Some rows failed", { description: `Failed rows: ${errorRows.join(', ')}.` });
    }
    setIsGenerating(false);
    setGenerationProgress(0);
  };

  const handlePreviewCertificate = async () => {
    if (!csvData || !template) {
      toast.error("Missing data", { description: "Upload CSV and a template to preview." });
      return;
    }
    applyRowData(csvData.rows[0]);
    await new Promise(resolve => setTimeout(resolve, 50));
    const dataUrl = await exportCanvas();
    if (dataUrl) {
      setPreviewImage(dataUrl);
      setShowPreviewDialog(true);
    } else {
      toast.error("Preview failed", { description: "Could not generate a preview." });
    }
  };

  const limit = typeof customCount === 'number' && customCount > 0
    ? Math.min(Math.floor(customCount), csvData?.rows.length ?? 0)
    : csvData?.rows.length ?? 0;

  const readyToGenerate = !!(template && csvData);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">

      {/* ── Top header ──────────────────────────────── */}
      <header className="flex items-center gap-3 px-4 py-2.5 border-b border-border bg-background shrink-0">
        <Button variant="ghost" size="icon" asChild className="w-8 h-8 text-muted-foreground hover:text-foreground shrink-0">
          <Link href="/dashboard">
            <ArrowLeft className="w-4 h-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>

        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-foreground leading-tight truncate">Certificate Editor</p>
          <p className="text-[10px] text-muted-foreground">Step 3 of 3</p>
        </div>

        {/* Status chips */}
        <div className="hidden sm:flex items-center gap-1.5">
          {[
            { label: "CSV", active: !!csvData, detail: csvData ? `${csvData.totalRows} rows` : 'missing', icon: <FileSpreadsheet className="w-3 h-3" /> },
            { label: "Template", active: !!template, detail: template ? 'loaded' : 'missing', icon: <ImageIcon className="w-3 h-3" /> },
          ].map((chip) => (
            <div
              key={chip.label}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium ${
                chip.active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
              }`}
            >
              {chip.active
                ? <CheckCircle2 className="w-3 h-3" />
                : chip.icon
              }
              {chip.label}
              <span className="opacity-60">·</span>
              <span className="opacity-70">{chip.detail}</span>
            </div>
          ))}
        </div>
      </header>

      {/* ── Main layout ─────────────────────────────── */}
      <main className="flex-1 overflow-hidden flex">

        {/* Canvas area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-muted/10">

          {/* Inline warnings */}
          {(!template || !csvData) && (
            <div className="px-3 pt-3 space-y-1.5 shrink-0">
              {!template && (
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg border border-amber-300/50 bg-amber-50 dark:border-amber-700/30 dark:bg-amber-950/20 text-[11px]">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="text-amber-800 dark:text-amber-300 flex-1">No template uploaded.</span>
                  <Button size="sm" asChild className="h-6 px-2.5 text-[10px] shrink-0">
                    <Link href="/dashboard/upload-template">Upload</Link>
                  </Button>
                </div>
              )}
              {!csvData && (
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-muted/40 text-[11px]">
                  <Info className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground flex-1">No CSV — design now, add data later.</span>
                  <Button size="sm" variant="outline" asChild className="h-6 px-2.5 text-[10px] shrink-0">
                    <Link href="/dashboard/upload-csv">Upload CSV</Link>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Toolbar */}
          <div className="px-3 pt-3 shrink-0">
            <CanvasToolbar />
          </div>

          {/* Canvas stage */}
          <div className="flex-1 mx-3 mb-3 mt-2 relative rounded-xl border border-border bg-background overflow-auto">
            <div className="w-full h-full flex items-center justify-center">
              {template ? <CanvasStage /> : <CanvasEmptyState />}
            </div>
          </div>
        </div>

        {/* ── Sidebar ─────────────────────────────── */}
        <aside className="w-[268px] border-l border-border flex flex-col bg-background shrink-0">

          {/* Properties panel */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-3 pt-3 pb-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Properties
              </p>
            </div>
            <div className="px-3 pb-3">
              <CanvasPropertiesPanel />
            </div>
          </div>

          {/* ── Generate panel ──────────────────────── */}
          <div className="border-t border-border bg-card shrink-0">
            {/* Section header */}
            <div className="px-3 pt-3 pb-2 border-b border-border/60 flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Generate</p>
              {csvData && (
                <span className="text-[10px] text-muted-foreground/60">
                  {csvData.rows.length} rows available
                </span>
              )}
            </div>

            <div className="p-3 space-y-2.5">
              {/* Count input */}
              <div>
                <Label htmlFor="custom-count" className="text-[11px] text-muted-foreground mb-1.5 block">
                  Number to generate
                </Label>
                <Input
                  id="custom-count"
                  type="number"
                  min={1}
                  max={csvData?.rows.length}
                  placeholder={csvData ? `All (${csvData.rows.length})` : '0'}
                  value={customCount}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') { setCustomCount(''); return; }
                    const num = Number(val);
                    if (!Number.isNaN(num)) setCustomCount(num);
                  }}
                  className="h-8 text-[12px]"
                />
              </div>

              {/* Progress bar during generation */}
              {isGenerating && (
                <div>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                    <span>Generating…</span>
                    <span className="font-medium text-foreground">{generationProgress}%</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-1.5">
                    <div
                      className="bg-primary h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Preview */}
              <Button
                variant="outline"
                size="sm"
                className="w-full h-8 text-[12px] gap-2"
                onClick={handlePreviewCertificate}
                disabled={!readyToGenerate || isGenerating}
              >
                <Eye className="w-3.5 h-3.5" />
                Preview first row
              </Button>

              {/* Generate CTA */}
              <Button
                size="sm"
                className={`w-full h-10 text-[12px] font-semibold gap-2 transition-all duration-200 ${
                  readyToGenerate && !isGenerating
                    ? 'shadow-md hover:shadow-lg hover:-translate-y-0.5'
                    : ''
                }`}
                onClick={handleGenerateCertificates}
                disabled={!readyToGenerate || isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    {csvData
                      ? `Generate ${limit} certificate${limit !== 1 ? 's' : ''}`
                      : 'Generate Certificates'
                    }
                  </>
                )}
              </Button>

              {/* Readiness indicator */}
              {!readyToGenerate && (
                <div className="rounded-lg bg-muted/40 p-2.5 space-y-1.5">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
                    Need before generating
                  </p>
                  {[
                    { label: "CSV data", done: !!csvData, href: "/dashboard/upload-csv" },
                    { label: "Template image", done: !!template, href: "/dashboard/upload-template" },
                  ].map((req) => (
                    <div key={req.label} className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5">
                        {req.done
                          ? <CheckCircle2 className="w-3 h-3 text-primary" />
                          : <div className="w-3 h-3 rounded-full border-2 border-muted-foreground/40" />
                        }
                        <span className={req.done ? 'text-foreground' : 'text-muted-foreground'}>
                          {req.label}
                        </span>
                      </div>
                      {!req.done && (
                        <Link href={req.href} className="text-primary hover:underline text-[10px]">
                          Upload →
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Ready state */}
              {readyToGenerate && !isGenerating && (
                <div className="flex items-center gap-2 text-[11px] text-primary">
                  <Wand2 className="w-3 h-3" />
                  <span>Ready — {csvData.totalRows} certificates queued</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      {/* ── Preview dialog ──────────────────────────── */}
      {previewImage && (
        <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-[15px] flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />
                Certificate Preview
              </DialogTitle>
              <DialogDescription className="text-[12px]">
                Row 1 of {csvData?.totalRows} · Based on current field mapping
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-auto rounded-xl bg-muted/20 p-2">
              <Image
                src={previewImage}
                alt="Certificate Preview"
                width={1200}
                height={800}
                className="w-full h-auto object-contain rounded-lg shadow-sm"
              />
            </div>
            <DialogFooter className="gap-2">
              <DialogClose asChild>
                <Button variant="outline" size="sm" className="text-[12px]">Close</Button>
              </DialogClose>
              <Button
                size="sm"
                className="text-[12px] gap-2"
                onClick={() => {
                  setShowPreviewDialog(false);
                  handleGenerateCertificates();
                }}
                disabled={isGenerating}
              >
                <Download className="w-3.5 h-3.5" />
                Looks good — Generate all
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
