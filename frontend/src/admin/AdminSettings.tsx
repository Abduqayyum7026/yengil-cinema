import { useState } from 'react';
import { Settings, Globe, Bell, ShieldCheck, Database, RotateCcw, Trash2 } from 'lucide-react';
import { useAdmin, clearPersisted } from '@/admin/adminData';
import { SectionHeader, Modal, Field, inputClass } from '@/admin/ui';

export function AdminSettings() {
  const { logs, addLog } = useAdmin();
  const [siteName, setSiteName] = useState('YENGIL CINEMA');
  const [supportHandle, setSupportHandle] = useState('@Abduqayyum7026');
  const [maintenance, setMaintenance] = useState(false);
  const [signups, setSignups] = useState(true);
  const [notifyExpiry, setNotifyExpiry] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div>
      <SectionHeader title="Settings" subtitle="Platform configuration (stored in this browser)" />

      <div className="space-y-3">
        <h2 className="flex items-center gap-2 px-1 font-display text-lg font-semibold text-zinc-100">
          <Globe className="h-5 w-5 text-gold-400" /> Platform settings
        </h2>
        <div className="grid gap-3 rounded-2xl border border-white/5 bg-ink-900/60 p-5 sm:grid-cols-2">
          <Field label="Platform name"><input className={inputClass} value={siteName} onChange={(e) => setSiteName(e.target.value)} /></Field>
          <Field label="Support contact (Telegram)"><input className={inputClass} value={supportHandle} onChange={(e) => setSupportHandle(e.target.value)} /></Field>
        </div>

        {[
          { icon: Settings, label: 'Maintenance mode', desc: 'Temporarily take the site offline for viewers', value: maintenance, set: setMaintenance },
          { icon: Globe, label: 'Allow new sign-ups', desc: 'New users can register via Telegram', value: signups, set: setSignups },
          { icon: Bell, label: 'Expiry reminders', desc: 'Notify premium users 3 days before expiry', value: notifyExpiry, set: setNotifyExpiry },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/5 bg-ink-900/60 px-5 py-4">
            <div className="flex items-center gap-3">
              <item.icon className="h-4 w-4 text-gold-500/70" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">{item.label}</p>
                <p className="text-xs text-zinc-500">{item.desc}</p>
              </div>
            </div>
            <button
              onClick={() => { item.set(!item.value); addLog('Setting changed', item.label + ' turned ' + (!item.value ? 'on' : 'off'), 'system'); }}
              role="switch"
              aria-checked={item.value}
              aria-label={item.label}
              className={'relative h-6 w-11 shrink-0 rounded-full transition-colors ' + (item.value ? 'bg-gold-500' : 'bg-ink-600')}
            >
              <span className={'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ' + (item.value ? 'translate-x-[22px]' : 'translate-x-0.5')} />
            </button>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-ink-900/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <Database className="h-4 w-4 text-gold-500/70" />
            <div>
              <p className="text-sm font-semibold text-zinc-100">Data storage</p>
              <p className="text-xs text-zinc-500">Demo data persists in this browser only — no server is connected yet</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setConfirmReset(true)}
          className="flex w-full items-center justify-between rounded-2xl border border-red-500/20 bg-red-500/[0.04] px-5 py-4 text-left transition hover:border-red-500/40"
        >
          <div className="flex items-center gap-3">
            <RotateCcw className="h-4 w-4 text-red-400" />
            <div>
              <p className="text-sm font-semibold text-zinc-100">Reset demo data</p>
              <p className="text-xs text-zinc-500">Restore the original sample catalog, users, and logs</p>
            </div>
          </div>
        </button>

        <div className="flex items-center justify-between rounded-2xl border border-gold-500/20 bg-gold-500/[0.04] px-5 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-gold-500/70" />
            <div>
              <p className="text-sm font-semibold text-zinc-100">Access control notice</p>
              <p className="text-xs text-zinc-500">This panel is a front-end demo. Real admin access will be verified on the server — nothing here is a security control.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 flex items-center gap-2 px-1 font-display text-lg font-semibold text-zinc-100">
          <Trash2 className="h-5 w-5 text-gold-400" /> Latest log entries
        </h2>
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
          {logs.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-600">No activity recorded yet</p>
          ) : (
            logs.slice(0, 6).map((l, i) => (
              <div key={l.id} className={'flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between ' + (i < Math.min(6, logs.length) - 1 ? 'border-b border-white/5' : '')}>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-500/70" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-200">{l.action}</p>
                    <p className="text-xs text-zinc-500">{l.detail}</p>
                  </div>
                </div>
                <p className="shrink-0 pl-5 text-[11px] text-zinc-600 sm:pl-0">{l.time}</p>
              </div>
            ))
          )}
        </div>
        <p className="mt-2 px-1 text-[11px] text-zinc-600">Full history is on the Activity Logs page.</p>
      </div>

      {confirmReset && (
        <Modal title="Reset demo data" onClose={() => setConfirmReset(false)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            This clears all changes you made in the admin panel and restores the original sample catalog, users, payments, and logs. This cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmReset(false)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button
              onClick={() => { clearPersisted(); window.location.reload(); }}
              className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-500"
            >
              Reset
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
