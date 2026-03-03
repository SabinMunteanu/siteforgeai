'use client';

import { useState, useRef } from 'react';

interface PreviewFrameProps {
  html: string | null;
  isGenerating: boolean;
  generationId: string | null;
  canDownload: boolean;
}

type ViewMode = 'desktop' | 'tablet' | 'mobile';

export default function PreviewFrame({ html, isGenerating, generationId, canDownload }: PreviewFrameProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const viewModes = {
    desktop: { width: '100%', label: 'Desktop' },
    tablet: { width: '768px', label: 'Tablet' },
    mobile: { width: '375px', label: 'Mobile' },
  };

  const handleDownload = () => {
    if (!generationId) return;
    window.open(`/api/download?id=${generationId}`, '_blank');
  };

  const handleOpenInNewTab = () => {
    if (!html) return;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden h-[700px] flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center">
          <h3 className="text-sm font-medium text-gray-900">Preview</h3>
          {isGenerating && (
            <span className="ml-2 flex items-center text-xs text-primary-600">
              <svg className="animate-spin h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* View mode toggles */}
          <div className="flex items-center bg-gray-200 rounded-lg p-1">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded ${viewMode === 'desktop' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              title="Desktop view"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-1.5 rounded ${viewMode === 'tablet' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              title="Tablet view"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-1.5 rounded ${viewMode === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              title="Mobile view"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </button>
          </div>

          {/* Actions */}
          {html && (
            <>
              <button
                onClick={handleOpenInNewTab}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                title="Open in new tab"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>

              {canDownload ? (
                <button
                  onClick={handleDownload}
                  className="btn-primary text-sm py-1.5 px-3"
                  title="Download as ZIP"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </button>
              ) : (
                <button
                  className="text-sm py-1.5 px-3 bg-gray-100 text-gray-500 rounded-lg cursor-not-allowed"
                  title="Upgrade to PRO to download"
                  disabled
                >
                  <svg className="h-4 w-4 mr-1 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  PRO Only
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 bg-gray-100 p-4 overflow-auto flex justify-center">
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="relative">
              <div className="h-16 w-16 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-gray-600 font-medium">Generating your website...</p>
            <p className="mt-1 text-sm text-gray-500">This usually takes 20-30 seconds</p>
          </div>
        ) : html ? (
          <div
            className="bg-white shadow-lg transition-all duration-300 h-full"
            style={{ width: viewModes[viewMode].width, maxWidth: '100%' }}
          >
            <iframe
              ref={iframeRef}
              srcDoc={html}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title="Website Preview"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
              <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No preview yet</h3>
            <p className="mt-1 text-sm text-gray-500 max-w-sm">
              Describe a business in the form on the left and click &quot;Generate Website&quot; to create a stunning landing page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
