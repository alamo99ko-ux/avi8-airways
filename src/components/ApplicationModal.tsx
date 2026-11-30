import { FormEvent, useState } from 'react';
import { Check, Copy, MessageSquare, Send, X } from 'lucide-react';
import { COUNSELORS, Language } from '../data/avi8Content';

interface ApplicationModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function ApplicationModal({ open, onClose, lang }: ApplicationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [license, setLicense] = useState('CPL / IR / MEP');
  const [hours, setHours] = useState('');
  const [note, setNote] = useState('');
  const [advisorId, setAdvisorId] = useState('cindy');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const selectedAdvisor = COUNSELORS.find((c) => c.id === advisorId) || COUNSELORS[0];

  const formattedMessage =
    lang === 'ko'
      ? `[AVi8 Airways 부기장 상담신청]\n- 성함: ${name}\n- 연락처: ${phone}\n- 보유 면장: ${license}\n- 총 비행시간: ${hours || '미기입'}\n- 문의사항: ${note || '기종전환 및 500시간 분할납부 상담 희망'}`
      : `[AVi8 Airways First Officer Inquiry]\n- Name: ${name}\n- Contact: ${phone}\n- License: ${license}\n- Total Flight Hours: ${hours || 'N/A'}\n- Message: ${note || 'Type Rating & 500-hr instalment consultation'}`;

  const smsHref = `sms:${selectedAdvisor.phoneRaw}?body=${encodeURIComponent(formattedMessage)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-apply-title"
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 id="modal-apply-title" className="text-lg font-bold text-slate-900">
              {lang === 'ko' ? '부기장 입사·훈련 상담 신청서' : 'First Officer Consultation Form'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ko'
                ? '작성하신 내용은 담당자 문자 발송 또는 복사용 요약으로 바로 연결됩니다.'
                : 'Generates a structured inquiry ready to send via SMS to your selected advisor.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'ko' ? '성함 *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ko' ? '홍길동' : 'Jane Doe'}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'ko' ? '연락처 *' : 'Mobile / Contact *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'ko' ? '보유 면장' : 'Pilot License Held'}
                  </label>
                  <select
                    value={license}
                    onChange={(e) => setLicense(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
                  >
                    <option value="CPL / IR / MEP">CPL / IR / MEP</option>
                    <option value="Frozen ATPL">Frozen ATPL</option>
                    <option value="ATPL">ATPL</option>
                    <option value="Student / Preparing">
                      {lang === 'ko' ? '면장 취득 예정' : 'License In Progress'}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'ko' ? '총 비행시간 (Hours)' : 'Total Flight Hours'}
                  </label>
                  <input
                    type="text"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    placeholder={lang === 'ko' ? '예: 250시간' : 'e.g. 250 hrs'}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'ko' ? '상담 희망 담당자' : 'Preferred Advisor'}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {COUNSELORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setAdvisorId(c.id)}
                      className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        advisorId === c.id
                          ? 'border-sky-600 bg-sky-50 text-slate-900'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        {lang === 'ko' ? c.nameKo : c.nameEn}
                      </div>
                      <div className="text-xs font-mono text-slate-500 mt-0.5">
                        {c.phoneDisplay}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'ko' ? '추가 문의사항' : 'Additional Questions'}
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    lang === 'ko'
                      ? '12월 즉시 훈련시작 일정, 분할납부, 급여·처우 등 문의사항을 남겨주세요.'
                      : 'Questions about December training start, instalment plan, etc.'
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  {lang === 'ko' ? '취소' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold bg-sky-700 hover:bg-sky-800 text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'ko' ? '신청 내용 생성하기' : 'Prepare Inquiry'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                {formattedMessage}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={smsHref}
                  className="flex-1 px-4 py-3 min-h-[44px] rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>
                    {lang === 'ko'
                      ? `${selectedAdvisor.nameKo}에게 문자로 바로 발송`
                      : `Send SMS to ${selectedAdvisor.nameEn}`}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-sky-700" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copied
                      ? lang === 'ko'
                        ? '내용 복사 완료'
                        : 'Copied'
                      : lang === 'ko'
                        ? '내용 복사'
                        : 'Copy Text'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
              >
                {lang === 'ko' ? '입력 내용 수정하기' : 'Edit details'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
