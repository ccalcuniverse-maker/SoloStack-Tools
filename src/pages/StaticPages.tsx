import React from 'react';
import {
  Breadcrumbs,
  Button,
  Callout,
  Card,
  EditorialNextSteps,
  PricesCheckedChip,
} from '../components/ui';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  formatUsDate,
  getAffiliateTools,
  getLatestVerifiedDate,
  getReviewedTools,
} from '../lib/tools';

interface StaticPageProps {
  onNavigate?: (href: string) => void;
}

export const AboutPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  const comparisons = getReviewedComparisonPairs();
  const tools = getReviewedTools();

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'About & Methodology', path: '/about' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">About SoloStack Tools & Our Methodology</h1>
          <p className="type-body">
            SoloStack Tools is an independent, US-focused software comparison guide built for
            freelancers, consultants, and one-person businesses.
          </p>
        </div>
      </header>

      <Card padding="lg" className="space-y-6">
        <section id="methodology" className="space-y-2 reading-measure">
          <h2 className="type-h2">Evaluation Methodology</h2>
          <p className="type-body">
            Every comparison and shortlist follows four strict rules to protect solo buyers from
            hidden fees, enterprise upsells, and inflated scoring.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h3 className="type-h3">1. How we check US pricing</h3>
          <p className="type-body">
            Every product listing in our catalog comes from a single structured dataset verified
            against public US vendor pricing pages. We highlight both monthly and annual single-seat
            rates, free tier limits or trial windows, and sharp enterprise price jumps (for example,
            automated workflow tiers that exceed typical solo budgets). Every page displays a clear{' '}
            <code className="font-mono text-xs text-[var(--color-text)]">Prices checked</code> date.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h3 className="type-h3">2. Why we never use arbitrary 1–100 ratings</h3>
          <p className="type-body">
            A single blended score hides what matters to a solo operator. A freelance copywriter
            needs different features than a technical consultant billing hourly retainers. Instead of
            inventing star ratings or scoreboards, every comparison opens with a plain-English
            verdict and explicit &ldquo;Who it suits&rdquo; and &ldquo;Skip if&rdquo; criteria.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h3 className="type-h3">3. Dedicated space for first-hand testing notes</h3>
          <p className="type-body">
            We separate verified vendor facts from hands-on commentary. Each review and comparison
            includes a clearly labeled &ldquo;Our testing notes&rdquo; section reserved exclusively
            for real trial observations and original screenshots—never filler text.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h3 className="type-h3">4. Zero visitor tracking or gated forms</h3>
          <p className="type-body">
            You never need to create an account, enter an email address, or accept advertising
            cookies to read any guide or run the interactive comparison tool.
          </p>
        </section>
      </Card>

      <EditorialNextSteps
        relatedHeading="Reviewed Comparisons Using This Methodology"
        relatedItems={comparisons.slice(0, 3).map((pair) => ({
          href: `/compare/${pair.slug}`,
          title: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
          meta: `${pair.toolA.monthlyPrice} vs. ${pair.toolB.monthlyPrice}`,
        }))}
        alternativesHeading="Reviewed Solo Tools"
        alternatives={tools.slice(0, 3).map((tool) => ({ tool }))}
        nextRead={{
          href: '/affiliate-disclosure',
          title: 'FTC Affiliate Disclosure Policy',
          summary:
            'Read how sponsored vendor buttons work and why commissions never alter rankings.',
        }}
        onNavigate={onNavigate}
      />
    </article>
  );
};

