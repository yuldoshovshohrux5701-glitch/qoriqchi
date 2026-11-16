import React, {useEffect, useState} from 'react';
import {Check} from 'lucide-react';
import {FlagRU, FlagUS, FlagUZ} from './Flags';

export type LanguageId = 'en' | 'uz-latn' | 'uz-cyrl' | 'ru';

interface LanguageOption {
  id: LanguageId;
  nativeName: string;
  englishName: string;
  heading: string;
  subtitle: string;
  cta: string;
  savedToast: string;
  flag: React.ReactNode;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    id: 'en',
    nativeName: 'English',
    englishName: 'English',
    heading: 'Select language',
    subtitle: 'Choose your preferred language',
    cta: 'Continue',
    savedToast: 'Language selected: English',
    flag: <FlagUS className="w-[22px] h-[15px]" />,
  },
  {
    id: 'uz-latn',
    nativeName: "O'zbekcha",
    englishName: 'Uzbek (Latin)',
    heading: 'Tilni tanlang',
    subtitle: "O'zingizga qulay tilni tanlang",
    cta: 'Davom etish',
    savedToast: "Til tanlandi: O'zbekcha",
    flag: <FlagUZ className="w-[22px] h-[15px]" />,
  },
  {
    id: 'uz-cyrl',
    nativeName: 'Ўзбекча',
    englishName: 'Uzbek (Cyrillic)',
    heading: 'Тилни танланг',
    subtitle: 'Ўзингизга қулай тилни танланг',
    cta: 'Давом этиш',
    savedToast: 'Тил танланди: Ўзбекча',
    flag: <FlagUZ className="w-[22px] h-[15px]" />,
  },
  {
    id: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    heading: 'Выберите язык',
    subtitle: 'Выберите удобный для вас язык',
    cta: 'Продолжить',
    savedToast: 'Язык выбран: Русский',
    flag: <FlagRU className="w-[22px] h-[15px]" />,
  },
];

interface LanguageScreenProps {
  embedded?: boolean;
}

export const LanguageScreen: React.FC<LanguageScreenProps> = ({embedded = false}) => {
  const [selectedLang, setSelectedLang] = useState<LanguageId>('uz-latn');
  const [confirmedToast, setConfirmedToast] = useState<string | null>(null);

  const activeOption =
    LANGUAGE_OPTIONS.find((item) => item.id === selectedLang) ?? LANGUAGE_OPTIONS[1];

  useEffect(() => {
    if (!confirmedToast) return;
    const timer = window.setTimeout(() => setConfirmedToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [confirmedToast]);

  const handleContinue = () => {
    setConfirmedToast(activeOption.savedToast);
  };

  return (
    <div
      className={`relative flex flex-col justify-between bg-[#121212] text-white overflow-hidden select-none ${
        embedded ? 'h-full w-full px-5 pt-7 pb-6' : 'min-h-[100dvh] w-full max-w-[440px] mx-auto px-5 pt-10 pb-7'
      }`}
    >
      {/* Subtle warm radial glow behind the top shield icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[320px] h-[220px]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 22%, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.05) 48%, rgba(18, 18, 18, 0) 76%)',
        }}
      />

      <div className="relative z-10 flex flex-col">
        {/* Top Shield Emblem */}
        <div className="flex justify-center">
          <div className="w-[64px] h-[64px] rounded-full bg-[#2a1f15] flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-[30px] h-[30px] text-[#f97316]"
              aria-hidden="true"
            >
              <path d="M12 2L4 5.5V11.1C4 16.3 7.4 21.1 12 22.5C16.6 21.1 20 16.3 20 11.1V5.5L12 2Z" />
            </svg>
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="mt-5 text-center">
          <h1 className="text-[26px] font-bold tracking-[-0.02em] leading-tight text-white">
            {activeOption.heading}
          </h1>
          <p className="mt-1.5 text-[14px] font-normal text-[#9a9a9f]">
            {activeOption.subtitle}
          </p>
        </div>

        {/* Language Cards */}
        <div className="mt-7 flex flex-col gap-3.5" role="radiogroup" aria-label={activeOption.heading}>
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.id === selectedLang;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setSelectedLang(option.id);
                  setConfirmedToast(null);
                }}
                className={`w-full min-h-[68px] flex items-center gap-3.5 px-4 py-3.5 rounded-[16px] text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] cursor-pointer ${
                  isSelected
                    ? 'bg-[#221911] border-[1.5px] border-[#f97316]'
                    : 'bg-[#1c1c1e] border border-[#2a2a2d] hover:bg-[#212124] hover:border-[#38383c]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
                    isSelected ? 'bg-[#362517]' : 'bg-[#262629]'
                  }`}
                >
                  {option.flag}
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[16px] font-semibold leading-snug transition-colors duration-150 ${
                      isSelected ? 'text-[#f97316]' : 'text-white'
                    }`}
                  >
                    {option.nativeName}
                  </div>
                  <div className="text-[13px] text-[#8e8e93] leading-snug mt-0.5">
                    {option.englishName}
                  </div>
                </div>

                {isSelected && (
                  <div
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-[#f97316] flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5 text-white" strokeWidth={2.75} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Area */}
      <div className="relative z-10 pt-6 mt-auto">
        {confirmedToast && (
          <div
            role="status"
            aria-live="polite"
            className="mb-3 text-center text-[13px] font-medium text-[#f97316]"
          >
            {confirmedToast}
          </div>
        )}

        <button
          type="button"
          onClick={handleContinue}
          className="w-full h-[54px] rounded-[16px] bg-[#f97316] hover:bg-[#ea6a0f] active:scale-[0.985] text-white font-semibold text-[16px] transition-all duration-150 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
        >
          {activeOption.cta}
        </button>
      </div>
    </div>
  );
};
