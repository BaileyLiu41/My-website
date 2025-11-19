'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PDFPreview({ file }) {
  const [numPages, setNumPages] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setIsLoading(false);
    setError(null);
  }

  function onDocumentLoadError(error) {
    console.error('Error loading PDF:', error);
    setError('Failed to load PDF preview');
    setIsLoading(false);
  }

  if (!file) {
    return null;
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-tea-golden-50 to-tea-golden-100 rounded-lg overflow-hidden border-2 border-tea-golden-300 shadow-lg">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-tea-golden-50">
          <div className="text-tea-golden-700 font-cormorant text-sm">Loading preview...</div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-tea-golden-50">
          <div className="text-tea-golden-800 font-cormorant text-sm text-center p-4">
            <div className="text-2xl mb-2">📄</div>
            {error}
          </div>
        </div>
      )}

      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={onDocumentLoadError}
        loading={
          <div className="flex items-center justify-center h-full">
            <div className="text-tea-golden-700 font-cormorant">Loading...</div>
          </div>
        }
      >
        <div className="flex items-center justify-center p-4">
          <Page
            pageNumber={1}
            width={300}
            renderTextLayer={false}
            renderAnnotationLayer={false}
            className="shadow-md"
          />
        </div>
      </Document>

      {numPages && numPages > 1 && (
        <div className="absolute bottom-2 right-2 bg-tea-golden-600 text-white px-3 py-1 rounded-full text-xs font-cormorant shadow-md">
          {numPages} pages
        </div>
      )}
    </div>
  );
}
