import React, { useState } from 'react';
import { Clock, Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    date: '',
    eventType: '',
    guestCount: '',
    region: '',
    name: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
    setFormData({
      date: '',
      eventType: '',
      guestCount: '',
      region: '',
      name: '',
      phone: '',
      message: '',
    });
  };

  const inputClasses =
    'w-full bg-white border border-warm-beige rounded-xl px-4 py-3 text-brown placeholder-brown/40 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition';

  const eventOptions = [
    '돌잔치(전통)',
    '돌잔치(현대)',
    '환갑연',
    '칠순연',
    '팔순연',
    '기타',
  ];

  return (
    <section id="contact" className="bg-cream py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-block w-12 h-0.5 bg-gold mb-4" />
          <p className="font-serif text-gold text-sm tracking-widest uppercase mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-dark mb-4">
            상담 및 예약 문의
          </h2>
          <p className="text-brown/70 text-lg max-w-md mx-auto">
            소중한 행사의 상차림, 편하게 상담해 드립니다.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {/* 행사 예정일 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  행사 예정일
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClasses}
                  required
                />
              </div>

              {/* 행사 종류 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  행사 종류
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className={inputClasses}
                  required
                >
                  <option value="" disabled>
                    선택해 주세요
                  </option>
                  {eventOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 예상 인원 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  예상 인원
                </label>
                <input
                  type="number"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  placeholder="예) 30명"
                  className={inputClasses}
                  min="1"
                  required
                />
              </div>

              {/* 희망 지역 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  희망 지역
                </label>
                <input
                  type="text"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  placeholder="예) 서울 강남구"
                  className={inputClasses}
                  required
                />
              </div>

              {/* 성함 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  성함
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClasses}
                  required
                />
              </div>

              {/* 연락처 */}
              <div>
                <label className="block text-sm font-medium text-brown mb-1.5">
                  연락처
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="010-0000-0000"
                  className={inputClasses}
                  required
                />
              </div>
            </div>

            {/* 추가 요청사항 */}
            <div>
              <label className="block text-sm font-medium text-brown mb-1.5">
                추가 요청사항
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="요청사항이 있으시면 자유롭게 작성해 주세요."
                className={inputClasses + ' resize-none'}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gold text-white py-4 rounded-xl text-lg font-semibold hover:bg-gold-dark transition flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              문의 접수하기
            </button>
          </form>

          {/* Side Info Panel */}
          <div className="space-y-6 lg:pt-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
              <h3 className="text-lg font-bold text-brown-dark mb-1">
                연락처 안내
              </h3>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-brown-dark">영업 시간</p>
                  <p className="text-sm text-brown/70">월~토 09:00 - 22:00</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-brown-dark">전화</p>
                  <a
                    href="tel:02-1234-5678"
                    className="text-sm text-brown/70 hover:text-gold transition"
                  >
                    010-3046-7773
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-brown-dark">이메일</p>
                  <a
                    href="mailto:info@jungdam.co.kr"
                    className="text-sm text-brown/70 hover:text-gold transition"
                  >
                    raelparty@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-brown-dark">주소</p>
                  <p className="text-sm text-brown/70">
                    서울시 강서구 수명로 31, 3층 더라엘파티
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
