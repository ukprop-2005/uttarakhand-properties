import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  Trash2,
  XCircle,
} from 'lucide-react';
import { api, getErrorMessage } from '../../api/client';
import { SEO } from '../../components/common/SEO';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useToast } from '../../context/ToastContext';
import { buildWhatsAppUrl, formatDate, formatPriceINR } from '../../utils/format';

export const AdminSubmissionsPage = () => {
  const { showToast } = useToast();
  const [submissions, setSubmissions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/submissions', {
        params: statusFilter !== 'All' ? { status: statusFilter } : {},
      });
      setSubmissions(data.submissions || []);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const handleApprove = async (sub) => {
    const customTitle = window.prompt(
      'Enter listing title to publish on the website:',
      `${sub.category} in ${sub.location}`
    );
    if (!customTitle) return;

    setBusyId(sub._id);
    try {
      await api.post(`/submissions/${sub._id}/approve`, {
        title: customTitle,
        fullAddress: sub.fullAddress || `${sub.location}, India`,
        price: sub.expectedPrice,
        featured: false,
      });
      showToast('Submission approved and published to the public website!', 'success');
      load();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setBusyId('');
    }
  };

  const handleReject = async (sub) => {
    const note = window.prompt('Optional rejection note (internal):', 'Did not meet verification criteria.');
    if (note === null) return;
    setBusyId(sub._id);
    try {
      await api.post(`/submissions/${sub._id}/reject`, { adminNote: note });
      showToast('Submission rejected.', 'info');
      load();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (sub) => {
    if (!window.confirm(`Delete submission ${sub.referenceCode}?`)) return;
    setBusyId(sub._id);
    try {
      await api.delete(`/submissions/${sub._id}`);
      showToast('Submission deleted.', 'success');
      load();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setBusyId('');
    }
  };

  return (
    <>
      <SEO title="Owner Submissions | Admin" />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Review Queue
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900">
              Owner Property Submissions
            </h1>
          </div>
          <div className="inline-flex rounded-sm border border-slate-200 bg-white p-1">
            {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-navy-900 text-gold-300'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
          </div>
        ) : submissions.length === 0 ? (
          <div className="rounded-sm border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slateink">
            No submissions found under &ldquo;{statusFilter}&rdquo;.
          </div>
        ) : (
          <div className="space-y-5">
            {submissions.map((sub) => (
              <div
                key={sub._id}
                className="rounded-sm border border-slate-200 bg-white p-6 shadow-card"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-gold-700">
                        {sub.referenceCode}
                      </span>
                      <StatusBadge status={sub.status} />
                      <span className="rounded-sm bg-navy-900/5 px-2 py-0.5 text-[11px] font-semibold text-navy-800">
                        {sub.listingType}
                      </span>
                      <span className="text-xs text-slateink">{formatDate(sub.createdAt)}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-bold text-navy-900">
                      {sub.category} in {sub.location}
                    </h2>
                    <p className="mt-1 text-sm text-slateink">
                      {sub.fullAddress || sub.location} · Area: <strong>{sub.propertyArea}</strong> ·
                      Expected:{' '}
                      <strong className="text-navy-900">
                        {formatPriceINR(
                          sub.expectedPrice,
                          sub.listingType === 'Rent' ? 'Per Month' : 'Total',
                          sub.listingType
                        )}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`tel:+91${sub.mobileNumber}`}
                      className="btn-outline-navy px-3 py-2 text-xs"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {sub.mobileNumber}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        sub.mobileNumber,
                        `Hello ${sub.ownerName}, regarding your property submission (${sub.referenceCode}) on Uttarakhand Properties.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Owner
                    </a>
                  </div>
                </div>

                <div className="mt-4 grid gap-5 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-8">
                    <p className="text-sm leading-relaxed text-slate-700">{sub.description}</p>
                    <p className="text-xs text-slateink">
                      <strong>Owner:</strong> {sub.ownerName}
                      {sub.email ? ` · ${sub.email}` : ''}
                    </p>
                    {sub.adminNote && (
                      <p className="rounded-sm bg-ivory px-3 py-2 text-xs text-slateink">
                        <strong>Note:</strong> {sub.adminNote}
                      </p>
                    )}
                    {sub.publishedProperty?.slug && (
                      <Link
                        to={`/properties/${sub.publishedProperty.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
                      >
                        View Published Listing <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}
                  </div>

                  <div className="lg:col-span-4">
                    {sub.images?.length > 0 ? (
                      <div className="grid grid-cols-3 gap-2">
                        {sub.images.map((img, i) => (
                          <a
                            key={img._id || i}
                            href={img.url}
                            target="_blank"
                            rel="noreferrer"
                            className="aspect-[4/3] overflow-hidden rounded-sm border border-slate-200"
                          >
                            <img src={img.url} alt="" className="h-full w-full object-cover" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs italic text-slateink">No photos uploaded.</p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4">
                  {sub.status !== 'Approved' && (
                    <button
                      type="button"
                      disabled={busyId === sub._id}
                      onClick={() => handleApprove(sub)}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve &amp; Publish
                    </button>
                  )}
                  {sub.status === 'Pending' && (
                    <button
                      type="button"
                      disabled={busyId === sub._id}
                      onClick={() => handleReject(sub)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-60"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busyId === sub._id}
                    onClick={() => handleDelete(sub)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
