import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, Clock, MapPin, GraduationCap, Wallet } from 'lucide-react';
import { vacancies } from '../data/careers';

export const CareersPage: React.FC = () => (
  <>
    <section className="bg-brand-dark py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">Careers</p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Careers at Renerr Energies</h1>
        <p className="text-xl font-semibold text-brand-accent sm:text-2xl">Build with us. Help shape Africa's energy future.</p>
      </div>
    </section>
    <section className="bg-brand-cream py-12 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 leading-relaxed text-brand-charcoal/90">
          <p>At Renerr Energies, we believe expanding access to reliable electricity requires innovation, technology, research and effective communication.</p>
          <p>We are building a team of motivated individuals who are passionate about contributing to Africa's energy future.</p>
          <p>Explore our current opportunities and discover how you can contribute to our work.</p>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">Current opportunities</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {vacancies.map((vacancy) => (
              <article key={vacancy.slug} className="flex flex-col rounded-3xl border border-brand-dark/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-primary">
                  <BriefcaseBusiness aria-hidden="true" size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark sm:text-2xl">{vacancy.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-charcoal/80">{vacancy.summary}</p>
                <ul className="my-6 grid gap-3 border-y border-brand-dark/10 py-5 text-sm text-brand-charcoal sm:grid-cols-2">
                  <li className="flex items-center gap-2"><BriefcaseBusiness size={17} className="shrink-0 text-brand-primary" /> Internship</li>
                  <li className="flex items-center gap-2"><Clock size={17} className="shrink-0 text-brand-primary" /> Six months</li>
                  <li className="flex items-center gap-2"><MapPin size={17} className="shrink-0 text-brand-primary" /> Remote – Nigeria</li>
                  <li className="flex items-center gap-2"><Wallet size={17} className="shrink-0 text-brand-primary" /> Unpaid</li>
                  <li className="flex items-center gap-2 sm:col-span-2"><GraduationCap size={18} className="shrink-0 text-brand-primary" /> Currently enrolled students only</li>
                </ul>
                <Link
                  to={`/careers/${vacancy.slug}`}
                  aria-label={`View Opportunity: ${vacancy.title}`}
                  className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-xl bg-brand-accent px-5 py-3 text-sm font-bold text-brand-dark hover:bg-[#a6dc70]"
                >
                  View Opportunity <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);
