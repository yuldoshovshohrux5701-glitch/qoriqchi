import {useEffect, useState} from 'react';
import {LanguageScreen} from './components/LanguageScreen';
import {PWAInstallButton} from './components/PWAInstallButton';

export default function App() {
  const [isStandalone, setIsStandalone] = useState(false);
  const [previewView, setPreviewView] = useState<'app' | 'launcher'>('app');

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;
    setIsStandalone(standalone);
  }, []);

  // When installed as a standalone PWA/WebAPK, render ONLY the single page.
  if (isStandalone) {
    return (
      <main className="min-h-[100dvh] w-full bg-[#121212] flex justify-center">
        <LanguageScreen />
      </main>
    );
  }

  return (
    <>
      {/* Mobile browser (< lg): Full-bleed single page directly */}
      <main className="lg:hidden min-h-[100dvh] w-full bg-[#121212] flex justify-center">
        <LanguageScreen />
      </main>

      {/* Desktop browser (lg+): Interactive single-screen preview + Launcher Icon test + Install panel */}
      <div className="hidden lg:flex min-h-screen w-full bg-[#0d0d0f] text-white items-center justify-center px-8 py-10">
        <div className="w-full max-w-[1040px] grid grid-cols-[380px_1fr] gap-12 items-center">
          {/* Left Column: Authentic Mobile Screen / Launcher Preview */}
          <div className="flex flex-col items-center">
            <div className="mb-4 inline-flex items-center gap-1 p-1 rounded-xl bg-[#18181b] border border-[#27272a]">
              <button
                type="button"
                onClick={() => setPreviewView('app')}
                className={`px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  previewView === 'app'
                    ? 'bg-[#f97316] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                Ilova ekrani
              </button>
              <button
                type="button"
                onClick={() => setPreviewView('launcher')}
                className={`px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  previewView === 'launcher'
                    ? 'bg-[#f97316] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                Ikonka ko'rinishi
              </button>
            </div>

            <div className="w-[375px] h-[760px] rounded-[40px] bg-[#121212] border-[6px] border-[#26262a] shadow-2xl overflow-hidden relative flex flex-col">
              {previewView === 'app' ? (
                <LanguageScreen embedded />
              ) : (
                <div className="h-full w-full bg-gradient-to-b from-[#171920] via-[#121318] to-[#0d0d10] flex flex-col justify-between p-7 select-none">
                  <div className="pt-8 text-center">
                    <div className="text-[44px] font-semibold tracking-tight text-white/90 tabular-nums">
                      16:01
                    </div>
                    <div className="text-[13px] text-white/50 mt-1">
                      Android bosh ekrani
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center my-auto">
                    <button
                      type="button"
                      onClick={() => setPreviewView('app')}
                      className="group flex flex-col items-center gap-2.5 focus:outline-none cursor-pointer"
                    >
                      <div className="w-[82px] h-[82px] rounded-[22px] bg-white p-1 shadow-xl overflow-hidden transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
                        <img
                          src="/app-icon.png"
                          alt="Apk Qo'riqchi ikonkasi"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-[18px]"
                        />
                      </div>
                      <span className="text-[13px] font-medium text-white tracking-tight">
                        Apk Qo'riqchi
                      </span>
                    </button>
                    <p className="mt-5 text-[12px] text-[#8e8e93] text-center max-w-[220px]">
                      Ikonkani bosing — faqat bitta til tanlash sahifasi ochiladi
                    </p>
                  </div>

                  <div className="flex justify-center pb-2">
                    <div className="w-28 h-1 rounded-full bg-white/25" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Identity, PWA Install, and Android Packaging Info */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-4">
              <div className="w-[72px] h-[72px] rounded-[20px] bg-white p-1 shrink-0 overflow-hidden">
                <img
                  src="/app-icon.png"
                  alt="Apk Qo'riqchi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-[16px]"
                />
              </div>
              <div>
                <h2 className="text-[28px] font-bold tracking-tight text-white">
                  Apk Qo'riqchi
                </h2>
                <div className="mt-1 flex items-center gap-2 text-[13px] text-[#9a9a9f]">
                  <span>Bitta sahifali interfeys</span>
                  <span aria-hidden="true">·</span>
                  <span>Til tanlash ekrani</span>
                  <span aria-hidden="true">·</span>
                  <span>Installable PWA</span>
                </div>
              </div>
            </div>

            <div className="mt-8 w-full border-t border-[#222226] pt-7 space-y-5">
              <p className="text-[15px] leading-relaxed text-[#b8b8be] max-w-[52ch]">
                Ilova faqat ko'rinish (face) uchun yaratilgan: iconka bosilganda to'g'ridan-to'g'ri{' '}
                <span className="text-white font-medium">Tilni tanlang</span> sahifasi ochiladi.
                Ortiqcha bo'limlar yoki funksiyalar yo'q.
              </p>

              <div className="pt-1">
                <PWAInstallButton />
              </div>

              <div className="rounded-2xl bg-[#161618] border border-[#252529] p-5 text-[13px] leading-relaxed text-[#a1a1aa] space-y-2">
                <div className="font-semibold text-white">
                  Android telefoniga APK kabi o'rnatish
                </div>
                <p>
                  Bu muhit veb-ilova (PWA) yaratadi, to'g'ridan-to'g'ri{' '}
                  <code className="text-[#f97316]">.apk</code> fayl kompilyatsiya qilmaydi. Lekin
                  telefoningizda Chrome orqali ochib{' '}
                  <span className="text-white">“Bosh ekranga qo'shish / Install app”</span>{' '}
                  tugmasini bossangiz, Android tizimi uni{' '}
                  <span className="text-white">Apk Qo'riqchi</span> nomi va siz yuborgan ikonka
                  bilan alohida ilova (WebAPK) sifatida o'rnatadi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
