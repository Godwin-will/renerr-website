import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sun } from 'lucide-react';
import { submitNetlifyForm } from '../utils/netlifyForms';

type Interest = 'investor' | 'energy-user' | 'partner';
type Errors = Record<string, string>;
type Project = {
  id: string;
  title: string;
  location: string;
  sector: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  description: string;
  solution: string;
  capacity: string;
  model: string;
  highlights: string[];
  rationale: string;
  revenue: string;
  extra: string;
};

const projects: Project[] = [
  {
    id: 'agbara',
    title: 'Agbara Industrial Solar & Storage Project',
    location: 'Agbara Industrial Estate, Ado-Odo/Ota, Ogun State, Nigeria',
    sector: 'Commercial and Industrial Energy',
    image: '/images/agbara-industrial-solar-illustrative.jpg',
    imageAlt: 'Aerial view of an industrial warehouse with rooftop solar panels; illustrative, not Agbara Estate.',
    imageCredit: 'Illustrative photograph, not the proposed project site. Photo by Bernd Dittrich on Unsplash.',
    description: 'A concept for a solar and storage system serving a selected industrial facility in Agbara, sized around that customer’s measured electricity demand.',
    solution: 'Solar PV with battery storage, with grid and/or generator backup subject to engineering assessment.',
    capacity: 'Solar PV: 150–300 kWp · Battery: 200–500 kWh',
    model: 'Potential long-term energy-as-a-service arrangement or Power Purchase Agreement with a selected customer, subject to legal, regulatory and commercial review.',
    highlights: ['Industrial energy infrastructure', 'Solar PV and battery storage', 'Commercial energy services'],
    rationale: 'Industrial customers need substantial, consistent power. Supplying part of that demand with solar and storage may reduce diesel use and improve operational reliability.',
    revenue: 'Potential recurring contracted payments for electricity or energy services, if a customer and commercial agreement are secured.',
    extra: 'A rooftop installation would depend on structural suitability, available area, access, ownership arrangements and customer demand assessment.',
  },
  {
    id: 'epe',
    title: 'Epe Solar-Powered Fisheries Cold-Chain Hub',
    location: 'Oluwo Modern Fish Market, Epe, Lagos State, Nigeria',
    sector: 'Fisheries, Cold Chain and Productive-Use Energy',
    image: '/images/epe-fisheries-cold-chain-illustrative.jpg',
    imageAlt: 'Fish buyers and sellers at an African fish market in Dar es Salaam, Tanzania; illustrative, not the Epe market.',
    imageCredit: 'Illustrative photograph of another African fish market, not Oluwo Modern Fish Market. Photo by Nichika Sakurai on Unsplash.',
    description: 'A concept for reliable cooling and fish-handling services for traders and processors around Epe’s established fisheries and seafood trade.',
    solution: 'Solar PV, battery storage, modular cold rooms, ice-making and refrigeration equipment, plus supporting electrical and monitoring systems.',
    capacity: 'Solar PV: 75–125 kWp · Battery: 150–300 kWh',
    model: 'A project company or operating partner could manage the cold-chain facilities and charge for services, subject to demand and operating assessments.',
    highlights: ['Solar-powered cold storage', 'Ice production and fish preservation', 'Productive-use energy infrastructure'],
    rationale: 'Reliable cooling could help fish traders preserve products longer, reduce spoilage and serve wider markets.',
    revenue: 'Potential service revenues from cold-storage rental, ice sales, fish handling and preservation, subject to validation.',
    extra: 'System sizing depends on a detailed refrigeration load assessment, daily fish-throughput study and commercial demand assessment.',
  },
  {
    id: 'dawanau',
    title: 'Dawanau Solar-Powered Grain Processing & Storage Hub',
    location: 'Dawanau International Grains Market, Kano State, Nigeria',
    sector: 'Agriculture, Agro-processing and Productive-Use Energy',
    image: '/images/dawanau-grain-market-illustrative.jpg',
    imageAlt: 'A grain vendor at Bodija Market in Ibadan, Nigeria; illustrative, not Dawanau Market.',
    imageCredit: 'Illustrative Nigerian grain-market photograph from Bodija Market, Ibadan, not Dawanau. Photo by Tunde Buremo on Unsplash.',
    description: 'A concept for a dedicated energy and productive-use facility supporting grain processing and storage activities within the Dawanau market area.',
    solution: 'Solar PV and battery storage, with grid and/or generator backup, three-phase supply and energy management, subject to site assessment.',
    capacity: 'Solar PV: 100–200 kWp · Battery: 150–300 kWh',
    model: 'A dedicated facility developed with a market operator, warehouse owner, merchant association or agro-processing business.',
    highlights: ['Solar-powered agro-processing', 'Grain handling and storage', 'Productive-use energy infrastructure'],
    rationale: 'Reliable power for cleaning, milling, weighing, packaging and warehouse operations could support businesses in a major grain-trading hub.',
    revenue: 'Potential revenues from processing, packaging, warehousing and related services, subject to validation.',
    extra: 'The initial concept focuses on a dedicated anchor facility or controlled shared-use arrangement. Any wider electricity distribution would require a separate regulatory assessment and applicable approvals.',
  },
];

