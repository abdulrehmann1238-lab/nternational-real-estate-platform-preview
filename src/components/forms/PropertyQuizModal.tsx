import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

interface PropertyQuizModalProps {
  open: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    key: 'goal',
    question: 'What is your primary goal?',
    options: ['Investment', 'Personal Residence', 'Holiday Home'],
  },
  {
    key: 'market',
    question: 'Which market interests you?',
    options: ['Dubai', 'Abu Dhabi', 'Other International'],
  },
  {
    key: 'budget',
    question: 'What is your target budget?',
    options: ['Under AED 500K', 'AED 500K–1M', 'AED 1M–2M', 'AED 2M–5M', 'AED 5M+'],
  },
  {
    key: 'type',
    question: 'What type of property?',
    options: ['Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Flexible'],
  },
  {
    key: 'bedrooms',
    question: 'Preferred bedrooms?',
    options: ['Studio / 1 BR', '2 Bedrooms', '3 Bedrooms', '4+ Bedrooms'],
  },
  {
    key: 'completion',
    question: 'Preferred completion timeline?',
    options: ['Ready', 'Within 12 months', '1–3 years', 'Flexible'],
  },
  {
    key: 'payment',
    question: 'Preferred payment plan?',
    options: ['Flexible', 'Construction-linked', 'Post-handover', 'No preference'],
  },
  {
    key: 'timing',
    question: 'When are you planning to purchase?',
    options: ['Immediately', 'Within 3 months', 'Within 6 months', 'Just exploring'],
  },
];

export const PropertyQuizModal: React.FC<PropertyQuizModalProps> = ({ open, onClose }) => {
  const { addLead } = usePlatform();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({ name: '', email: '', phone: '', country: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const isContactStep = step === STEPS.length;
  const current = STEPS[step];

  const handleSelect = (opt: string) => {
    setAnswers((prev) => ({ ...prev, [current.key]: opt }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      country: contact.country || 'United Arab Emirates',
      source: 'Property Quiz',
      message: `Goal: ${answers.goal || '—'} | Market: ${answers.market || '—'} | Budget: ${
        answers.budget || '—'
      } | Type: ${answers.type || '—'} | Beds: ${answers.bedrooms || '—'} | Timeline: ${
        answers.timing || '—'
      }`,
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setStep(0);
    setAnswers({});
    setContact({ name: '', email: '', phone: '', country: '' });
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#242723]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE5DC]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Tailored Advisory
            </span>
            <h3 className="text-lg font-semibold text-[#242723]">Property Matching Experience</h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-lg border border-[#DCD8CF] hover:border-[#242723] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#E9EEE8] flex items-center justify-center text-[#45544A]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-semibold text-[#242723]">
              Your tailored shortlist is being prepared
            </h4>
            <p className="text-sm text-[#74796F] max-w-md mx-auto">
              Thank you, {contact.name}. Your preferences have been recorded in our advisory desk
              (and are now visible in the Admin Leads view).
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] cursor-pointer"
            >
              Return to Website
            </button>
          </div>
        ) : (
          <div className="mt-6">
            {/* Progress */}
            <div className="flex items-center justify-between text-xs text-[#74796F] mb-2">
              <span>
                Step {step + 1} of {STEPS.length + 1}
              </span>
              <span>{Math.round(((step + 1) / (STEPS.length + 1)) * 100)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#EAE5DC] rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-[#B59A72] transition-all duration-300"
                style={{ width: `${((step + 1) / (STEPS.length + 1)) * 100}%` }}
              />
            </div>

            {!isContactStep ? (
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-[#242723]">{current.question}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.options.map((opt) => {
                    const selected = answers[current.key] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelect(opt)}
                        className={`text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#242723] text-[#F8F7F3] border-[#242723]'
                            : 'bg-[#F8F7F3] text-[#242723] border-[#DCD8CF] hover:border-[#B59A72]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-6 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCD8CF] text-sm disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] cursor-pointer"
                  >
                    <span>Continue</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="text-xl font-semibold text-[#242723]">
                  Where should we send your curated shortlist?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp *"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                  />
                  <input
                    type="text"
                    placeholder="Country of Residence"
                    value={contact.country}
                    onChange={(e) => setContact({ ...contact, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCD8CF] text-sm cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] cursor-pointer"
                  >
                    Receive My Shortlist
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
