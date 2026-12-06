'use client';

import { useState } from 'react';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { CATEGORIES } from '@/data/content';

interface FormState {
  fullName: string;
  email: string;
  companyName: string;
  bagType: string;
  quantity: string;
  message: string;
}

export default function ContactFormSection() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    companyName: '',
    bagType: CATEGORIES[0].name,
    quantity: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (form.fullName.trim().length < 3) {
      setError('Nama lengkap minimal 3 karakter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Format email bisnis tidak valid.');
      return;
    }
    if (!form.companyName.trim()) {
      setError('Nama perusahaan atau brand wajib diisi.');
      return;
    }
    const qtyNum = Number(form.quantity);
    if (!form.quantity || Number.isNaN(qtyNum) || qtyNum < 50) {
      setError('Perkiraan jumlah harus berupa angka (minimal 50 pcs).');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Pesan atau rencana kerja sama minimal 10 karakter.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          companyName: form.companyName.trim(),
          message: `Jenis Tas: ${form.bagType}\nPerkiraan Jumlah: ${qtyNum} pcs\n\n${form.message.trim()}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Gagal mengirim permintaan');
      }

      setSuccess(true);
      setForm({
        fullName: '',
        email: '',
        companyName: '',
        bagType: CATEGORIES[0].name,
        quantity: '',
        message: '',
      });
    } catch {
      setError(
        'Terjadi kendala saat mengirim pesan. Silakan hubungi kami langsung melalui WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'min-h-[48px] w-full rounded-[10px] border-[1.5px] border-[var(--field-border)] bg-[var(--field-bg)] px-3.5 py-3 text-[16px] leading-[1.4] text-[var(--field-fg)] placeholder:text-[var(--ink-muted)]';

  return (
    <section
      id="kontak"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-14 bg-[var(--contact-bg)] px-[clamp(16px,4vw,64px)] py-24 text-[var(--contact-fg)]"
    >
      <Reveal className="flex flex-col gap-6">
        <SectionLabel>10 — Kontak</SectionLabel>
        <h2 className="font-display m-0 text-[clamp(44px,7vw,104px)] leading-[0.95] font-normal uppercase">
          Mulai produksi
          <br />
          bersama kami.
        </h2>
        <p className="m-0 max-w-[420px]">
          Ceritakan jenis tas dan perkiraan jumlahnya. Tim kami akan membalas
          dengan estimasi dan langkah sampel.
        </p>
        <div className="flex flex-wrap gap-3">
          <PillButton
            href="https://wa.me/6281220709584"
            variant="contact"
            arrow
            external
          >
            Hubungi via WhatsApp
          </PillButton>
        </div>
        <address className="text-[15px] leading-[1.6] not-italic">
          Jl. Mekarjati RT 03 RW 05, Pasir Biru,
          <br />
          Kec. Cibiru, Kota Bandung 40615
        </address>
      </Reveal>

      <Reveal delay={0.1}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]" noValidate>
          <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
            <span>Nama lengkap</span>
            <input
              type="text"
              name="nama"
              autoComplete="name"
              placeholder="Contoh: Budi Santoso"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className={inputClass}
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
            <span>Email bisnis</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="nama@perusahaan.co.id"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
            <span>Perusahaan / brand</span>
            <input
              type="text"
              name="perusahaan"
              autoComplete="organization"
              placeholder="PT. Nama Perusahaan / Nama Brand"
              value={form.companyName}
              onChange={(e) =>
                setForm({ ...form, companyName: e.target.value })
              }
              className={inputClass}
              required
            />
          </label>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-[18px]">
            <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
              <span>Jenis tas</span>
              <select
                name="jenis"
                value={form.bagType}
                onChange={(e) => setForm({ ...form, bagType: e.target.value })}
                className={inputClass}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
              <span>Perkiraan jumlah (pcs)</span>
              <input
                type="text"
                name="jumlah"
                inputMode="numeric"
                placeholder="Minimal 50"
                value={form.quantity}
                onChange={(e) =>
                  setForm({
                    ...form,
                    quantity: e.target.value.replace(/\D/g, ''),
                  })
                }
                className={inputClass}
                required
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-[14px] leading-[1.2] font-medium">
            <span>Pesan / rencana kerja sama</span>
            <textarea
              name="pesan"
              placeholder="Tuliskan spesifikasi produk, target waktu, atau rencana kerja sama..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} min-h-[120px] resize-y`}
              required
            />
          </label>

          {error && (
            <div
              role="alert"
              className="rounded-[4px] border-[1.5px] border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[14px] font-medium text-[var(--danger)]"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-[4px] border-[1.5px] border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[14px] font-medium text-[var(--ink)]"
            >
              Terima kasih! Permintaan Anda telah kami terima. Tim kami akan
              segera menghubungi Anda dalam 1×24 jam.
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[48px] cursor-pointer rounded-full border-0 bg-[var(--contact-btn-bg)] px-7 text-[15px] leading-none font-medium text-[var(--contact-btn-fg)] transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? 'Mengirim...' : 'Kirim permintaan'}
            </button>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
