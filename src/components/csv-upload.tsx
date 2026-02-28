"use client";

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCSVReader } from '@/hooks/use-file-reader';
import { useCSVStore } from '@/stores/csv-store';
import { CSVParserService } from '@/lib/services/csv-parser.service';
import { CSVValidationOptions } from '@/lib/types/csv';

interface CSVUploadProps {
  onUploadComplete?: (success: boolean) => void;
  validationOptions?: CSVValidationOptions;
  maxFileSize?: number;
  className?: string;
}

export function CSVUpload({
  onUploadComplete,
  validationOptions = {},
  maxFileSize = 10 * 1024 * 1024,
  className = ""
}: CSVUploadProps) {
  const { readCSV, isReading, error: readerError, progress } = useCSVReader();
  const {
    setCsvData, setLoading, setError, setCurrentFile, clearData,
    isUploading, isParsing, error: storeError,
  } = useCSVStore();

  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const processFile = useCallback(async (file: File) => {
    try {
      clearData();
      setCurrentFile(file);
      setLoading(true, false);
      setUploadStatus('idle');

      const result = await readCSV(file, {
        maxSizeBytes: maxFileSize,
        allowedTypes: ['text/csv', 'application/csv', 'text/plain'],
      });

      if (!result.success) {
        setError(result.error);
        setUploadStatus('error');
        onUploadComplete?.(false);
        return;
      }

      setLoading(false, true);

      const parseResult = await CSVParserService.parseCSVContent(
        result.data, result.fileName, result.fileSize, validationOptions
      );

      setLoading(false, false);

      if (parseResult.success) {
        setCsvData(parseResult.data);
        setUploadStatus('success');
        onUploadComplete?.(true);
      } else {
        setError(parseResult.error + (parseResult.details ? ` ${parseResult.details}` : ''));
        setUploadStatus('error');
        onUploadComplete?.(false);
      }
    } catch (error) {
      setLoading(false, false);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setError(errorMessage);
      setUploadStatus('error');
      onUploadComplete?.(false);
    }
  }, [readCSV, maxFileSize, validationOptions, clearData, setCurrentFile, setLoading, setError, setCsvData, onUploadComplete]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) processFile(file);
  }, [processFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'], 'application/csv': ['.csv'], 'text/plain': ['.csv'] },
    maxFiles: 1,
    maxSize: maxFileSize,
    disabled: isUploading || isParsing,
  });

  const handleClear = () => {
    clearData();
    setUploadStatus('idle');
  };

  const error = readerError || storeError;
  const isLoading = isUploading || isParsing || isReading;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Area */}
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
          {/* Icon */}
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
              <FileText className="w-7 h-7 animate-pulse" />
            ) : (
              <Upload className="w-7 h-7" />
            )}
          </div>

          {/* Text Content */}
          <div className="space-y-1.5">
            {isLoading ? (
              <>
                <h3 className="text-base font-semibold font-sans">
                  {isUploading ? 'Reading file...' : isParsing ? 'Parsing CSV...' : 'Processing...'}
                </h3>
                <p className="text-sm text-muted-foreground">Please wait</p>
              </>
            ) : uploadStatus === 'success' ? (
              <>
                <h3 className="text-base font-semibold font-sans text-success">Uploaded successfully!</h3>
                <p className="text-sm text-muted-foreground">Your CSV is ready for preview</p>
              </>
            ) : uploadStatus === 'error' ? (
              <>
                <h3 className="text-base font-semibold font-sans text-destructive">Upload failed</h3>
                <p className="text-sm text-muted-foreground">Check the error below and try again</p>
              </>
            ) : isDragActive ? (
              <h3 className="text-base font-semibold font-sans">
                {isDragReject ? 'Invalid file type' : 'Drop your CSV here'}
              </h3>
            ) : (
              <>
                <h3 className="text-base font-semibold font-sans">Upload CSV File</h3>
                <p className="text-sm text-muted-foreground">
                  Drag and drop, or click to browse
                </p>
                <p className="text-xs text-muted-foreground/70">
                  .csv files up to {(maxFileSize / 1024 / 1024).toFixed(0)}MB
                </p>
              </>
            )}
          </div>

          {!isLoading && uploadStatus !== 'success' && (
            <Button variant="outline" size="sm" className="mt-2 rounded-lg border-border/40">
              <Upload className="w-3.5 h-3.5 mr-2" />
              Browse Files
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

      {validationOptions.requiredHeaders && validationOptions.requiredHeaders.length > 0 && (
        <Alert className="border-border bg-muted/40">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <AlertDescription>
            <p className="font-semibold font-sans text-sm">Required Headers</p>
            <p className="text-sm text-muted-foreground">
              {validationOptions.requiredHeaders.join(', ')}
            </p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
