import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Home,
  KeyRound,
  Loader2,
  MessageSquareText,
  Plus,
} from 'lucide-react';
import { api } from '../../api/client';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SEO } from '../../components/common/SEO';
import { formatDate, formatPriceINR } from '../../utils/format';

export const AdminDashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/stats/admin');
        setData(res.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
      </div>
    );
  }

  const stats = data?.stats || {};
  const recent = data?.recent || { properties: [], enquiries: [], submissions: [] };

  const cards = [
    { label: 'Total Properties', value: stats.totalProperties || 0, icon: Building2, tone: 'navy' },
    { label: 'Active Listings', value: stats.activeListings || 0, icon: CheckCircle2, tone: 'emerald' },
    { label: 'Sold Properties', value: stats.soldProperties || 0, icon: Home, tone: 'red' },
    { label: 'Rented Properties', value: stats.rentedProperties || 0, icon: KeyRound, tone: 'amber' },
    { label: 'Total Enquiries', value: stats.totalEnquiries || 0, sub: `${stats.newEnquiries || 0} New`, icon: MessageSquareText, tone: 'sky' },
    { label: 'New Property Submissions', value: stats.newSubmissions || 0, sub: `${stats.totalSubmissions || 0} Total`, icon: FileCheck2, tone: 'gold' },
  ];

  return (
    <>
      <SEO title="Admin Dashboard" />
      <div className="space-y-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Overview
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900">
              Admin Dashboard
            </h1>
          </div>
          <Link to="/admin/properties?new=1" className="btn-gold">
            <Plus className="h-4 w-4" />
            Add New Property
          </Link>
        </div>

        {/* 6 Primary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.label}
              className="flex items-start justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-card"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slateink">
                  {card.label}
                </p>
                <p className="mt-2 font-serif text-4xl font-bold text-navy-900">
                  <AnimatedCounter value={card.value} duration={850} />
                </p>
                {card.sub && (
                  <p className="mt-1 text-xs font-medium text-gold-600">{card.sub}</p>
                )}
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy-900/5 text-navy-900">
                <card.icon className="h-5 w-5 text-gold-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Location Breakdown */}
        <div className="grid gap-4 sm:grid-cols-3">
          {['Delhi', 'Dehradun', 'Gujarat'].map((city) => (
            <div
              key={city}
              className="flex items-center justify-between rounded-sm border border-slate-200 bg-navy-950 px-5 py-4 text-white"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                  {city} Portfolio
                </p>
                <p className="mt-1 font-serif text-2xl font-bold">
                  {stats.locationBreakdown?.[city] || 0} Properties
                </p>
              </div>
              <Link
                to={`/admin/properties?location=${city}`}
                className="text-xs font-semibold text-gold-300 hover:underline"
              >
                Manage →
              </Link>
            </div>
          ))}
        </div>

        {/* Recent Properties */}
        <div className="rounded-sm border border-slate-200 bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-serif text-xl font-bold text-navy-900">Recent Properties</h2>
            <Link
              to="/admin/properties"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-ivory text-[11px] uppercase tracking-wider text-slateink">
                <tr>
                  <th className="px-6 py-3 font-semibold">Property</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recent.properties.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slateink">
                      No properties yet. Click &ldquo;Add New Property&rdquo; to publish one.
                    </td>
                  </tr>
                ) : (
                  recent.properties.map((p) => (
                    <tr key={p._id} className="hover:bg-ivory/60">
                      <td className="px-6 py-3.5 font-medium text-navy-900">
                        {p.title}
                        {p.isDemo && (
                          <span className="ml-2 rounded-sm bg-gold-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-gold-700">
                            Demo
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-slateink">{p.location}</td>
                      <td className="px-4 py-3.5 font-semibold text-navy-900">
                        {formatPriceINR(p.price, p.priceUnit, p.listingType)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slateink">
                        {formatDate(p.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Enquiries & Submissions Split */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-sm border border-slate-200 bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="font-serif text-xl font-bold text-navy-900">Recent Enquiries</h2>
              <Link
                to="/admin/enquiries"
                className="text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
              >
                Manage →
              </Link>
            </div>
            <ul className="divide-y divide-slate-100">
              {recent.enquiries.length === 0 ? (
                <li className="px-6 py-8 text-center text-sm text-slateink">No enquiries yet.</li>
              ) : (
                recent.enquiries.map((e) => (
                  <li key={e._id} className="flex items-center justify-between gap-3 px-6 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy-900">{e.name}</p>
                      <p className="truncate text-xs text-slateink">{e.subject}</p>
                    </div>
                    <StatusBadge status={e.status} />
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="rounded-sm border border-slate-200 bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="font-serif text-xl font-bold text-navy-900">
                Recent Owner Submissions
              </h2>
              <Link
                to="/admin/submissions"
                className="text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
              >
                Review →
              </Link>
            </div>
            <ul className="divide-y divide-slate-100">
              {recent.submissions.length === 0 ? (
                <li className="px-6 py-8 text-center text-sm text-slateink">
                  No submissions yet.
                </li>
              ) : (
                recent.submissions.map((s) => (
                  <li key={s._id} className="flex items-center justify-between gap-3 px-6 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy-900">
                        {s.category} · {s.location}
                      </p>
                      <p className="truncate text-xs text-slateink">
                        By {s.ownerName} ({s.referenceCode})
                      </p>
                    </div>
                    <StatusBadge status={s.status} />
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
