import { Building2 } from 'lucide-react';

export const EmptyState = ({ title = 'No properties found', message, action }) => (
  <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 bg-ivory px-6 py-16 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy-900/5 text-navy-800">
      <Building2 className="h-7 w-7 text-gold-600" />
    </div>
    <h3 className="font-serif text-xl font-semibold text-navy-900">{title}</h3>
    {message && <p className="mt-2 max-w-md text-sm text-slateink">{message}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);
