import React, { useState } from 'react';
import { ShareIcon } from './icons/ShareIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ShareAndDownloadProps {
  contentToShare: () => string;
  downloadFileName: string;
  shareTitle: string;
  onAction?: (action: 'share' | 'download') => void;
}

export const ShareAndDownload: React.FC<ShareAndDownloadProps> = ({ contentToShare, downloadFileName, shareTitle, onAction }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleShare = async () => {
    onAction?.('share');
    const text = contentToShare();
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: text,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(text).then(() => {
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000);
      });
    }
  };

  const handleDownload = () => {
    onAction?.('download');
    const text = contentToShare();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = downloadFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={handleShare}
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500"
      >
        <ShareIcon className="w-5 h-5" />
        <span>{copyStatus === 'copied' ? 'Copied to clipboard!' : 'Share'}</span>
      </button>
      <button
        onClick={handleDownload}
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500"
      >
        <DownloadIcon className="w-5 h-5" />
        <span>Download .txt</span>
      </button>
    </div>
  );
};