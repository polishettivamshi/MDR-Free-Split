import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  Clock3,
  Layers,
  QrCode,
  ShieldCheck,
  Smartphone,
  Store,
} from 'lucide-react';
import { SplitPlan } from '../types';
import { PLAN_RETENTION_DAYS } from '../lib/localStore';
import { formatINR } from '../lib/upi';
import { FEATURED_GUIDES } from '../content/guides';
import { HOME_FAQS } from '../content/homeFaqs';
import { SITE_KEYWORDS } from '../../site.config';
import { usePageMeta, useJsonLd } from '../lib/seo';
import { DisclaimerNotice } from './DisclaimerNotice';
import { GuideCard } from './content/GuideCard';
import { PageAdZone } from './PageAdZone';
import { InteractiveMdrCalculator } from './InteractiveMdrCalculator';
import { P2PMMerchantSimulator } from './P2PMMerchantSimulator';

interface LandingPageProps {
  recentPlans: SplitPlan[];
}

const steps = [
  {
    num: '1',
    title: 'Scan Merchant QR',
    desc: 'Point your camera or upload a merchant UPI QR code to pre-fill details.',
    icon: QrCode,
    iconWrap: 'bg-linear-to-br from-brand to-brand-dark text-white shadow-brand/25'
  },
  {
    num: '2',
    title: 'Understand the estimate',
    desc: 'Review the MDR estimate and the assumptions that affect it.',
    icon: Calculator,
    iconWrap: 'bg-linear-to-br from-brand-dark to-accent text-white shadow-brand/25'
  },
  {
    num: '3',
    title: 'Plan the amounts',
    desc: 'Choose installments and confirm any part-payment arrangement with the merchant.',
    icon: Layers,
    iconWrap: 'bg-linear-to-br from-accent to-brand text-white shadow-accent/25'
  },
  {
    num: '4',
    title: 'Pay in your UPI app',
    desc: 'Review the payment details and authorize each payment in your own UPI app.',
    icon: Smartphone,
    iconWrap: 'bg-linear-to-br from-brand to-accent text-white shadow-accent/25'
  }
];

const stats = [
  { value: '0%', label: 'Standard MDR on eligible payments up to ₹2,000' },
  { value: '0', label: 'PINs or card details stored', image: '/assets/08-payment-privacy.webp' },
  { value: 'Free', label: 'Tools and guides, no account needed', image: '/assets/09-free-to-use.webp' },
  { value: '7d', label: 'Local plan retention' }
];

