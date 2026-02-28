"use client";

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useImageReader } from '@/hooks/use-file-reader';
import { useTemplateStore } from '@/stores/template-store';
import { TemplateData, TemplateValidationOptions } from '@/lib/types/template';

interface TemplateUploadProps {
  onUploadComplete?: (success: boolean) => void;
  validationOptions?: TemplateValidationOptions;
  maxFileSize?: number;
  className?: string;
}

export function TemplateUpload({
  onUploadComplete,
  validationOptions = {},
  maxFileSize = 5 * 1024 * 1024,
  className = ""
}: TemplateUploadProps) {
  const { readImage, isReading, error: readerError, progress } = useImageReader();
  const {
    setTemplate, setLoading, setError, setCurrentFile, clearTemplate,
    isUploading, error: storeError,
  } = useTemplateStore();

  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.width, height: img.height });
      img.onerror = reject;
      img.src = dataUrl;
    });
  };

  const processFile = useCallback(async (file: File) => {
    try {
      clearTemplate();
      setCurrentFile(file);
      setLoading(true);
      setUploadStatus('idle');

      const result = await readImage(file, {
        maxSizeBytes: maxFileSize,
        allowedTypes: validationOptions.allowedTypes || ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'],
      });

      if (!result.success) {
        setError(result.error);
        setUploadStatus('error');
        onUploadComplete?.(false);
        return;
      }

      let dimensions;
      try {
        dimensions = await getImageDimensions(result.data);

        if (validationOptions.maxWidth && dimensions.width > validationOptions.maxWidth) {
          setError(`Image width (${dimensions.width}px) exceeds maximum (${validationOptions.maxWidth}px)`);
          setUploadStatus('error');
          onUploadComplete?.(false);
          return;
        }
        if (validationOptions.maxHeight && dimensions.height > validationOptions.maxHeight) {
          setError(`Image height (${dimensions.height}px) exceeds maximum (${validationOptions.maxHeight}px)`);
          setUploadStatus('error');
          onUploadComplete?.(false);
          return;
        }
        if (validationOptions.minWidth && dimensions.width < validationOptions.minWidth) {
          setError(`Image width (${dimensions.width}px) below minimum (${validationOptions.minWidth}px)`);
          setUploadStatus('error');
          onUploadComplete?.(false);
          return;
        }
        if (validationOptions.minHeight && dimensions.height < validationOptions.minHeight) {
          setError(`Image height (${dimensions.height}px) below minimum (${validationOptions.minHeight}px)`);
          setUploadStatus('error');
          onUploadComplete?.(false);
          return;
        }
      } catch (error) {
        console.warn('Could not determine image dimensions:', error);
      }

      const templateData: TemplateData = {
        id: `template-${Date.now()}`,
        name: result.fileName.replace(/\.[^/.]+$/, ''),
        dataUrl: result.data,
        fileName: result.fileName,
        fileSize: result.fileSize,
        fileType: result.fileType,
        dimensions,
        uploadedAt: new Date(),
      };

      setTemplate(templateData);
      setLoading(false);
      setUploadStatus('success');
      onUploadComplete?.(true);
    } catch (error) {
      setLoading(false);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setError(errorMessage);
      setUploadStatus('error');
      onUploadComplete?.(false);
    }
  }, [readImage, maxFileSize, validationOptions, clearTemplate, setCurrentFile, setLoading, setError, setTemplate, onUploadComplete]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) processFile(file);
  }, [processFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'], 'image/svg+xml': ['.svg'] },
    maxFiles: 1,
    maxSize: maxFileSize,
    disabled: isUploading || isReading,
  });

  const handleClear = () => {
    clearTemplate();
    setUploadStatus('idle');
  };

  const error = readerError || storeError;
  const isLoading = isUploading || isReading;

  return (
    <div className={`space-y-4 ${className}`}>
      <div
        {...getRootProps()}
        className={`
          relative rounded-2xl p-10 text-center cursor-pointer transition-all duration-300
          border-2 border-dashed
          ${isDragActive && !isDragReject ? 'border-primary bg-primary/5 scale-[1.01]' : ''}
          ${isDragReject ? 'border-destructive bg-destructive/5' : ''}
          ${isLoading ? 'border-muted bg-muted/10 cursor-not-allowed' : 'border-border hover:border-primary/50 hover:bg-primary/[0.02]'}
          ${uploadStatus === 'success' ? 'border-success bg-success/5' : ''}
          ${uploadStatus === 'error' ? 'border-destructive bg-destructive/5' : ''}
        `}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center space-y-4">
          <div className={`
            w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300
            ${uploadStatus === 'success' ? 'bg-success/10 text-success' : ''}
            ${uploadStatus === 'error' ? 'bg-destructive/10 text-destructive' : ''}
            ${uploadStatus === 'idle' ? 'bg-primary/10 text-primary' : ''}
          `}>
            {uploadStatus === 'success' ? (
              <CheckCircle className="w-7 h-7" />
            ) : uploadStatus === 'error' ? (
              <AlertCircle className="w-7 h-7" />
            ) : isLoading ? (
              <ImageIcon className="w-7 h-7 animate-pulse" />
            ) : (
              <Upload className="w-7 h-7" />
            )}
          </div>

          <div className="space-y-1.5">
            {isLoading ? (
              <>
                <h3 className="text-base font-semibold font-sans">Processing image...</h3>
                <p className="text-sm text-muted-foreground">Please wait</p>
              </>
            ) : uploadStatus === 'success' ? (
              <>
                <h3 className="text-base font-semibold font-sans text-success">Template uploaded!</h3>
                <p className="text-sm text-muted-foreground">Ready for use</p>
              </>
            ) : uploadStatus === 'error' ? (
              <>
                <h3 className="text-base font-semibold font-sans text-destructive">Upload failed</h3>
                <p className="text-sm text-muted-foreground">Check the error below</p>
              </>
            ) : isDragActive ? (
              <h3 className="text-base font-semibold font-sans">
                {isDragReject ? 'Invalid file type' : 'Drop your image here'}
              </h3>
            ) : (
              <>
                <h3 className="text-base font-semibold font-sans">Upload Template Image</h3>
                <p className="text-sm text-muted-foreground">Drag and drop, or click to browse</p>
                <p className="text-xs text-muted-foreground/70">
                  PNG, JPG, SVG up to {(maxFileSize / 1024 / 1024).toFixed(0)}MB
                </p>
              </>
            )}
          </div>

          {!isLoading && uploadStatus !== 'success' && (
            <Button variant="outline" size="sm" className="mt-2 rounded-lg border-border/40">
              <Upload className="w-3.5 h-3.5 mr-2" />
              Browse Images
            </Button>
          )}
        </div>

        {uploadStatus === 'success' && (
          <Button
            onClick={(e) => { e.stopPropagation(); handleClear(); }}
            variant="ghost"
            size="sm"
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="space-y-2">
          <Progress value={progress} className="w-full h-1.5" />
          <p className="text-xs text-center text-muted-foreground">{progress}%</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <p className="font-semibold font-sans text-sm">Upload Error</p>
            <p className="text-sm">{error}</p>
          </AlertDescription>
        </Alert>
      )}

      {(validationOptions.maxWidth || validationOptions.maxHeight || validationOptions.minWidth || validationOptions.minHeight) && (
        <Alert className="border-border bg-muted/40">
          <ImageIcon className="h-4 w-4 text-muted-foreground" />
          <AlertDescription>
            <p className="font-semibold font-sans text-sm">Image Requirements</p>
            <div className="text-sm text-muted-foreground space-y-0.5">
              {validationOptions.minWidth && <p>Min width: {validationOptions.minWidth}px</p>}
              {validationOptions.minHeight && <p>Min height: {validationOptions.minHeight}px</p>}
              {validationOptions.maxWidth && <p>Max width: {validationOptions.maxWidth}px</p>}
              {validationOptions.maxHeight && <p>Max height: {validationOptions.maxHeight}px</p>}
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