export const AffiliateDisclosurePage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  const categories = getReviewedCategories();
  const affiliateTools = getAffiliateTools();

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Affiliate Disclosure', path: '/affiliate-disclosure' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Affiliate Disclosure</h1>
        </div>
      </header>

      <Callout tone="info" title="Your price never changes & rankings are never sold">
        If you sign up or buy through an affiliate link, any commission is paid by the software
        company—never by you—and recommendations are never ranked by commission.
      </Callout>

      <Card padding="lg" className="space-y-6">
        <section className="space-y-2 reading-measure">
          <h2 className="type-h3">How commissions work</h2>
          <p className="type-body">
            When SoloStack Tools participates in a software company&apos;s partner program, signing
            up or purchasing through a marked affiliate link may earn SoloStack Tools a commission
            paid directly by that company—not by you as the visitor.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h2 className="type-h3">Your price is not affected</h2>
          <p className="type-body">
            Affiliate relationships never add fees, markups, or surcharges to your checkout total.
            Outbound links send you straight to the vendor&apos;s official website, and SoloStack
            Tools never handles or collects your payment details.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h2 className="type-h3">Recommendations are not ranked by commission</h2>
          <p className="type-body">
            Affiliate eligibility and commission rates never determine which tools appear, how
            comparisons are ordered, which cons are highlighted, or who we recommend skipping a
            product. Tools without an affiliate relationship receive normal official links using{' '}
            <code className="font-mono text-xs text-[var(--color-text)]">rel=&quot;noopener&quot;</code>{' '}
            with no commission wording.
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h2 className="type-h3">How affiliate links are marked on this site</h2>
          <p className="type-body">
            Pages that contain at least one active affiliate link display a short disclosure bar
            above the first &ldquo;Check price&rdquo; button, mark those buttons with{' '}
            <code className="font-mono text-xs text-[var(--color-text)]">
              rel=&quot;sponsored noopener&quot;
            </code>
            , and show the tooltip &ldquo;Affiliate link: the company may pay us a commission. Your
            price is the same.&rdquo;
          </p>
        </section>

        <section className="space-y-2 reading-measure">
          <h2 className="type-h3">Companies we currently have affiliate relationships with</h2>
          {affiliateTools.length > 0 ? (
            <ul className="list-disc pl-5 space-y-1.5 type-body">
              {affiliateTools.map((tool) => (
                <li key={tool.slug}>
                  <strong className="font-semibold text-[var(--color-text)]">{tool.name}</strong> (
                  {tool.officialUrl.replace(/^https?:\/\//, '')})
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-body">
              None currently active. Every outbound &ldquo;Check price&rdquo; link on SoloStack
              Tools currently points directly to each company&apos;s official website using{' '}
              <code className="font-mono text-xs text-[var(--color-text)]">
                rel=&quot;noopener&quot;
              </code>
              .
            </p>
          )}
        </section>
      </Card>

      <EditorialNextSteps
        relatedHeading="Company & Policy Pages"
        relatedItems={[
          { href: '/about#methodology', title: 'About & Methodology' },
          { href: '/privacy', title: 'Privacy Policy' },
          { href: '/terms', title: 'Terms of Use' },
        ]}
        alternativesHeading="Explore Reviewed Categories"
        alternatives={[]}
        nextRead={
          categories[0]
            ? {
                href: `/best/${categories[0].slug}`,
                title: categories[0].headline,
                summary: categories[0].intro,
              }
            : undefined
        }
        onNavigate={onNavigate}
      />
    </article>
  );
};

export const PrivacyPolicyPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Privacy Policy</h1>
        </div>
      </header>

      <Callout tone="success" title="Zero data collection">
        SoloStack Tools runs zero accounts, zero newsletter forms, and zero tracking cookies.
      </Callout>

      <Card padding="lg" className="space-y-5">
        <div className="space-y-4 reading-measure">
          <p className="type-body">
            SoloStack Tools is built to be read without surrendering personal information. We do not
            offer user accounts, contact forms, comment boxes, or email newsletters.
          </p>
          <h2 className="type-h3">Zero tracking cookies & zero personal data</h2>
          <p className="type-body">
            This site does not set advertising cookies, cross-site tracking scripts, or browser
            fingerprinting identifiers. All search filtering and comparison selections run strictly
            inside your browser session without transmitting personal data to third-party trackers.
          </p>
          <h2 className="type-h3">Third-party vendor links</h2>
          <p className="type-body">
            When you click a button to visit an external software vendor (such as Jasper, Copy.ai,
            Notion, or ClickUp), you leave SoloStack Tools and become subject to that vendor&apos;s
            own privacy policy and cookie practices.
          </p>
        </div>
      </Card>

      <EditorialNextSteps
        relatedHeading="Company & Policy Pages"
        relatedItems={[
          { href: '/about#methodology', title: 'About & Methodology' },
          { href: '/affiliate-disclosure', title: 'Affiliate Disclosure' },
          { href: '/terms', title: 'Terms of Use' },
        ]}
        nextRead={{
          href: '/compare',
          title: 'Compare AI & Productivity Software',
          summary: 'Inspect verified single-seat pricing without email gates or tracking.',
        }}
        onNavigate={onNavigate}
      />
    </article>
  );
};

export const TermsPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Terms of Use', path: '/terms' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Terms of Use</h1>
        </div>
      </header>

      <Card padding="lg" className="space-y-5">
        <div className="space-y-4 reading-measure">
          <p className="type-body">
            Content published on SoloStack Tools is provided for informational purposes to help US
            freelancers and solo businesses evaluate software options.
          </p>
          <h2 className="type-h3">Pricing & plan accuracy</h2>
          <p className="type-body">
            Software vendors update tier names, feature limits, and USD pricing periodically. While
            each page states the date prices were last checked, always confirm current checkout terms
            and billing cycles directly on the vendor&apos;s official website before purchasing.
          </p>
          <h2 className="type-h3">Trademarks</h2>
          <p className="type-body">
            All product names, logos, and trademarks mentioned on SoloStack Tools are the property of
            their respective owners and are used strictly for identification and comparison.
          </p>
        </div>
      </Card>

      <EditorialNextSteps
        relatedHeading="Company & Policy Pages"
        relatedItems={[
          { href: '/about#methodology', title: 'About & Methodology' },
          { href: '/affiliate-disclosure', title: 'Affiliate Disclosure' },
          { href: '/privacy', title: 'Privacy Policy' },
        ]}
        nextRead={{
          href: '/tools',
          title: 'Browse Reviewed Solo Business Software',
          summary: 'Read pricing breakdowns, pros, cons, and skip criteria for each reviewed tool.',
        }}
        onNavigate={onNavigate}
      />
    </article>
  );
};

export const NotFoundPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 space-y-5 text-center">
      <p className="font-mono text-xs text-[var(--color-text-subtle)] tabular-nums">
        404 · Prices checked: {formatUsDate(latestDate)}
      </p>
      <h1 className="type-h1">Page not found</h1>
      <p className="type-body">
        The comparison, tool review, or category page you requested does not exist.
      </p>
      <div className="pt-2">
        <Button variant="primary" href="/" onNavigate={onNavigate}>
          Back to SoloStack Tools Home
        </Button>
      </div>
    </div>
  );
};