const audiences = [
  {
    title: 'Payers',
    description:
      'Estimate a bill and prepare a clear plan before confirming part-payments with the merchant.',
    icon: Smartphone,
  },
  {
    title: 'Small merchants',
    description:
      'Explore example MDR scenarios, then confirm actual rates and terms with your acquiring bank.',
    icon: Store,
  },
  {
    title: 'UPI learners',
    description:
      'Read plain-language, source-linked guides to MDR, QR safety and payment flows.',
    icon: BookOpen,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ recentPlans }) => {
  usePageMeta({
    title: 'UPI MDR Calculator & Split Payment Planner | MDR Free Split',
    description:
      'Free UPI MDR calculator and split payment planner. Scan a merchant QR, split a bill into installments, estimate the ₹2,000 threshold and open your own UPI app.',
    path: '/',
    keywords: SITE_KEYWORDS,
  });

  useJsonLd('homepage-faq-schema', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in', 'animate-slide-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = document.querySelectorAll('.reveal');
    targets.forEach((t) => observer.observe(t));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Gradient Mesh Background */}
      <div className="gradient-mesh">
        <div className="mesh-blob mesh-blob-1 animate-gradient" />
        <div className="mesh-blob mesh-blob-2 animate-gradient" />
        <div className="mesh-blob mesh-blob-3 animate-gradient" />
        <div className="mesh-blob mesh-blob-4 animate-gradient" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-32 lg:pt-24 lg:pb-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto reveal stagger-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-line text-brand-dark text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-sm shadow-sm animate-fade-in stagger-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
              <span>UPI MDR calculator</span>
            </div>

            <h1 className="text-4xl min-[390px]:text-5xl sm:text-6xl lg:text-7xl font-extrabold text-ink tracking-tight leading-[1.05] mb-6 text-balance animate-fade-in stagger-2">
              Split your UPI payment into{' '}
              <span className="text-brand-gradient">
                planned installments.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-in stagger-3 text-balance">
              Scan any merchant UPI QR code, split the bill into installments, and see where the standard ₹2,000 zero-MDR threshold applies. Open each installment in your own UPI app to pay the merchant directly.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-12 max-w-md sm:max-w-none mx-auto animate-fade-in stagger-4">
              <a
                id="hero-start-split-primary-btn"
                href="/split"
                className="btn-primary min-h-13 w-full px-8 py-4 text-base sm:w-auto"
              >
                <span>Start a Split</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                id="hero-how-it-works-secondary-btn"
                href="#how-it-works-section"
                className="btn-secondary min-h-13 w-full px-8 py-4 text-base sm:w-auto"
              >
                How It Works
              </a>
            </div>

            <figure className="mx-auto mb-8 max-w-4xl overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-brand/10">
              <img
                src="/assets/01-hero.webp"
                alt="Illustration of MDR Free Split tools with a sample QR and a mock successful-payment screen."
                width="822"
                height="315"
                fetchPriority="high"
                className="h-auto w-full"
              />
              <figcaption className="px-4 py-2 text-center text-xs leading-5 text-muted">
                Promotional illustration only. The sample QR and payment
                status are not real; this site does not process or verify payments.
              </figcaption>
            </figure>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm text-muted font-medium animate-fade-in stagger-5">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                <span>Zero PIN or card data stored</span>
              </div>
              <span className="hidden sm:block w-px h-3 bg-line" />
              <span>Local storage only</span>
              <span className="hidden sm:block w-px h-3 bg-line" />
              <span>No account needed</span>
            </div>

            <DisclaimerNotice compact className="mt-8 max-w-2xl mx-auto text-left" />
          </div>

          {/* Interactive Calculator Section */}
          <div id="calculator-section" className="mt-14 sm:mt-18 relative z-10 scroll-mt-24 reveal stagger-3">
            <InteractiveMdrCalculator />
          </div>
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="py-12 border-y border-line/50 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 reveal">
            {stats.map((stat) => (
              <div key={stat.label} className="group p-5 rounded-2xl bg-white border border-line-soft text-center hover:bg-cream hover:border-brand/20 hover:shadow-lg hover:shadow-brand/5 transition-all duration-300">
                {stat.image && (
                  <img
                    src={stat.image}
                    alt=""
                    width="48"
                    height="48"
                    loading="lazy"
                    className="mx-auto mb-2 h-12 w-12 object-contain"
                  />
                )}
                <div className="text-2xl sm:text-3xl font-black text-brand-gradient mb-1">
                  {stat.value}
                </div>
                <p className="text-xs sm:text-sm text-muted font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project purpose and intended audience */}
      <section id="project-purpose" className="scroll-mt-24 border-b border-line/60 bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="order-2 rounded-3xl border border-line bg-white p-3 shadow-sm sm:p-5 lg:order-1">
            <img
              src="/assets/02-our-goal.webp"
              alt="Our goal is to help people make informed UPI payments with clear tools, calculations and guidance."
              width="665"
              height="315"
              loading="lazy"
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="kicker">Why MDR Free Split exists</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Make UPI payment rules easier to understand.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              MDR Free Split was created to explain payment-fee calculations
              and make installment planning easier to review. It brings a free
              calculator, a local split planner and practical guides together,
              so people can understand the numbers before deciding how to pay.
            </p>
            <p className="mt-4 text-xs leading-5 text-muted">
              Estimates are illustrative, not a merchant quote or a way to
              avoid fees. Confirm part-payment arrangements with the merchant;
              payments are reviewed and authorized in your own UPI app.
            </p>
            <a
              href="/about"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              Read our purpose and editorial approach
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="who-can-use-it" className="border-b border-line/60 bg-cream/60 py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <figure className="overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-sm">
            <img
              src="/assets/04-who-can-use-it.webp"
              alt="MDR Free Split is for UPI customers, shopkeepers, small businesses and merchants."
              width="827"
              height="263"
              loading="lazy"
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="px-3 py-2 text-center text-xs leading-5 text-muted">
              Illustrative examples of the people this educational tool is designed to help.
            </figcaption>
          </figure>
          <div>
            <div className="kicker">Who can use MDR Free Split?</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Useful for people who want to understand the numbers first.
            </h2>
            <div className="mt-5 space-y-3">
              {audiences.map((audience) => {
                const Icon = audience.icon;
                return (
                  <div
                    key={audience.title}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-ink">{audience.title}</h3>
                      <p className="mt-0.5 text-xs leading-5 text-muted">
                        {audience.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Plans Section */}
      {recentPlans.length > 0 && (
        <section className="border-b border-line/50 bg-cream py-8 sm:py-10 reveal">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                  <Clock3 className="h-3 w-3" />
                  Saved in this browser for {PLAN_RETENTION_DAYS} days
                </div>
                <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  Continue a split plan
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Plans clear automatically after {PLAN_RETENTION_DAYS} days.
                </p>
              </div>
              <a
                href="/split"
                className="btn-secondary min-h-11 self-start px-4 text-xs sm:self-auto"
              >
                <span>New split</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {recentPlans.map((plan) => {
                const created = new Date(plan.createdAt);
                const dateLabel = Number.isNaN(created.getTime())
                  ? 'Saved plan'
                  : created.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
                const installmentCount = plan.items?.length || plan.numberOfPayments;

                return (
                  <a
                    key={plan.id}
                    href={`/plan/${encodeURIComponent(plan.publicId || plan.id)}`}
                    className="group flex min-h-24 w-full items-start gap-3 rounded-2xl border border-line bg-white p-4 text-left transition-all duration-200 hover:border-brand/25 hover:bg-cream hover:shadow-md"
                    aria-label={`Open split plan for ${plan.merchantName || 'merchant'}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
                      <Store className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-ink group-hover:text-brand">
                            {plan.merchantName || 'Merchant'}
                          </h3>
                          <p className="mt-0.5 text-[10px] font-medium text-muted">
                            {dateLabel} · {installmentCount} {installmentCount === 1 ? 'installment' : 'installments'}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-black text-ink">{formatINR(plan.totalAmount)}</span>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-brand">
                        Open plan
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      <section id="how-it-works-section" className="scroll-mt-16 py-20 lg:py-32 bg-cream reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-head reveal stagger-1">
            <div className="kicker">Simple 4-Step Flow</div>
            <h2 className="">Split Your Payment in Minutes</h2>
            <p>Understand the estimate, plan your amounts, and authorize payment in your own UPI app.</p>
          </div>

          <figure className="mx-auto mb-10 max-w-5xl overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-sm reveal stagger-2">
            <img
              src="/assets/05-how-it-works.webp"
              alt="Four steps: scan a merchant QR, calculate an estimate, plan split payments, and pay through UPI."
              width="853"
              height="243"
              loading="lazy"
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="px-3 py-2 text-center text-xs leading-5 text-muted">
              Illustrative workflow only. Confirm part-payment terms with the
              merchant; splitting does not guarantee a different MDR outcome.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 reveal stagger-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="group relative p-8 rounded-3xl bg-white border border-line shadow-sm hover:border-brand-200 hover:shadow-xl hover:shadow-brand-soft/50 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-t from-brand-soft/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 ${step.iconWrap}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-black text-ink/5">0{step.num}</span>
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-3 group-hover:text-brand transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-6">{step.desc}</p>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Next step</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="border-y border-line/60 bg-brand-soft/40 py-16 lg:py-24 reveal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl reveal stagger-1">
              <div className="kicker">
                <img
                  src="/assets/10-upi-knowledge-centre.webp"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                  className="h-7 w-7 object-contain"
                />
                From the guide library
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Understand the rules behind the split
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Source-linked explanations of the 2026 MDR framework, merchant
                QR safety and installment planning.
              </p>
            </div>
            <a
              href="/guides"
              className="btn-secondary min-h-11 self-start px-4 text-xs sm:self-auto"
            >
              <BookOpen className="h-4 w-4" />
              <span>Browse all guides</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 reveal stagger-2">
            {FEATURED_GUIDES.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-muted">
            Written and maintained by Vamshi Polishetti. Read our{' '}
            <a
              href="/about"
              className="font-semibold text-brand-dark underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
            >
              editorial approach
            </a>
            .
          </p>
        </div>
      </section>

      {/* MDR essentials and content-adjacent ad area */}
      <section className="border-b border-line/60 bg-cream py-16 lg:py-20 reveal">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <div className="reveal stagger-1">
              <div className="kicker">MDR essentials</div>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                What the ₹2,000 threshold means for a merchant payment
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                The notified 2026 UPI framework uses a per-transaction threshold
                for standard person-to-merchant payments. At or below ₹2,000, the
                base MDR is zero. Above ₹2,000, the standard rate is 0.4%, capped
                at ₹300 per transaction from ₹75,000. GST, the merchant’s category
                and provider terms can change the final amount.
              </p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                NPCI has said implementation on select P2M transactions will begin
                after Diwali at a date to be notified separately. Splitting a bill
                creates separate UPI payment instructions; it does not change the
                merchant’s classification or guarantee a particular MDR outcome.
                Confirm any part-payment arrangement with the merchant.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                <a
                  href="/guides/upi-mdr-in-2026"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
                >
                  Read the 2026 MDR guide
                </a>
                <a
                  href="/guides/how-to-split-upi-payment"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
                >
                  How split planning works
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-line bg-white p-5 sm:p-6 reveal stagger-2">
              <h3 className="text-sm font-black uppercase tracking-wider text-ink">
                Quick check
              </h3>
              <dl className="mt-4 space-y-3">
                <div className="flex items-start justify-between gap-3 border-b border-line/70 pb-3">
                  <dt className="text-xs font-medium text-muted">₹2,000 or less</dt>
                  <dd className="shrink-0 text-xs font-black text-green-700">0% base MDR</dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-line/70 pb-3">
                  <dt className="text-xs font-medium text-muted">Above ₹2,000</dt>
                  <dd className="shrink-0 text-xs font-black text-ink">0.4% standard</dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-line/70 pb-3">
                  <dt className="text-xs font-medium text-muted">₹75,000 or more</dt>
                  <dd className="shrink-0 text-xs font-black text-ink">₹300 cap</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-xs font-medium text-muted">Who pays MDR</dt>
                  <dd className="shrink-0 text-xs font-black text-ink">Merchant</dd>
                </div>
              </dl>
              <p className="mt-4 text-[11px] leading-5 text-muted">
                Estimates only. Category rates, GST and provider fees may differ.
                P2P transfers remain free.
              </p>
            </aside>
          </div>

          <figure className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-line bg-cream/60 p-3 sm:p-5">
            <img
              src="/assets/06-split-payment-example.webp"
              alt="Illustrative ₹6,000 bill planned as three ₹2,000 UPI payments; confirm part-payment terms with the merchant."
              width="635"
              height="243"
              loading="lazy"
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="mt-3 text-center text-xs leading-5 text-muted">
              Example for explanation only. A merchant may set their own
              part-payment terms, and splitting does not guarantee a different
              fee or merchant classification.
            </figcaption>
          </figure>

          <PageAdZone page="home" slot="home" className="mt-8" />
        </div>
      </section>

      {/* Small Merchant P2PM Simulator Section */}
      <section id="p2pm-tool" className="py-16 lg:py-24 bg-cream/60 border-b border-line/60 scroll-mt-20 reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <P2PMMerchantSimulator />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-cream border-t border-line/50 reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-head reveal stagger-1">
            <div className="kicker">Frequently Asked Questions</div>
            <h2 className="">Everything You Need to Know</h2>
            <p>Common questions about MDR Free Split and UPI payment splitting.</p>
          </div>

          <div className="space-y-3 reveal stagger-2 max-w-3xl mx-auto">
            {HOME_FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`group relative bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-brand/25 shadow-lg shadow-brand/5'
                      : 'border-line hover:border-brand/20 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full min-h-12 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-sm sm:text-base font-bold text-ink transition-all duration-200"
                  >
                    <span className="flex items-center gap-3">
                      <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                        isOpen ? 'bg-ink text-white' : 'bg-brand-soft text-brand'
                      }`}>
                        {index + 1}
                      </span>
                      {faq.q}
                    </span>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-90 text-brand' : 'text-muted-soft'}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-line-soft">
                      <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-20 lg:py-28 reveal stagger-1 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative overflow-hidden rounded-4xl sm:rounded-[2.5rem] bg-ink border border-white/10 px-6 py-14 sm:px-12 sm:py-20 text-center shadow-[0_40px_100px_-50px_rgba(17,20,57,0.65)]">
            <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/70 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Plan first. Pay in your UPI app.
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight text-balance">
                Ready to split your first{' '}
                <span className="text-brand-gradient-light">UPI payment?</span>
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed text-balance">
                Create your installment plan in seconds and see the standard MDR arithmetic for each payment. Nothing is charged on this site.
              </p>
              <a
                href="/split"
                className="btn-primary px-8 py-3.5 text-base min-h-13"
              >
                Start a Split Now
                <ChevronRight className="w-4 h-4" />
              </a>
              <p className="mt-5 text-[11px] font-medium text-white/35">
                Independent calculator and planner · Your PIN is never stored
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
