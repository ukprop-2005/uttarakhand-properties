export const StatusBadge = ({ status }) => {
  const styles = {
    Available: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Sold: 'bg-red-50 text-red-800 border-red-200',
    Rented: 'bg-amber-50 text-amber-800 border-amber-200',
    Pending: 'bg-amber-50 text-amber-800 border-amber-200',
    Approved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Rejected: 'bg-red-50 text-red-800 border-red-200',
    New: 'bg-sky-50 text-sky-800 border-sky-200',
    Contacted: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    Closed: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {status}
    </span>
  );
};