const projectOptions = [
  ...projects.map((project) => project.title),
  'General interest / Open to different projects',
];
const roles: Record<Interest, string> = {
  investor: 'Interested in financing future energy projects',
  'energy-user': 'Need a reliable energy solution',
  partner: 'Interested in partnering with Renerr',
};
const inputClass = 'mt-1 w-full rounded-xl border border-brand-dark/15 bg-brand-cream/40 px-4 py-3 text-sm text-brand-dark focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20';

export const EnergyProjectsPage: React.FC = () => {
  const [interest, setInterest] = useState<Interest>('investor');
  const [projectChoice, setProjectChoice] = useState(projectOptions[projectOptions.length - 1]);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const enquireAbout = (projectId: string) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;
    setProjectChoice(project.title);
    document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const next: Errors = {};
    ['full_name', 'email', 'phone'].forEach((key) => { if (!String(form.get(key) || '').trim()) next[key] = 'This field is required.'; });
    const email = String(form.get('email') || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    const phone = String(form.get('phone') || '').trim();
    if (phone && !/^[+()\d\s-]{7,25}$/.test(phone)) next.phone = 'Enter a valid phone or WhatsApp number.';
    if (interest === 'investor') {
      if (!String(form.get('country') || '').trim()) next.country = 'This field is required.';
      if (!form.get('project_interest')) next.project_interest = 'Choose an area of interest.';
    }
    if (interest === 'energy-user') {
      ['state', 'city', 'energy_user_type', 'energy_challenge'].forEach((key) => { if (!String(form.get(key) || '').trim()) next[key] = 'This field is required.'; });
    }
    if (interest === 'partner') {
      ['country', 'partnership_location', 'collaboration_area', 'partnership_description'].forEach((key) => { if (!String(form.get(key) || '').trim()) next[key] = 'This field is required.'; });
    }
    if (form.get('privacy_consent') !== 'on') next.privacy_consent = 'Please provide consent before submitting.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const values: Record<string, string> = {
      interest_type: roles[interest],
      project_choice: String(form.get('project_choice') || projectChoice),
      full_name: String(form.get('full_name') || '').trim(),
      email,
      phone,
      country: String(form.get('country') || '').trim(),
      city: String(form.get('city') || '').trim(),
      additional_message: interest === 'investor' ? String(form.get('additional_message') || '').trim() : '',
      project_interest: String(form.get('project_interest') || ''),
      state: String(form.get('state') || '').trim(),
      business_name: String(form.get('business_name') || '').trim(),
      energy_user_type: String(form.get('energy_user_type') || ''),
      energy_challenge: String(form.get('energy_challenge') || '').trim(),
      energy_requirement: String(form.get('energy_requirement') || '').trim(),
      organisation_name: String(form.get('organisation_name') || '').trim(),
      partnership_location: String(form.get('partnership_location') || '').trim(),
      collaboration_area: String(form.get('collaboration_area') || ''),
      partnership_description: String(form.get('partnership_description') || '').trim(),
      privacy_consent: 'yes',
    };
    setBusy(true);
    setError('');
    try {
      await submitNetlifyForm('energy-project-interest', values);
      setSubmitted(true);
      element.reset();
      setErrors({});
    } catch {
      setError('We could not submit your interest just now. Please try again. If the problem continues, contact notifications@renerrenergies.com.');
    } finally {
      setBusy(false);
    }
  };

  const field = (label: string, name: string, options: { required?: boolean; type?: string; placeholder?: string; optional?: boolean } = {}) => <label key={name} className="block text-xs font-bold uppercase tracking-wider text-brand-dark">{label} {options.required && <span className="text-red-600">*</span>}{options.optional && <span className="font-medium normal-case tracking-normal text-brand-muted"> (optional)</span>}<input name={name} type={options.type || 'text'} required={options.required} placeholder={options.placeholder} aria-invalid={Boolean(errors[name])} className={`${inputClass} ${errors[name] ? 'border-red-500' : ''}`}/>{errors[name] && <span role="alert" className="mt-1 block font-medium normal-case tracking-normal text-red-700">{errors[name]}</span>}</label>;
  const select = (label: string, name: string, options: string[], required = true) => <label key={name} className="block text-xs font-bold uppercase tracking-wider text-brand-dark">{label} {required && <span className="text-red-600">*</span>}<select name={name} defaultValue="" required={required} aria-invalid={Boolean(errors[name])} className={`${inputClass} ${errors[name] ? 'border-red-500' : ''}`}><option value="" disabled>Select an option</option>{options.map((option) => <option key={option}>{option}</option>)}</select>{errors[name] && <span role="alert" className="mt-1 block font-medium normal-case tracking-normal text-red-700">{errors[name]}</span>}</label>;
  const area = (label: string, name: string, required = true) => <label key={name} className="block text-xs font-bold uppercase tracking-wider text-brand-dark">{label} {required ? <span className="text-red-600">*</span> : <span className="font-medium normal-case tracking-normal text-brand-muted"> (optional)</span>}<textarea name={name} rows={3} maxLength={3000} required={required} aria-invalid={Boolean(errors[name])} className={`${inputClass} ${errors[name] ? 'border-red-500' : ''}`}/>{errors[name] && <span role="alert" className="mt-1 block font-medium normal-case tracking-normal text-red-700">{errors[name]}</span>}</label>;

  return <div>
    <section className="bg-brand-dark py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-5 inline-flex rounded-full border border-brand-accent/30 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-accent">Project Pipeline <span className="mx-2 text-white/40">|</span> Nigeria</p>
        <h1 className="max-w-4xl text-3xl font-extrabold sm:text-4xl md:text-5xl">Explore Energy Projects</h1>
        <p className="mt-5 max-w-4xl text-base leading-relaxed text-gray-300 sm:text-lg">Discover energy infrastructure projects that aim to expand access to reliable electricity, strengthen local businesses and create opportunities for diaspora participation.</p>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-gray-300 sm:text-base">At Renerr, we identify energy needs, develop viable projects and connect them with investment capital and trusted technical expertise. We are building a pipeline of projects across underserved communities, commercial centres and productive economic sectors, starting with Nigeria.</p>
        <a href="#project-opportunities" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-accent px-5 py-3 text-sm font-bold text-brand-dark transition-colors hover:bg-[#a6dc70]">View Project Concepts <ArrowRight size={16}/></a>
      </div>
    </section>

    <section id="project-opportunities" className="scroll-mt-20 bg-brand-cream py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-primary">Preliminary opportunities</p>
          <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">Projects Under Development</h2>
          <p className="text-sm leading-relaxed text-brand-muted sm:text-base">Explore some of the energy infrastructure opportunities we are currently developing. Each project is based on an identified economic activity or energy need and will undergo further technical, commercial and regulatory assessment before implementation.</p>
        </div>
        <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} onEnquire={enquireAbout}/>) }
        </div>
        <ProjectDisclaimer />
      </div>
    </section>

    <section id="interest-form" className="scroll-mt-20 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProjectDisclaimer compact />
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-primary">Expression of interest</p>
          <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">Register Your Interest in Renerr Energy Projects</h2>
          <p className="text-sm leading-relaxed text-brand-muted">Choose how you would like to engage. Project-specific enquiries are welcome, and the selection below can be changed at any time.</p>
        </div>
        <div className="lg:col-span-8"><div className="rounded-3xl border border-brand-dark/10 bg-white p-5 shadow-sm sm:p-8">
          {submitted ? <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-900"><h3 className="font-bold">Thank you for your interest in Renerr Energies.</h3><p className="mt-1">We have received your details and will contact you as relevant energy projects and partnership opportunities become available.</p>{interest === 'investor' && <p className="mt-2">This expression of interest is not an investment commitment and does not guarantee an investment opportunity.</p>}</div> : <form name="energy-project-interest" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} noValidate className="space-y-5">
            <input type="hidden" name="form-name" value="energy-project-interest"/><input type="hidden" name="bot-field" value=""/><input type="hidden" name="interest_type" value={roles[interest]}/>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">Which project are you interested in? <span className="font-medium normal-case tracking-normal text-brand-muted">(optional)</span><select name="project_choice" value={projectChoice} onChange={(event) => setProjectChoice(event.target.value)} className={inputClass}>{projectOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">How would you like to engage with Renerr? <span className="text-red-600">*</span><select aria-label="How would you like to engage with Renerr?" value={interest} onChange={(event) => { setInterest(event.target.value as Interest); setErrors({}); setError(''); }} className={inputClass}><option value="investor">I am interested in financing future energy projects</option><option value="energy-user">I need a reliable energy solution for my home, business or community</option><option value="partner">I am interested in partnering with Renerr</option></select></label>
            <div className="grid gap-4 sm:grid-cols-2">{field('Full name', 'full_name', { required: true })}{field('Email address', 'email', { required: true, type: 'email' })}{field('Phone / WhatsApp number', 'phone', { required: true, type: 'tel', placeholder: 'Include country code if outside Nigeria' })}
              {interest === 'investor' && <>{field('Country of residence', 'country', { required: true })}{field('City of residence', 'city', { optional: true })}</>}
              {interest === 'energy-user' && <>{field('State', 'state', { required: true })}{field('City or Local Government Area', 'city', { required: true })}{field('Organisation or business name', 'business_name', { optional: true })}{select('Type of energy user', 'energy_user_type', ['Household', 'Small business', 'Medium or large business', 'Community', 'School or educational institution', 'Healthcare institution', 'Other'])}</>}
              {interest === 'partner' && <>{field('Organisation or company name', 'organisation_name', { optional: true })}{field('Country', 'country', { required: true })}{field('City, state or region', 'partnership_location', { required: true })}{select('Area of potential collaboration', 'collaboration_area', ['Project development', 'Technical delivery', 'Technology', 'Research and policy', 'Community engagement', 'Financing', 'Other'])}</>}
            </div>
            {interest === 'investor' && <>{select('Preferred area of interest', 'project_interest', ['Residential energy projects', 'Commercial energy projects', 'Community energy projects', 'Institutional energy projects', 'Open to different project types'])}{area('Message or additional information', 'additional_message', false)}</>}
            {interest === 'energy-user' && <>{area('Describe your electricity challenges or energy requirements', 'energy_challenge')}{field('Estimated energy requirement or preferred system capacity', 'energy_requirement', { optional: true, placeholder: 'Optional' })}</>}
            {interest === 'partner' && area('Brief description of the proposed partnership', 'partnership_description')}
            <div><label className="flex items-start gap-2 text-xs leading-relaxed text-brand-muted"><input type="checkbox" name="privacy_consent" required aria-invalid={Boolean(errors.privacy_consent)} className="mt-0.5 accent-brand-primary"/><span>By submitting this form, you agree that Renerr Energies may contact you regarding your enquiry and relevant services or opportunities. Your information will be handled in accordance with our <Link to="/privacy" className="font-semibold text-brand-primary underline">Privacy Policy</Link>. <span className="text-red-600">*</span></span></label>{errors.privacy_consent && <p role="alert" className="mt-1 text-xs text-red-700">{errors.privacy_consent}</p>}</div>
            {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-xl bg-brand-dark px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-primary disabled:cursor-wait disabled:opacity-60">{busy ? 'Submitting…' : 'Submit Expression of Interest'}</button>
          </form>}</div></div>
        </div>
      </div>
    </section>
  </div>;
};

