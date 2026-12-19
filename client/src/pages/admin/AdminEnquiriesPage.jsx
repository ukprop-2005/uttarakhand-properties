import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Loader2, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { api, getErrorMessage } from '../../api/client';
import { SEO } from '../../components/common/SEO';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useToast } from '../../context/ToastContext';
import { buildWhatsAppUrl, formatDate } from '../../utils/format';

export const AdminEnquiriesPage = () => {
  const { showToast } = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/enquiries', {
        params: filter !== 'All' ? { status: filter } : {},
      });
      setEnquiries(data.enquiries || []);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [filter, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/enquiries/${id}`, { status });
      setEnquiries((prev) => prev.map((e) => (e._id === id ? { ...e, status } : e)));
      showToast(`Enquiry marked as ${status}.`, 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
      showToast('Enquiry deleted.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  return (
    <>
      <SEO title="Enquiries | Admin" />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Customer Messages
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900">Enquiries</h1>
          </div>
          <div className="inline-flex rounded-sm border border-slate-200 bg-white p-1">
            {['All', 'New', 'Contacted', 'Closed'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                  filter === st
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
        ) : enquiries.length === 0 ? (
          <div className="rounded-sm border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slateink">
            No enquiries found.
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <div
                key={enq._id}
                className="rounded-sm border border-slate-200 bg-white p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={enq.status} />
                      <span className="rounded-sm bg-navy-900/5 px-2 py-0.5 text-[11px] font-medium text-navy-800">
                        {enq.source}
                      </span>
                      {enq.preferredLocation && (
                        <span className="rounded-sm bg-gold-50 px-2 py-0.5 text-[11px] font-medium text-gold-700">
                          {enq.preferredLocation}
                        </span>
                      )}
                      <span className="text-xs text-slateink">{formatDate(enq.createdAt)}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-navy-900">{enq.subject}</h3>
                    <p className="text-sm text-slate-700">{enq.message}</p>
                    <p className="text-xs text-slateink">
                      <strong>{enq.name}</strong> · {enq.phone}
                      {enq.email ? ` · ${enq.email}` : ''}
                    </p>
                    {enq.property?.slug && (
                      <Link
                        to={`/properties/${enq.property.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
                      >
                        Property: {enq.property.title} <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <select
                      value={enq.status}
                      onChange={(e) => updateStatus(enq._id, e.target.value)}
                      className="input-lux w-auto py-1.5 text-xs font-semibold"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <a
                      href={`tel:+91${enq.phone}`}
                      className="btn-outline-navy px-3 py-1.5 text-xs"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        enq.phone,
                        `Hello ${enq.name}, thank you for contacting Uttarakhand Properties regarding "${enq.subject}".`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(enq._id)}
                      className="rounded-sm border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
