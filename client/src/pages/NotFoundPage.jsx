import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const NotFoundPage = () => (
  <>
    <SEO title="Page Not Found" />
    <section className="flex min-h-[72vh] flex-col items-center justify-center bg-ivory px-4 pt-28 pb-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">Error 404</p>
      <h1 className="mt-3 font-serif text-5xl font-bold text-navy-900 sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-slateink sm:text-base">
        The page you are looking for might have been moved or no longer exists.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-navy">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link to="/properties" className="btn-outline-navy">
          View Properties
        </Link>
      </div>
    </section>
  </>
);
