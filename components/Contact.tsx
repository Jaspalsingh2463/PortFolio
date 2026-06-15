'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { sendContactMessage, type ContactFormState } from '@/app/actions';

const initialState: ContactFormState = { ok: false, message: '' };

export default function Contact() {
  const [state, formAction] = useFormState(sendContactMessage, initialState);
  const [resumeText, setResumeText] = useState('Resume');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onResumeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (isMobile) {
      window.open('/resume.pdf', '_blank', 'noopener');
      return;
    }

    setResumeText('Preparing download...');
    timerRef.current = window.setTimeout(() => {
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'JASPAL SINGH.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setResumeText('Resume');
    }, 800);
  };

  return (
    <section id="contact">
      <div className="section-label fade-in">07 · Contact</div>
      <div className="contact-inner fade-in">
        <div className="contact-tagline">Let's build something<br /><span>impactful.</span></div>
        <div className="contact-sub">
          Open to opportunities, collaborations, hackathons, AI and automation ideas, and conversations about technology.
        </div>
        <div className="contact-grid">
          <div className="contact-links">
            <a href="mailto:jaspalsingh2463@gmail.com" className="contact-link"><span className="contact-link-icon">✉</span> Email</a>
            <a href="https://github.com/Jaspalsingh2463" className="contact-link"><span className="contact-link-icon">⌥</span> GitHub</a>
            <a href="https://www.linkedin.com/in/jaspal-singh-b9a0963a2/" className="contact-link"><span className="contact-link-icon">◈</span> LinkedIn</a>
            <a href="mailto:jaspalsingh2463@gmail.com?subject=Portfolio%20Opportunity" className="contact-link"><span className="contact-link-icon">◈</span> Opportunity</a>
            <div className="resume-block">
              <div className="resume-actions">
                <a href="/resume.pdf" download="JASPAL SINGH.pdf" className="contact-link btn-primary" onClick={onResumeClick}>
                  <span>↓</span> {resumeText}
                </a>
                <a href="/resume.pdf" target="_blank" rel="noopener" className="project-link">// view →</a>
              </div>
              <div className="resume-updated">Last updated: June 2025</div>
            </div>
          </div>

          {state.ok ? (
            <div className="form-success">{state.message}</div>
          ) : (
            <form className="contact-form" action={formAction} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={5} required />
              </div>
              <div className="form-error" aria-live="polite">{state.message}</div>
              <SubmitButton />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      {pending ? 'Sending...' : 'Send Message →'}
    </button>
  );
}
