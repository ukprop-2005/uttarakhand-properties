import { SEO } from '../components/common/SEO';
import { COMPANY } from '../utils/constants';

export const PrivacyPolicyPage = () => (
  <>
    <SEO
      title="Privacy Policy"
      description="Privacy Policy for Uttarakhand Properties detailing how enquiry and property submission data is collected and protected."
    />
    <section className="bg-navy-950 pt-32 pb-12 text-white">
      <div className="container-lux">
        <p className="eyebrow-light">Legal Information</p>
        <h1 className="mt-3 font-serif text-4xl font-bold">Privacy Policy</h1>
      </div>
    </section>
    <section className="bg-white py-16">
      <div className="container-lux max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          <strong>{COMPANY.name}</strong> respects your privacy. This Privacy Policy explains how we
          collect, use, and safeguard personal information submitted through our website.
        </p>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Information We Collect</h2>
          <p className="mt-2">
            When you submit a contact enquiry or list a property, we collect the information you
            provide voluntarily such as your name, mobile number, optional email address, preferred
            location, property details, and uploaded photos.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">How We Use Information</h2>
          <p className="mt-2">
            We use submitted details strictly to respond to your property enquiries, verify owner
            property submissions before publishing, and provide relevant real estate assistance
            across Delhi, Dehradun and Gujarat. We do not sell your personal contact information to
            third parties.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Data Security</h2>
          <p className="mt-2">
            Property submissions and enquiries are stored in our protected backend database and are
            accessible only to authorized administrators. Uploaded property photos are stored using
            secure cloud or server storage.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">Contact Us</h2>
          <p className="mt-2">
            For any privacy-related requests or removal of submitted property data, please call{' '}
            <strong>{COMPANY.phones.join(' / ')}</strong> or visit our Contact Us page.
          </p>
        </div>
      </div>
    </section>
  </>
);
