"use client";

import { motion } from 'framer-motion';
import { FileText, ExternalLink, Music } from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import ImagePreview from './ImagePreview';
import dynamic from 'next/dynamic';

// Dynamically import PDFPreview with SSR disabled to avoid DOMMatrix errors
const PDFPreview = dynamic(() => import('./PDFPreview'), { ssr: false });

export default function ProjectCard({ title, description, links, previewMedia = [] }) {
  // Separate different types of links
  const audioLinks = links.filter(link => link.type === 'audio');
  const regularLinks = links.filter(link => link.type !== 'audio');
  const pdfLinks = links.filter(link => link.type === 'document' && link.url.toLowerCase().endsWith('.pdf'));

  // Get preview media (either from previewMedia prop or from PDF links)
  const previews = previewMedia.length > 0 ? previewMedia :
    (pdfLinks.length > 0 ? [{ type: 'pdf', url: pdfLinks[0].url }] : []);

  const hasPreviews = previews.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg shadow-lg border-2 border-tea-golden-200 transition-shadow hover:shadow-xl overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left side: Content */}
        <div className="flex-1 p-6">
          <h3 className="text-2xl font-semibold text-dark-grey mb-3">{title}</h3>
          <div className="text-gray-700 mb-4 leading-relaxed space-y-3">
            {Array.isArray(description) ? (
              description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <p>{description}</p>
            )}
          </div>

          {/* Regular Links (Documents and External) */}
          {regularLinks.length > 0 && (
            <div className="flex gap-3 flex-wrap mb-4">
              {regularLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-tea-golden-600 text-white rounded-lg hover:bg-tea-golden-700 transition-colors shadow-sm"
                >
                  {link.type === 'document' ? (
                    <FileText className="w-4 h-4" />
                  ) : (
                    <ExternalLink className="w-4 h-4" />
                  )}
                  <span className="font-cormorant">{link.label}</span>
                </a>
              ))}
            </div>
          )}

          {/* Audio Players */}
          {audioLinks.length > 0 && (
            <div className="space-y-3">
              {audioLinks.map((link, index) => (
                <AudioPlayer
                  key={index}
                  src={link.url}
                  title={link.label}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right side: Media Previews (PDFs and Images) */}
        {hasPreviews && (
          <div className="lg:w-80 bg-gradient-to-br from-tea-golden-50 to-tea-golden-100 p-4">
            <div className="space-y-4">
              {previews.map((preview, index) => (
                <div key={index} className="w-full">
                  {preview.type === 'pdf' ? (
                    <PDFPreview file={preview.url} />
                  ) : preview.type === 'image' ? (
                    <ImagePreview src={preview.url} alt={preview.alt || `Preview ${index + 1}`} />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
