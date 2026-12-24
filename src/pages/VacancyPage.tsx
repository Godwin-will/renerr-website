import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { applicationEmailLink, careersEmail, vacancies } from '../data/careers';
import { NotFoundPage } from './NotFoundPage';

const TextSection: React.FC<{ title: string; paragraphs: string[] }> = ({ title, paragraphs }) => (
  <section className="space-y-3">
    <h2 className="text-2xl font-extrabold tracking-tight text-brand-dark">{title}</h2>
    {paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-brand-charcoal/90">{paragraph}</p>)}
  </section>
);

const ListSection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <section className="space-y-3">
    <h2 className="text-2xl font-extrabold tracking-tight text-brand-dark">{title}</h2>
    <ul className="list-disc space-y-2 pl-6 leading-relaxed text-brand-charcoal/90 marker:text-brand-primary">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  </section>
);

export const VacancyPage: React.FC = () => {
  const { slug } = useParams();
  const vacancy = vacancies.find((item) => item.slug === slug);
  if (!vacancy) return <NotFoundPage />;

  return (
    <>
      <section className="bg-brand-dark py-12 text-white sm:py-16">
        <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6 lg:px-8">
          <Link to="/careers" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> All careers
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">Internship opportunity</p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{vacancy.title}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-300">{vacancy.summary}</p>
          <a href="#how-to-apply" className="inline-flex rounded-xl bg-brand-accent px-5 py-3 text-sm font-bold text-brand-dark hover:bg-[#a6dc70]">
            How to Apply
          </a>
        </div>
      </section>
      <div className="bg-brand-cream py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <dl className="grid gap-4 rounded-3xl border border-brand-dark/10 bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Employment type', 'Internship'],
              ['Duration', 'Six months'],
              ['Location', 'Remote – Nigeria'],
              ['Compensation', 'Unpaid'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">{label}</dt>
                <dd className="mt-1 font-semibold text-brand-dark">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-10 rounded-3xl border border-brand-dark/10 bg-white p-6 shadow-sm sm:p-10">
            <TextSection title="About Renerr Energies" paragraphs={vacancy.about} />
            <TextSection title="Role overview" paragraphs={vacancy.overview} />
            <ListSection title="Key responsibilities" items={vacancy.responsibilities} />
            <ListSection title="Required qualifications and skills" items={vacancy.required} />
            <ListSection title="Additional skills that would be an advantage" items={vacancy.additional} />
            <ListSection title="What the intern will gain" items={vacancy.benefits} />
            <section className="space-y-3 border-t border-brand-dark/10 pt-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-dark">Internship conditions</h2>
              <p className="leading-relaxed text-brand-charcoal/90"><strong>Duration</strong> Six months. <strong>Location</strong> Remote – Nigeria. <strong>Working arrangement</strong> Flexible.</p>
              <p className="leading-relaxed text-brand-charcoal/90">This is a remote internship with flexible working arrangements. Interns will agree on their weekly availability with the team and work towards clearly defined tasks, milestones and deliverables.</p>
              <p className="leading-relaxed text-brand-charcoal/90">We value consistency, communication, accountability and results rather than rigid daily working hours.</p>
              <p className="rounded-xl bg-brand-light p-4 font-semibold text-brand-dark">This is an unpaid internship. No salary or stipend is provided.</p>
              <h3 className="text-lg font-bold text-brand-dark">Eligibility</h3>
              <p className="leading-relaxed text-brand-charcoal/90">Applicants must currently be enrolled in a recognised university or other recognised higher-education institution. Recent graduates who are no longer enrolled are not eligible.</p>
            </section>
            <section id="how-to-apply" className="scroll-mt-28 space-y-4 border-t border-brand-dark/10 pt-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-dark">How to Apply</h2>
              <p className="leading-relaxed text-brand-charcoal/90">
                Interested and eligible applicants should submit their application by email to{' '}
                <a className="break-all font-semibold text-brand-primary underline" href={`mailto:${careersEmail}`}>{careersEmail}</a>.
              </p>
              <p className="font-semibold text-brand-dark">Your application should include</p>
              <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-brand-charcoal/90 marker:font-semibold marker:text-brand-primary">
                {vacancy.applicationItems.map((item) => <li key={item}>{item}</li>)}
              </ol>
              <p className="text-sm text-brand-charcoal"><strong>Email subject</strong> Application – {vacancy.title} – [Your Full Name]</p>
              <p className="text-sm text-brand-muted">Edit the email template and attach your CV, cover letter and enrolment evidence before sending. You can also email {careersEmail} manually if your email app does not open.</p>
              <a href={applicationEmailLink(vacancy.title)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 py-3 font-bold text-brand-dark hover:bg-[#a6dc70]">
                <Mail size={18} aria-hidden="true" /> Apply via Email
              </a>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};
