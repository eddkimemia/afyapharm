'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Upload, FileText, Phone, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function PrescriptionPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleFileSelect = (selected: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(selected.type)) {
      toast.error('Invalid file type. Please upload JPG, PNG, or PDF.');
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      toast.error('File too large. Maximum size is 10MB.');
      return;
    }
    setFile(selected);
    setFileName(selected.name);
    setUploaded(false);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/prescriptions', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setUploaded(true);
      toast.success('Prescription uploaded! Our pharmacist will review it shortly.');
      setFile(null);
    } catch (e: any) {
      toast.error(e.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileSelect(dropped);
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = () => { setIsDragOver(false); };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) handleFileSelect(selected);
  };

  return (
    <div className="view-transition">
      <div className="mx-auto max-w-2xl px-4 py-4 sm:py-6">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shopping
        </Link>

        <div className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-primary/10 mb-4">
              <FileText className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Upload Your Prescription</h1>
            <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
              Upload a photo or PDF of your prescription and our licensed pharmacist will verify it and prepare your order.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="text-center p-3">
              <div className="flex h-8 w-8 mx-auto items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mb-2">
                1
              </div>
              <p className="text-sm font-medium">Upload Prescription</p>
              <p className="text-xs text-muted-foreground mt-0.5">Take a clear photo or scan your prescription</p>
            </div>
            <div className="text-center p-3">
              <div className="flex h-8 w-8 mx-auto items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mb-2">
                2
              </div>
              <p className="text-sm font-medium">Pharmacist Verifies</p>
              <p className="text-xs text-muted-foreground mt-0.5">Our pharmacist reviews and confirms your order</p>
            </div>
            <div className="text-center p-3">
              <div className="flex h-8 w-8 mx-auto items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mb-2">
                3
              </div>
              <p className="text-sm font-medium">Order Delivered</p>
              <p className="text-xs text-muted-foreground mt-0.5">Medicines delivered to your doorstep</p>
            </div>
          </div>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-colors ${
              isDragOver
                ? 'border-primary bg-primary/5'
                : fileName
                  ? 'border-green-300 bg-green-50'
                  : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              className="hidden"
              onChange={handleInputChange}
            />

            {uploaded ? (
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-green-700">Prescription uploaded!</p>
                <p className="text-xs text-muted-foreground">Our pharmacist will review it shortly.</p>
                <Button type="button" variant="outline" size="sm" className="mt-1" onClick={() => { setUploaded(false); setFileName(null); }}>Upload Another</Button>
              </div>
            ) : fileName ? (
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-green-700">{fileName}</p>
                <p className="text-xs text-muted-foreground">Click to upload a different file</p>
                <Button type="button" onClick={handleUpload} disabled={uploading} size="sm" className="mt-1">
                  {uploading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Uploading...</> : 'Upload Prescription'}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">
                  Drag & drop your prescription here
                </p>
                <p className="text-xs text-muted-foreground">
                  or <span className="text-primary underline">browse files</span>
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Accepts JPG, PNG, PDF (max 10MB)
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-lg bg-muted/50 p-4 flex items-start gap-3">
            <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Need help?</p>
              <p className="text-xs text-muted-foreground">
                Call us at{' '}
                <a href="tel:+254700123456" className="text-primary hover:underline">
                  +254 700 123 456
                </a>{' '}
                or WhatsApp your prescription directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
