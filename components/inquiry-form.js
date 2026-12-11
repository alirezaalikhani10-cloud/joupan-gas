'use client';

import { useState } from 'react';
import { Icon } from './icon';

export function InquiryForm({ locale, compact = false }) {
  const fa = locale === 'fa';
  const [sent, setSent] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className={`inquiry-form ${compact ? 'inquiry-form--compact' : ''}`} onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>{fa ? 'نام و نام خانوادگی' : 'Full name'} *</span>
          <input name="name" required autoComplete="name" placeholder={fa ? 'نام شما' : 'Your name'} />
        </label>
        <label>
          <span>{fa ? 'شماره تماس' : 'Phone number'} *</span>
          <input name="phone" type="tel" required autoComplete="tel" placeholder={fa ? 'شماره تماس' : 'Phone number'} />
        </label>
        <label>
          <span>{fa ? 'ایمیل سازمانی' : 'Business email'}</span>
          <input name="email" type="email" autoComplete="email" placeholder="name@company.com" />
        </label>
        <label>
          <span>{fa ? 'حوزه درخواست' : 'Inquiry type'}</span>
          <select name="inquiryType" defaultValue="">
            <option value="" disabled>{fa ? 'انتخاب کنید' : 'Select one'}</option>
            <option>{fa ? 'مشعل صنعتی' : 'Industrial burner'}</option>
            <option>{fa ? 'مشعل بویلری' : 'Boiler burner'}</option>
            <option>{fa ? 'دمنده و مکنده' : 'Blowers & exhausters'}</option>
            <option>{fa ? 'پروژه سفارشی' : 'Custom project'}</option>
            <option>{fa ? 'سایر موارد' : 'Other'}</option>
          </select>
        </label>
        <label className="form-grid__wide">
          <span>{fa ? 'شرح نیاز یا مشخصات پروژه' : 'Project requirements or details'} *</span>
          <textarea name="message" rows="4" required placeholder={fa ? 'نوع فرایند، ظرفیت یا مدل موردنظر را توضیح دهید...' : 'Describe the process, capacity or model you need...'} />
        </label>
      </div>
      <div className="form-submit-row">
        <button type="submit" className="button button--red">{fa ? 'ثبت درخواست اولیه' : 'Submit initial inquiry'} <Icon name="arrow" size={16} /></button>
        <small>{fa ? 'در این نسخه، فرم نمایشی است و هنوز به سامانه دریافت استعلام متصل نشده.' : 'This is a front-end preview; inquiry storage is not connected yet.'}</small>
      </div>
      {sent && <p className="form-notice" role="status">{fa ? 'اطلاعات فرم در این پیش‌نمایش ارسال نشده است. اتصال به سامانه دریافت درخواست در مرحله بک‌اند انجام می‌شود.' : 'This preview does not transmit or store your inquiry. Server-side submission will be connected in the backend phase.'}</p>}
    </form>
  );
}
