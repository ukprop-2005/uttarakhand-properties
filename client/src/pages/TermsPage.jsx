import { SEO } from '../components/common/SEO';
import { COMPANY } from '../utils/constants';

export const TermsPage = () => (
  <>
    <SEO
      title="Terms & Conditions"
      description="Terms and Conditions governing the use of the Uttarakhand Properties website and property listing submissions."
    />
    <section className="bg-navy-950 pt-32 pb-12 text-white">
      <div className="container-lux">
        <p className="eyebrow-light">Legal Information</p>
        <h1 className="mt-3 font-serif text-4xl font-bold">Terms &amp; Conditions</h1>
      </div>
    </section>
    <section className="bg-white py-16">
      <div className="container-lux max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          By accessing or using the <strong>{COMPANY.name}</strong> website, you agree to the
          following terms and conditions.
        </p>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Property Information</h2>
          <p className="mt-2">
            All property descriptions, areas, prices, and photographs published on this website are
            for general informational purposes. Availability and pricing may change without prior
            notice. Prospective buyers and tenants are advised to independently verify all legal
            documents, title deeds, and site measurements prior to executing any transaction.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Owner Submissions</h2>
          <p className="mt-2">
            Submitting a property through our List Your Property form does not guarantee automatic
            publication. Our team reserves the right to review, edit, approve, or reject any
            submission. By uploading photos, you confirm that you have the right to share them.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Demo Listings</h2>
          <p className="mt-2">
            Any listings marked with a <strong>Demo</strong> label are representative entries
            included strictly for initial website demonstration and testing.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Jurisdiction</h2>
          <p className="mt-2">
            These terms are governed by the applicable laws of India, with primary office operations
            based in Delhi.
          </p>
        </div>
      </div>
    </section>
  </>
);
