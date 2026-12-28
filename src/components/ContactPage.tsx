import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import {
  MAPS_SEARCH_QUERY,
  formatEgyptianPhoneForIntl,
  formatWhatsappNumber,
} from '../data/brandData';
import type { AdminTab, Language, SiteContentState } from '../types';

interface ContactPageProps {
  lang: Language;
  content: SiteContentState;
  onOpenAdmin: (tab?: AdminTab) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  lang,
  content,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const { settings } = content;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const confirmedPhone =
    settings.phoneConfirmed && settings.officialPhone.trim()
      ? formatEgyptianPhoneForIntl(settings.officialPhone)
      : '';
  const confirmedWa =
    settings.whatsappConfirmed && settings.officialWhatsapp.trim()
      ? formatWhatsappNumber(settings.officialWhatsapp)
      : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setFormError(
        isAr ? 'يرجى إدخال الاسم بالكامل.' : 'Please enter your full name.'
      );
      return;
    }
    if (cleanMsg.length < 6) {
      setFormError(
        isAr
          ? 'يرجى كتابة رسالتك أو استفسارك.'
          : 'Please enter your message or inquiry.'
      );
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Header */}
      <section className="bg-[#171311] text-[#FFF5E9] border-b border-[#B77A45]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'التواصل والموقع' : 'Contact & Location'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F8DFC5]">
                {isAr ? 'تواصل مع حميد أفندي' : 'Contact Hamid Afandi'}
              </h1>
              <p className="text-base text-[#FFF5E9]/75">
                {isAr
                  ? 'أمام كوبري نشا، نبروه، الدقهلية، مصر.'
                  : 'In front of Nasha Bridge, Nabaroh, Dakahlia, Egypt.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAdmin('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#B77A45]/50 text-[#F8DFC5] hover:bg-[#B77A45] hover:text-[#171311] rounded-md transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>
                {isAr
                  ? 'تأكيد الأرقام والروابط الرسمية'
                  : 'Confirm Official Numbers & Links'}
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Main Contact Details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold text-[#171311]">
                {isAr ? 'بيانات التواصل' : 'Direct Contact'}
              </h2>
              <p className="text-sm text-[#563522]">
                {isAr
                  ? 'يتم تفعيل أزرار الاتصال المباشر وواتساب تلقائياً فور تأكيد المالك للرقم الرسمي.'
                  : 'Direct Call and WhatsApp buttons activate automatically once the owner confirms the official number.'}
              </p>
            </div>

            <div className="divide-y divide-[#563522]/15 border-y border-[#563522]/15">
              {/* Address */}
              <div className="py-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#563522]/75">
                    {isAr ? 'العنوان' : 'Address'}
                  </p>
                  <p className="text-base font-bold text-[#171311] mt-0.5">
                    {isAr
                      ? 'أمام كوبري نشا، نبروه، الدقهلية، مصر'
                      : 'In front of Nasha Bridge, Nabaroh, Dakahlia, Egypt'}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="py-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#563522]/75">
                    {isAr ? 'رقم الهاتف الرسمي' : 'Official Phone Number'}
                  </p>
                  {confirmedPhone ? (
                    <a
                      href={`tel:${confirmedPhone}`}
                      dir="ltr"
                      className="text-lg font-bold text-[#171311] hover:text-[#B77A45] tabular-nums inline-block"
                    >
                      {confirmedPhone}
                    </a>
                  ) : (
                    <div className="space-y-1.5">
                      <p className="text-sm font-medium text-[#563522]">
                        {isAr
                          ? 'لم يتم تأكيد الرقم الرسمي بعد'
                          : 'Pending owner verification'}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenAdmin('contact')}
                        className="text-xs font-bold text-[#171311] underline underline-offset-4 cursor-pointer"
                      >
                        {isAr
                          ? 'مراجعة الأرقام المقترحة وتأكيد الرقم'
                          : 'Review directory candidates & confirm'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* WhatsApp */}
              <div className="py-5 flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#563522]/75">
                    {isAr ? 'واتساب الرسمي' : 'Official WhatsApp'}
                  </p>
                  {confirmedWa ? (
                    <a
                      href={`https://wa.me/${confirmedWa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="text-lg font-bold text-[#171311] hover:text-[#B77A45] tabular-nums inline-block"
                    >
                      {formatEgyptianPhoneForIntl(settings.officialWhatsapp)}
                    </a>
                  ) : (
                    <p className="text-sm text-[#563522]">
                      {isAr
                        ? 'بانتظار تأكيد رقم واتساب الرسمي من المالك.'
                        : 'Pending owner confirmation of official WhatsApp number.'}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="py-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#563522]/75">
                    {isAr ? 'البريد الإلكتروني' : 'Business Email'}
                  </p>
                  {settings.businessEmail.trim() ? (
                    <a
                      href={`mailto:${settings.businessEmail.trim()}`}
                      dir="ltr"
                      className="text-base font-bold text-[#171311] hover:text-[#B77A45] break-all"
                    >
                      {settings.businessEmail.trim()}
                    </a>
                  ) : (
                    <p className="text-sm text-[#563522]">
                      {isAr
                        ? 'قابل للإضافة من لوحة مراجعة المالك.'
                        : 'Editable via the owner review panel.'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Primary Contact Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              {confirmedPhone ? (
                <a
                  href={`tel:${confirmedPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isAr ? 'اتصل بنا' : 'Call Us'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAdmin('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#F8DFC5] text-[#563522] hover:bg-[#B77A45] hover:text-[#171311] text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isAr ? 'اتصل بنا (تأكيد الرقم)' : 'Call Us (Confirm #)'}</span>
                </button>
              )}

              {confirmedWa ? (
                <a
                  href={`https://wa.me/${confirmedWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#563522] hover:bg-[#171311] text-[#FFF5E9] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAdmin('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#563522]/30 text-[#563522] hover:bg-[#F8DFC5] text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp'}</span>
                </button>
              )}

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#171311]/30 text-[#171311] hover:bg-[#F8DFC5] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                <span>{isAr ? 'موقعنا على الخريطة' : 'Open Map'}</span>
              </a>
            </div>

            {/* Social Media */}
            <div className="pt-4 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#171311]">
                {isAr ? 'حسابات التواصل الاجتماعي' : 'Social Media'}
              </h3>
              {settings.facebookUrl || settings.instagramUrl || settings.tiktokUrl ? (
                <div className="flex flex-wrap gap-3">
                  {settings.facebookUrl && (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm font-medium border border-[#563522]/25 rounded-md hover:bg-[#F8DFC5] text-[#171311]"
                    >
                      Facebook
                    </a>
                  )}
                  {settings.instagramUrl && (
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm font-medium border border-[#563522]/25 rounded-md hover:bg-[#F8DFC5] text-[#171311]"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.tiktokUrl && (
                    <a
                      href={settings.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm font-medium border border-[#563522]/25 rounded-md hover:bg-[#F8DFC5] text-[#171311]"
                    >
                      TikTok
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#563522]/85">
                  {isAr
                    ? 'لم تتم إضافة روابط Facebook أو Instagram أو TikTok الرسمية بعد — يمكن للمالك إضافتها من لوحة المراجعة.'
                    : 'No official Facebook, Instagram, or TikTok links added yet — editable in the owner review panel.'}
                </p>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#F8DFC5]/50 border border-[#563522]/15 rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-[#171311] mb-2">
              {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className="text-sm text-[#563522] mb-6">
              {isAr
                ? 'استفسر عن الطلبات أو البن أو أي معلومات إضافية.'
                : 'Reach out with inquiries about our menu, coffee beans, or general information.'}
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#563522] mx-auto" />
                <h3 className="font-display text-2xl font-bold text-[#171311]">
                  {isAr ? 'تم استلام رسالتك بنجاح' : 'Message Recorded'}
                </h3>
                <p className="text-sm text-[#563522] max-w-md mx-auto">
                  {confirmedWa
                    ? isAr
                      ? 'يمكنك أيضاً إرسال الرسالة مباشرة عبر واتساب لتأكيد أسرع.'
                      : 'You can also send this inquiry directly via WhatsApp for faster response.'
                    : isAr
                      ? 'شكراً لتواصلك مع حميد أفندي. بمجرد اعتماد البريد الإلكتروني أو واتساب الرسمي سيتم تفعيل الإرسال المباشر.'
                      : 'Thank you for contacting Hamid Afandi. Direct delivery will activate once official email or WhatsApp is confirmed.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {confirmedWa && (
                    <a
                      href={`https://wa.me/${confirmedWa}?text=${encodeURIComponent(
                        `${name} (${phone}): ${message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#563522] text-[#FFF5E9] text-sm font-medium rounded-md hover:bg-[#171311]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{isAr ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-5 py-2.5 border border-[#563522]/30 text-[#171311] text-sm font-medium rounded-md hover:bg-[#FFF5E9] cursor-pointer"
                  >
                    {isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#171311]"
                    >
                      {isAr ? 'الاسم' : 'Full Name'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isAr ? 'أدخل اسمك' : 'Your name'}
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm text-[#171311] focus:outline-none focus:ring-2 focus:ring-[#B77A45]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#171311]"
                    >
                      {isAr ? 'رقم الهاتف (اختياري)' : 'Phone Number (Optional)'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={30}
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+20 1X XXXX XXXX"
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm text-[#171311] focus:outline-none focus:ring-2 focus:ring-[#B77A45]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#171311]"
                  >
                    {isAr ? 'رسالتك' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isAr ? 'اكتب استفسارك هنا...' : 'Write your message here...'
                    }
                    className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm text-[#171311] focus:outline-none focus:ring-2 focus:ring-[#B77A45] resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-800">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md transition-colors cursor-pointer"
                >
                  {isAr ? 'إرسال الرسالة' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Section */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'خريطة الموقع' : 'Google Maps'}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#171311]">
                {MAPS_SEARCH_QUERY}
              </h2>
              <p className="text-sm text-[#563522]">
                {settings.mapPinVerified
                  ? isAr
                    ? 'تم تأكيد الموقع الرسمي من المالك.'
                    : 'Verified business pin confirmed by the owner.'
                  : isAr
                    ? 'مساحة خريطة قابلة للتعديل حتى يؤكد المالك الدبوس الرسمي الدقيق على خرائط جوجل.'
                    : 'Editable map location placeholder until the owner confirms the exact Google Maps business pin.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'احصل على الاتجاهات' : 'Get Directions'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onOpenAdmin('brand')}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#563522]/30 text-[#563522] hover:bg-[#F8DFC5] text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{isAr ? 'تعديل رابط الخريطة' : 'Edit Map Pin'}</span>
              </button>
            </div>
          </div>

          <div className="w-full h-[380px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#563522]/20 bg-[#F8DFC5]/55">
            {settings.mapsEmbedUrl.trim() ? (
              <iframe
                src={settings.mapsEmbedUrl.trim()}
                title={MAPS_SEARCH_QUERY}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#171311] text-[#F8DFC5] flex items-center justify-center">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="space-y-2 max-w-lg">
                  <h3 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr
                      ? 'بانتظار تأكيد رابط الخريطة الرسمي'
                      : 'Official Map Pin Pending Owner Confirmation'}
                  </h3>
                  <p className="text-sm text-[#563522] leading-relaxed">
                    {isAr
                      ? 'لم يتم افتراض إحداثيات GPS غير مؤكدة. يمكن للمالك لصق رابط التضمين الرسمي من خرائط جوجل أو استخدام زر الاتجاهات للبحث المباشر عن "حميد أفندي – أمام كوبري نشا – نبروه – الدقهلية – مصر".'
                      : 'No unverified GPS coordinates have been assumed. The owner can paste the official Google Maps embed URL in the review editor, or visitors can open directions directly.'}
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <a
                    href={settings.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#B77A45] hover:bg-[#171311] text-[#171311] hover:text-[#FFF5E9] text-sm font-bold rounded-md transition-colors"
                  >
                    <span>
                      {isAr ? 'احصل على الاتجاهات' : 'Get Directions'}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenAdmin('brand')}
                    className="px-5 py-2.5 border border-[#563522]/35 text-[#171311] hover:bg-[#FFF5E9] text-sm font-medium rounded-md transition-colors cursor-pointer"
                  >
                    {isAr ? 'إضافة رابط التضمين (Embed URL)' : 'Add Embed URL'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </section>
    </div>
  );
};
