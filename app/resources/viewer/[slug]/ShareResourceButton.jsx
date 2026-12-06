"use client";

import React from 'react';
import { Share2 } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './ResourceViewerPage.module.css';

export default function ShareResourceButton({ title }) {
  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (!url) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${title} — Mathem Solvex`,
          text: `Read ${title} official previous year paper on Mathem Solvex`,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success('Resource link copied to clipboard!');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(url);
        toast.success('Resource link copied to clipboard!');
      } catch {
        toast.error('Could not copy link.');
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={styles.shareBtn}
      title="Share Resource"
      aria-label="Share Resource"
    >
      <Share2 size={18} />
    </button>
  );
}
