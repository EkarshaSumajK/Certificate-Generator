"use client";

import React from 'react';
import Image from 'next/image';
import { Download, Eye, Trash2, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCurrentTemplate, useTemplateStore } from '@/stores/template-store';

interface TemplatePreviewProps {
  className?: string;
  showActions?: boolean;
}

export function TemplatePreview({
  className = "",
  showActions = true
}: TemplatePreviewProps) {
  const template = useCurrentTemplate();
  const { clearTemplate } = useTemplateStore();

  if (!template) {
    return (
      <div className={`flex items-center justify-center p-10 border-2 border-dashed border-border/40 rounded-2xl ${className}`}>
        <div className="text-center space-y-2">
          <Eye className="w-7 h-7 mx-auto text-muted-foreground/50" />
          <p className="text-muted-foreground font-sans text-sm">No template uploaded</p>
          <p className="text-xs text-muted-foreground/60">Upload a template image to preview</p>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = template.dataUrl;
    link.download = template.fileName;
    link.click();
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to remove this template?')) {
      clearTemplate();
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold font-sans">Template Preview</h3>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-sans">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📄 {template.fileName}</span>
            {template.dimensions && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📐 {template.dimensions.width} × {template.dimensions.height}px</span>
            )}
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📦 {formatFileSize(template.fileSize)}</span>
          </div>
        </div>

        {showActions && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload} className="rounded-lg border-border/40">
              <Download className="w-3.5 h-3.5 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" onClick={handleDelete} className="rounded-lg border-border/40 text-destructive hover:text-destructive">
              <Trash2 className="w-3.5 h-3.5 mr-2" />
              Remove
            </Button>
          </div>
        )}
      </div>

      {/* Template Info */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Name', value: template.name },
          { label: 'Type', value: template.fileType.split('/')[1]?.toUpperCase() || template.fileType },
          ...(template.dimensions ? [
            { label: 'Width', value: `${template.dimensions.width}px` },
            { label: 'Height', value: `${template.dimensions.height}px` },
          ] : []),
        ].map(info => (
          <div key={info.label} className="p-3 rounded-xl border border-border/40 bg-card/60 text-center">
            <p className="text-sm font-semibold font-sans truncate">{info.value}</p>
            <p className="text-xs text-muted-foreground">{info.label}</p>
          </div>
        ))}
      </div>

      {/* Image Preview */}
      <div className="border border-border/40 rounded-2xl overflow-hidden bg-muted/20 p-6">
        <h4 className="font-semibold mb-4 font-sans text-sm">Image Preview</h4>
        <div className="flex justify-center">
          <div className="relative max-w-full">
            {template.fileType === 'image/svg+xml' ? (
              <img
                src={template.dataUrl}
                alt={template.name}
                className="max-w-full max-h-[500px] object-contain border border-border/40 rounded-xl shadow-md"
              />
            ) : (
              <div className="relative max-w-full max-h-[500px] border border-border/40 rounded-xl overflow-hidden shadow-md">
                <Image
                  src={template.dataUrl}
                  alt={template.name}
                  width={template.dimensions?.width || 800}
                  height={template.dimensions?.height || 600}
                  className="max-w-full max-h-[500px] object-contain"
                  unoptimized
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tips */}
      <Alert className="border-border bg-muted/40">
        <ImageIcon className="h-4 w-4 text-muted-foreground" />
        <AlertDescription>
          <p className="font-semibold font-sans text-sm mb-1">Usage Tips</p>
          <ul className="text-xs space-y-0.5 list-disc list-inside text-muted-foreground ml-1">
            <li>This template will be used as the certificate background</li>
            <li>Text from your CSV will be overlaid on this image</li>
            <li>SVG files maintain quality at any size</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
}
