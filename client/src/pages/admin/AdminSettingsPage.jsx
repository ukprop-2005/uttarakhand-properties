import { useEffect, useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { api, getErrorMessage } from '../../api/client';
import { SEO } from '../../components/common/SEO';
import { useSettings } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';

export const AdminSettingsPage = () => {
  const { settings, setSettings } = useSettings();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    companyName: '',
    ownerName: '',
    tagline: '',
    primaryPhone: '',
    secondaryPhone: '',
    email: '',
    officeAddress: '',
    mapsEmbedQuery: '',
    mapsEmbedUrl: '',
    businessHours: [],
  });
  const [saving, setSaving] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    setForm({
      companyName: settings.companyName || '',
      ownerName: settings.ownerName || '',
      tagline: settings.tagline || '',
      primaryPhone: settings.primaryPhone || '',
      secondaryPhone: settings.secondaryPhone || '',
      email: settings.email || '',
      officeAddress: settings.officeAddress || '',
      mapsEmbedQuery: settings.mapsEmbedQuery || '',
      mapsEmbedUrl: settings.mapsEmbedUrl || '',
      businessHours: settings.businessHours?.length
        ? settings.businessHours.map((b) => ({ ...b }))
        : [{ day: 'Monday – Saturday', hours: '9:30 AM – 7:00 PM', isClosed: false }],
    });
  }, [settings]);

  const handleHourChange = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      businessHours: prev.businessHours.map((row, i) =>
        i === idx ? { ...row, [key]: val } : row
      ),
    }));
  };

  const addHourRow = () => {
    setForm((prev) => ({
      ...prev,
      businessHours: [...prev.businessHours, { day: '', hours: '', isClosed: false }],
    }));
  };

  const removeHourRow = (idx) => {
    setForm((prev) => ({
      ...prev,
      businessHours: prev.businessHours.filter((_, i) => i !== idx),
    }));
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleaned = {
        ...form,
        businessHours: form.businessHours.filter((b) => b.day.trim() && b.hours.trim()),
      };
      const { data } = await api.put('/settings', cleaned);
      setSettings(data.settings);
      showToast('Site settings & business hours updated.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      showToast('New password and confirmation do not match.', 'error');
      return;
    }
    setPwSaving(true);
    try {
      await api.patch('/auth/password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Administrator password updated.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <>
      <SEO title="Site Settings | Admin" />
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Configuration
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900">
            Office Details &amp; Business Hours
          </h1>
        </div>

        <form
          onSubmit={saveSettings}
          className="space-y-6 rounded-sm border border-slate-200 bg-white p-6 shadow-card sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-lux">Company Name</label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Owner Name</label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => setForm((p) => ({ ...p, ownerName: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-lux">Brand Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Primary Phone &amp; WhatsApp</label>
              <input
                type="text"
                value={form.primaryPhone}
                onChange={(e) => setForm((p) => ({ ...p, primaryPhone: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Secondary Phone &amp; WhatsApp</label>
              <input
                type="text"
                value={form.secondaryPhone}
                onChange={(e) => setForm((p) => ({ ...p, secondaryPhone: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Contact Email (Optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="office@example.com"
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Office Address (Displayed on Contact Page)</label>
              <input
                type="text"
                value={form.officeAddress}
                onChange={(e) => setForm((p) => ({ ...p, officeAddress: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Google Maps Search Query</label>
              <input
                type="text"
                value={form.mapsEmbedQuery}
                onChange={(e) => setForm((p) => ({ ...p, mapsEmbedQuery: e.target.value }))}
                placeholder="e.g. Connaught Place, New Delhi"
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Custom Google Maps Embed URL (Optional)</label>
              <input
                type="url"
                value={form.mapsEmbedUrl}
                onChange={(e) => setForm((p) => ({ ...p, mapsEmbedUrl: e.target.value }))}
                placeholder="https://www.google.com/maps/embed?..."
                className="input-lux"
              />
            </div>
          </div>

          {/* Editable Business Hours */}
          <div className="border-t border-slate-200 pt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-navy-900">Business Hours</h2>
              <button
                type="button"
                onClick={addHourRow}
                className="inline-flex items-center gap-1 rounded-sm border border-navy-900/20 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-navy-900 hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add Row
              </button>
            </div>
            <div className="space-y-2.5">
              {form.businessHours.map((row, idx) => (
                <div key={idx} className="grid gap-2 sm:grid-cols-12 sm:items-center">
                  <input
                    type="text"
                    value={row.day}
                    onChange={(e) => handleHourChange(idx, 'day', e.target.value)}
                    placeholder="Day(s) e.g. Monday – Saturday"
                    className="input-lux sm:col-span-5"
                  />
                  <input
                    type="text"
                    value={row.hours}
                    onChange={(e) => handleHourChange(idx, 'hours', e.target.value)}
                    placeholder="e.g. 9:30 AM – 7:00 PM"
                    className="input-lux sm:col-span-4"
                  />
                  <label className="flex items-center gap-2 text-xs font-medium text-slateink sm:col-span-2">
                    <input
                      type="checkbox"
                      checked={Boolean(row.isClosed)}
                      onChange={(e) => handleHourChange(idx, 'isClosed', e.target.checked)}
                      className="h-4 w-4 accent-navy-900"
                    />
                    Closed
                  </label>
                  <button
                    type="button"
                    onClick={() => removeHourRow(idx)}
                    className="justify-self-end rounded-sm p-2 text-red-600 hover:bg-red-50 sm:col-span-1"
                    title="Remove row"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-5">
            <button type="submit" disabled={saving} className="btn-gold">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving…' : 'Save Settings'}
            </button>
          </div>
        </form>

        {/* Change Password */}
        <form
          onSubmit={updatePassword}
          className="space-y-4 rounded-sm border border-slate-200 bg-white p-6 shadow-card sm:p-8"
        >
          <h2 className="font-serif text-xl font-bold text-navy-900">Change Admin Password</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label-lux">Current Password</label>
              <input
                type="password"
                required
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">New Password (min 8 chars)</label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.newPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                className="input-lux"
              />
            </div>
            <div>
              <label className="label-lux">Confirm New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.confirmPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                className="input-lux"
              />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={pwSaving} className="btn-navy">
              {pwSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              Update Password
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
