import React, { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const formId = 'ed8aca86-fd31-11f1-b236-c96451a3c4f0';

export const EnergyBriefPage: React.FC = () => {
  const formContainer = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = formContainer.current;
    if (!container) return;

    let active = true;
    const removePopup = () => {
      document.querySelectorAll('.modal-container').forEach((popup) => {
        if (popup.querySelector(`form[action="https://eocampaign1.com/form/${formId}"]`)) {
          popup.remove();
        }
      });
    };
    const script = document.createElement('script');
    script.src = `https://eocampaign1.com/form/${formId}.js`;
    script.async = true;
    script.dataset.form = formId;
    script.onload = () => {
      if (active) setStatus('loaded');
    };
    script.onerror = () => {
      if (active) setStatus('error');
    };
    // React Strict Mode runs effects twice in development. Wait until the
    // first cleanup has run before starting the external script.
    const timer = window.setTimeout(() => container.appendChild(script), 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
      container.replaceChildren();
      removePopup();
    };
  }, [attempt]);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-primary/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-accent">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            A weekly publication by Renerr Energies
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            The Renerr Energy Brief
          </h1>
          <p className="max-w-2xl text-xl font-semibold text-brand-accent sm:text-2xl">
            Understanding the developments shaping Africa's energy future.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            A weekly newsletter covering the policies, technologies, markets, investments and developments shaping Africa's energy future.
          </p>
        </div>
      </section>

      <section className="bg-brand-cream py-12 sm:py-20" aria-labelledby="signup-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 rounded-3xl border border-brand-dark/10 bg-white p-6 shadow-sm sm:p-10">
            <div className="space-y-2">
              <h2 id="signup-heading" className="text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                Subscribe to the Brief
              </h2>
              <p className="leading-relaxed text-brand-muted">
                Sign up to receive the weekly edition in your inbox. The signup form is provided by EmailOctopus.
              </p>
            </div>
            {status === 'loading' && <p role="status" className="text-sm text-brand-muted">Loading signup form…</p>}
            {status === 'error' && (
              <div role="alert" className="space-y-3 text-sm text-brand-charcoal">
                <p>The signup form could not load. Please try again.</p>
                <button
                  type="button"
                  className="rounded-xl bg-brand-dark px-4 py-2 font-semibold text-white"
                  onClick={() => {
                    setStatus('loading');
                    setAttempt((value) => value + 1);
                  }}
                >
                  Retry
                </button>
              </div>
            )}
            {status === 'loaded' && (
              <div className="space-y-3">
                <p className="text-sm text-brand-muted">
                  The signup pop-up appears according to the display settings in EmailOctopus.
                </p>
                <button
                  type="button"
                  className="rounded-xl bg-brand-dark px-4 py-2 text-sm font-semibold text-white"
                  onClick={() => {
                    setStatus('loading');
                    setAttempt((value) => value + 1);
                  }}
                >
                  Load signup pop-up again
                </button>
              </div>
            )}
            <div ref={formContainer} />
            <p className="text-sm text-brand-muted">
              Read our <Link to="/privacy" className="font-semibold text-brand-primary underline">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
