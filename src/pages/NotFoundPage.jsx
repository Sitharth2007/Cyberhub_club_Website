import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition } from '../components/common/PageTransition';
import { GlassCard } from '../components/common/GlassCard';

export default function NotFoundPage() {
  useDocumentTitle('404 — Route Not Found', 'The requested CYBER HUB Club route could not be located.');

  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
        <GlassCard hover={false} className="w-full p-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <p className="font-mono text-5xl font-extrabold tracking-widest text-primary">
            404
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold text-ink">
            Access Point Not Found
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            The endpoint you tried to reach does not exist or has been relocated inside the CYBER HUB network.
          </p>
          <div className="mt-7">
            <Link
              to="/"
              className="paper-btn-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
            >
              <Home className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