const ProjectCard: React.FC<{ project: Project; onEnquire: (projectId: string) => void }> = ({ project, onEnquire }) => <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-dark/10 bg-white shadow-sm transition-shadow hover:shadow-md">
  <div className="relative aspect-[16/9] overflow-hidden bg-brand-light"><img src={project.image} alt={project.imageAlt} loading="lazy" width="1200" height="800" className="h-full w-full object-cover"/><span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-[11px] font-bold text-brand-dark shadow-sm">Early-stage concept</span></div>
  <div className="flex flex-1 flex-col p-5 sm:p-6">
    <p className="text-[11px] font-semibold leading-relaxed text-brand-muted">{project.imageCredit}</p>
    <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-brand-muted"><MapPin size={15} className="mt-0.5 shrink-0 text-brand-primary"/>{project.location}</p>
    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-brand-primary">{project.sector}</p>
    <h3 className="mt-2 text-xl font-extrabold leading-snug text-brand-dark">{project.title}</h3>
    <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/80">{project.description}</p>
    <div className="mt-4 space-y-3 border-t border-brand-dark/10 pt-4 text-sm">
      <p><span className="font-bold text-brand-dark">Proposed solution: </span><span className="text-brand-charcoal/80">{project.solution}</span></p>
      <p className="flex items-start gap-2"><Sun size={15} className="mt-0.5 shrink-0 text-brand-primary"/><span><span className="font-bold text-brand-dark">Indicative capacity: </span><span className="text-brand-charcoal/80">{project.capacity}</span></span></p>
      <p><span className="font-bold text-brand-dark">Potential model: </span><span className="text-brand-charcoal/80">{project.model}</span></p>
    </div>
    <ul className="mt-4 flex flex-wrap gap-2">{project.highlights.map((highlight) => <li key={highlight} className="rounded-full bg-brand-light px-3 py-1.5 text-[11px] font-semibold text-brand-dark">{highlight}</li>)}</ul>
    <details className="mt-4 border-t border-brand-dark/10 pt-3 text-sm text-brand-charcoal/80">
      <summary className="cursor-pointer rounded-md py-1 font-semibold text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/40">More about this concept</summary>
      <div className="space-y-3 pb-2 pt-3 leading-relaxed"><p><strong className="text-brand-dark">Commercial rationale: </strong>{project.rationale}</p><p><strong className="text-brand-dark">Potential revenue: </strong>{project.revenue}</p><p>{project.extra}</p></div>
    </details>
    <button type="button" onClick={() => onEnquire(project.id)} className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-dark px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2">Enquire About This Project <ArrowRight size={16}/></button>
  </div>
</article>;

const ProjectDisclaimer: React.FC<{ compact?: boolean }> = ({ compact = false }) => <aside className={`rounded-2xl border border-brand-dark/10 bg-brand-cream text-brand-charcoal/80 ${compact ? 'p-4 text-xs leading-relaxed' : 'mt-8 p-5 text-sm leading-relaxed sm:p-6'}`}>
  <h3 className={`font-bold text-brand-dark ${compact ? 'mb-1' : 'mb-2'}`}>Important Project Information</h3>
  <p>The projects presented on this page are preliminary development concepts based on publicly available geographic and sector information. They are not yet completed, commissioned or confirmed investment opportunities. The locations identify target areas for project development and do not imply that specific sites, host customers, land rights or commercial agreements have been secured.</p>
  <p className="mt-2">All indicative system capacities are preliminary estimates and remain subject to site assessments, technical feasibility studies, electricity demand analysis, stakeholder agreements, financial due diligence and applicable regulatory approvals.</p>
  <p className="mt-2">Submitting an expression of interest does not constitute an investment commitment or guarantee an investment opportunity. Renerr does not accept investment funds through this website.</p>
</aside>;
