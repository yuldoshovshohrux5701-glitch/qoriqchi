import React, {useState} from 'react';
import {Download, Share, Smartphone} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="text-[13px] text-[#9a9a9f]">
        Ilova qurilmangizga o'rnatilgan holatda ishlayapti.
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center justify-center gap-2.5 h-11 px-5 rounded-xl bg-[#f97316] hover:bg-[#ea6a0f] active:scale-[0.98] text-white text-[14px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4" />
        Telefonga o'rnatish (PWA)
      </button>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        onClick={() => setShowGuide((prev) => !prev)}
        className="inline-flex items-center justify-center gap-2.5 h-11 px-5 rounded-xl bg-[#241a12] border border-[#f97316]/60 hover:border-[#f97316] text-white text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        {isIOS ? <Share className="w-4 h-4 text-[#f97316]" /> : <Smartphone className="w-4 h-4 text-[#f97316]" />}
        Bosh ekranga qo'shish yo'riqnomasi
      </button>

      {showGuide && (
        <div className="w-full rounded-xl bg-[#1c1c1e] border border-[#2a2a2d] p-4 text-[13px] leading-relaxed text-[#b4b4ba]">
          {isIOS ? (
            <p>
              Safari menyusidagi <strong className="text-white">Share</strong> tugmasini bosing va{' '}
              <strong className="text-white">Add to Home Screen</strong> bandini tanlang.
            </p>
          ) : (
            <p>
              Android telefoningizda ushbu sahifani <strong className="text-white">Chrome</strong> orqali oching,
              yuqori o'ng burchakdagi <strong className="text-white">⋮</strong> menyudan{' '}
              <strong className="text-white">Add to Home screen / Install app</strong> ni bosing —{' '}
              <strong className="text-white">Apk Qo'riqchi</strong> ikonkasi bilan alohida ilova bo'lib tushadi.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
