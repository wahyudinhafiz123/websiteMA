"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { SiteSettings } from "@/lib/db";
import CampusMap from "@/components/CampusMap";
import ScrollReveal from "@/components/ScrollReveal";

interface KontakSectionProps {
  settings: SiteSettings;
}

export default function KontakSection({ settings }: KontakSectionProps) {
  const [msgName, setMsgName] = useState("");
  const [msgContact, setMsgContact] = useState("");
  const [msgSubject, setMsgSubject] = useState("");
  const [msgText, setMsgText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: msgName,
          contact: msgContact,
          subject: msgSubject,
          message: msgText,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSentSuccess(true);
        setMsgName("");
        setMsgContact("");
        setMsgSubject("");
        setMsgText("");
      } else {
        setSubmitError(data.message || "Gagal mengirim pesan. Silakan periksa kembali formulir Anda.");
      }
    } catch (err) {
      console.error("Error sending contact message:", err);
      setSubmitError("Terjadi gangguan koneksi jaringan saat mengirim pesan. Silakan coba kembali.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kontak" className="py-20 bg-[#FAF9F6] border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block mb-1">
              Informasi dan Layanan Publik
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Kontak dan Lokasi Kampus Madrasah
            </h2>
            <p className="mt-2 text-sm text-[#55606D]">
              Silakan berkonsultasi mengenai program pendidikan, kunjungan asrama, atau pendaftaran santri baru.
            </p>
          </div>
        </ScrollReveal>

        {/* 2 Columns: Contact Info & Interactive Message Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Contact Details (5 Cols) */}
          <ScrollReveal animation="fade-up" delay={70} className="md:col-span-5">
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-lg border border-[#E5E2DC] shadow-sm space-y-4 card-lift">
              <h3 className="text-base font-bold font-editorial text-[#0F3D2E] border-b border-[#E5E2DC] pb-3">
                Sekretariat MA Ihya&apos; As-Sunnah
              </h3>

              <div className="flex items-start gap-3 text-xs text-[#1E242B]">
                <div className="w-8 h-8 rounded bg-[#F3F1EC] text-[#0F3D2E] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block">Alamat Kampus:</span>
                  <p className="text-[#55606D] mt-0.5 leading-relaxed">{settings.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#1E242B]">
                <div className="w-8 h-8 rounded bg-[#F3F1EC] text-[#0F3D2E] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block">Telepon Kantor:</span>
                  <p className="text-[#55606D] mt-0.5 font-mono">{settings.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#1E242B]">
                <div className="w-8 h-8 rounded bg-[#F3F1EC] text-[#0F3D2E] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block">Layanan WhatsApp:</span>
                  <p className="text-[#55606D] mt-0.5 font-mono">{settings.contact.whatsapp}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#1E242B]">
                <div className="w-8 h-8 rounded bg-[#F3F1EC] text-[#0F3D2E] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block">Surel Resmi:</span>
                  <p className="text-[#55606D] mt-0.5">{settings.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#1E242B]">
                <div className="w-8 h-8 rounded bg-[#F3F1EC] text-[#0F3D2E] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block">Jam Pelayanan Kantor:</span>
                  <p className="text-[#55606D] mt-0.5">{settings.contact.operationalHours}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Card */}
            <div className="bg-[#0F3D2E] text-white p-6 rounded-lg border border-[#C5A059]/40 space-y-3">
              <h4 className="text-sm font-bold font-editorial text-[#FAF9F6]">
                Konsultasi Cepat via WhatsApp
              </h4>
              <p className="text-xs text-[#E5E2DC] leading-relaxed">
                Ingin menanyakan pendaftaran atau jadwal silaturahmi ke pondok pesantren secara langsung?
              </p>
              <a
                href={`https://wa.me/${settings.contact.whatsapp.replace(/[^0-9]/g, "")}?text=Assalamu%27alaikum%20Admin%20MA%20Ihya%27%20As-Sunnah%20Singkut%2C%20saya%20ingin%20berkonsultasi.`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] font-bold text-xs transition-colors min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Admin WhatsApp Sekarang</span>
              </a>
            </div>

          </div>
          </ScrollReveal>

          {/* Interactive Message Form (7 Cols) */}
          <ScrollReveal animation="fade-up" delay={140} className="md:col-span-7">
          <div className="bg-white p-6 sm:p-8 rounded-lg border border-[#E5E2DC] shadow-sm space-y-6 card-lift">
            <div className="border-b border-[#E5E2DC] pb-3">
              <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                Kirim Pesan atau Pertanyaan
              </h3>
              <p className="text-xs text-[#55606D]">
                Pesan Anda akan diteruskan langsung ke bagian tata usaha dan panitia madrasah.
              </p>
            </div>

            {sentSuccess ? (
              <div className="p-6 rounded bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0F3D2E] mx-auto" />
                <h4 className="text-base font-bold text-[#0F3D2E]">Pesan Berhasil Dikirim</h4>
                <p className="text-xs text-[#55606D] max-w-sm mx-auto">
                  Terima kasih atas pesan yang Anda sampaikan. Petugas humas madrasah kami akan segera menghubungi Anda.
                </p>
                <button
                  type="button"
                  onClick={() => setSentSuccess(false)}
                  className="px-4 py-2 rounded text-xs font-semibold text-[#0F3D2E] border border-[#0F3D2E] hover:bg-[#FAF9F6] min-h-[44px]"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4">
                {submitError && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="msg-nama" className="block text-xs font-bold text-[#1E242B] mb-1">
                      Nama Lengkap Anda *
                    </label>
                    <input
                      id="msg-nama"
                      type="text"
                      required
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="msg-kontak" className="block text-xs font-bold text-[#1E242B] mb-1">
                      Email / No. WA Aktif *
                    </label>
                    <input
                      id="msg-kontak"
                      type="text"
                      required
                      value={msgContact}
                      onChange={(e) => setMsgContact(e.target.value)}
                      placeholder="contoh: 08123456789 atau nama@email.com"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="msg-subjek" className="block text-xs font-bold text-[#1E242B] mb-1">
                    Topik / Subjek Pesan *
                  </label>
                  <input
                    id="msg-subjek"
                    type="text"
                    required
                    value={msgSubject}
                    onChange={(e) => setMsgSubject(e.target.value)}
                    placeholder="Contoh: Konsultasi Jalur Takhassus Tahfidz"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>

                <div>
                  <label htmlFor="msg-isi" className="block text-xs font-bold text-[#1E242B] mb-1">
                    Isi Pesan atau Pertanyaan *
                  </label>
                  <textarea
                    id="msg-isi"
                    required
                    rows={4}
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau hal yang ingin Anda konsultasikan..."
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] disabled:opacity-60 transition-colors min-h-[44px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 text-[#C5A059] animate-spin" />
                        <span>Mengirimkan Pesan...</span>
                      </>
                    ) : (
                      <>
                        <span>Kirim Pesan Sekarang</span>
                        <Send className="w-3.5 h-3.5 text-[#C5A059]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
          </ScrollReveal>

        </div>

        {/* Peta Lokasi Kampus Interaktif & Rute Navigasi */}
        <ScrollReveal animation="fade-up" delay={100}>
          <CampusMap
            config={settings.maps}
            contactAddress={settings.contact.address}
          />
        </ScrollReveal>

      </div>
    </section>
  );
}
