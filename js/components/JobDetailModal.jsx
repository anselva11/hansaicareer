import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowLeft,
  Upload,
  FileText,
  Send,
  Mail,
} from 'lucide-react';
import { COMPANY_EMAIL } from '../data/careerData';
import { EASE_CORPORATE } from '../utils/motion';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  linkedin: '',
  coverNote: '',
  resumeName: '',
};

function buildApplicationMailto(job, formData, referenceCode) {
  const fullName = formData.fullName.trim();
  const subject = `Job Application: ${job.title} - ${fullName}`;

  const lines = [
    `Dear Hansai Shipping Line Recruitment Team,`,
    ``,
    `I would like to submit my application for the following position:`,
    ``,
    `--- Position Details ---`,
    `Position: ${job.title}`,
    `Department: ${job.department}`,
    `Location: ${job.location}`,
    `Employment Type: ${job.employmentType}`,
    `Reference ID: ${referenceCode}`,
    ``,
    `--- Candidate Information ---`,
    `Full Name: ${fullName}`,
    `Email Address: ${formData.email.trim()}`,
    `Phone Number: ${formData.phone.trim()}`,
    `LinkedIn Profile: ${formData.linkedin.trim() || 'Not provided'}`,
    `Resume / CV File: ${formData.resumeName}`,
  ];

  if (formData.coverNote.trim()) {
    lines.push(
      ``,
      `--- Cover Note ---`,
      formData.coverNote.trim()
    );
  }

  lines.push(
    ``,
    `Please find my Resume/CV (${formData.resumeName}) attached to this email.`,
    ``,
    `Best regards,`,
    fullName
  );

  const body = lines.join('\r\n');
  return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function JobDetailModal({ job, onClose }) {
  const [viewMode, setViewMode] = useState('details'); // 'details' | 'apply' | 'submitted'
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [referenceCode, setReferenceCode] = useState('');
  const [mailtoUrl, setMailtoUrl] = useState('');

  // Reset modal internal state whenever selected job changes
  useEffect(() => {
    setViewMode('details');
    setFormData(INITIAL_FORM);
    setErrors({});
    setReferenceCode('');
    setMailtoUrl('');
  }, [job]);

  // Escape key close & scroll lock
  useEffect(() => {
    if (!job) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [job, onClose]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFieldChange('resumeName', file.name);
    }
  };

  const validateAndSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (!formData.resumeName) nextErrors.resumeName = 'Please attach your CV or resume.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const code = `HSL-${Math.floor(100000 + Math.random() * 900000)}`;
    const generatedMailto = buildApplicationMailto(job, formData, code);

    setReferenceCode(code);
    setMailtoUrl(generatedMailto);
    setViewMode('submitted');

    window.location.href = generatedMailto;
  };

  return (
    <AnimatePresence>
      {job && (
        <motion.div
          key="job-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_CORPORATE }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#041229]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-job-title"
        >
          <motion.div
            key="job-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.36, ease: EASE_CORPORATE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-6 bg-[#061A38] text-white flex items-start justify-between gap-4 shrink-0">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/12 text-blue-100 border border-white/15 mb-3">
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {job.department}
                </span>
                <h2
                  id="modal-job-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                >
                  {job.title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-300" aria-hidden="true" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-300" aria-hidden="true" />
                    {job.employmentType}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-blue-300" aria-hidden="true" />
                    Experience: {job.experience}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Close position details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              <AnimatePresence mode="wait">
                {viewMode === 'details' && (
                  <motion.div
                    key="details-view"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_CORPORATE }}
                    className="space-y-7"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#0A244D] mb-2.5">
                        Job Description
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <DetailList
                      title="Responsibilities"
                      items={job.responsibilities}
                    />

                    <DetailList
                      title="Requirements"
                      items={job.requirements}
                    />

                    <DetailList
                      title="Preferred Qualifications"
                      items={job.preferredQualifications}
                    />

                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5">
                      <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#0A244D] mb-3">
                        What We Offer
                      </h3>
                      <ul className="space-y-2.5">
                        {job.whatWeOffer.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {viewMode === 'apply' && (
                  <motion.form
                    key="apply-view"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_CORPORATE }}
                    onSubmit={validateAndSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0A244D]">
                          Application Form
                        </h3>
                        <p className="text-sm text-slate-500">
                          Applying for {job.title} ({job.location})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setViewMode('details')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#0A244D] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        Back to Details
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="apply-fullName"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="apply-fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            handleFieldChange('fullName', e.target.value)
                          }
                          placeholder="Enter your full name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="apply-email"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="apply-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="apply-phone"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="apply-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleFieldChange('phone', e.target.value)
                          }
                          placeholder="+62 812 xxxx xxxx"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="apply-linkedin"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          LinkedIn Profile URL
                        </label>
                        <input
                          id="apply-linkedin"
                          type="url"
                          value={formData.linkedin}
                          onChange={(e) =>
                            handleFieldChange('linkedin', e.target.value)
                          }
                          placeholder="https://linkedin.com/in/..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="apply-resume"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Resume / CV (PDF or DOCX){' '}
                        <span className="text-red-600">*</span>
                      </label>
                      <label
                        htmlFor="apply-resume"
                        className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-dashed border-slate-300 hover:border-[#1D4ED8] bg-slate-50 hover:bg-[#EFF6FF]/40 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {formData.resumeName ? (
                            <FileText className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                          ) : (
                            <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                          )}
                          <span className="text-sm text-slate-600 truncate">
                            {formData.resumeName ||
                              'Click to upload your Resume / CV'}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#1D4ED8] shrink-0">
                          Browse File
                        </span>
                        <input
                          id="apply-resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {errors.resumeName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.resumeName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apply-coverNote"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Brief Introduction / Cover Note
                      </label>
                      <textarea
                        id="apply-coverNote"
                        rows={3}
                        value={formData.coverNote}
                        onChange={(e) =>
                          handleFieldChange('coverNote', e.target.value)
                        }
                        placeholder="Share relevant experience in shipping, logistics, or your motivation to join Hansai Shipping Line..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                      />
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setViewMode('details')}
                        className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0A244D] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Submit Application
                      </button>
                    </div>
                  </motion.form>
                )}

                {viewMode === 'submitted' && (
                  <motion.div
                    key="submitted-view"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_CORPORATE }}
                    className="py-8 text-center max-w-md mx-auto"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#EFF6FF] border border-blue-100 text-[#1D4ED8] flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0A244D]">
                      Email Application Ready
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-slate-800">
                        {formData.fullName}
                      </span>
                      . Your email draft for{' '}
                      <span className="font-semibold text-[#0A244D]">
                        {job.title}
                      </span>{' '}
                      to{' '}
                      <span className="font-semibold text-[#1D4ED8]">
                        {COMPANY_EMAIL}
                      </span>{' '}
                      has been prepared in your mail application.
                    </p>
                    <div className="mt-5 inline-block px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
                      Reference ID:{' '}
                      <span className="font-bold text-[#0A244D]">
                        {referenceCode}
                      </span>
                    </div>
                    <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                      Please make sure your CV file (
                      <span className="font-medium text-slate-700">
                        {formData.resumeName}
                      </span>
                      ) is attached in your mail app before sending.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={mailtoUrl}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#0A244D] text-white text-sm font-semibold transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Open Mail Client
                      </a>
                      <button
                        type="button"
                        onClick={onClose}
                        className="w-full sm:w-auto px-6 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Back to Open Positions
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Modal Sticky Footer (shown only in details view) */}
            {viewMode === 'details' && (
              <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
                <p className="text-xs sm:text-sm text-slate-500">
                  Ready to take the next step in your maritime & logistics career?
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setViewMode('apply')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#0A244D] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  Apply for This Position
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailList({ title, items }) {
  return (
    <div>
      <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#0A244D] mb-3">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-2 shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
