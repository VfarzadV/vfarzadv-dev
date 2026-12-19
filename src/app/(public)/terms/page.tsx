import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شرایط استفاده",
  description: "قوانین استفاده از VfarzadV Dev و ابزارهای آن.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <p className="text-xs font-medium text-sky-400">اطلاعات حقوقی</p>
        <h1 className="text-3xl font-bold text-white">شرایط استفاده</h1>
        <p className="text-sm text-slate-500">آخرین به‌روزرسانی: ۱۹ دی ۱۴۰۳</p>
      </header>
      <div className="space-y-5 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 text-sm leading-8 text-slate-300 sm:p-8">
        <section><h2 className="mb-2 text-base font-bold text-white">استفاده مجاز</h2><p>با استفاده از این وب‌سایت موافقت می‌کنید که از محتوا، ابزارها و کدها فقط مطابق قانون، اخلاق حرفه‌ای و رعایت حقوق مالکیت معنوی استفاده کنید.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">محتوا و کدهای نمونه</h2><p>محتوا و کدهای نمایش‌داده‌شده فقط برای اهداف آموزشی و نمونه ارائه می‌شوند. پیش از استفاده در محیط تولیدی، خودتان آن‌ها را بررسی، تست و ایمن کنید.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">مسئولیت استفاده از ابزارها</h2><p>نتیجه ابزارها، تبدیل‌ها و پیش‌نمایش‌ها ضمانت‌نامه صحت کامل، امنیت یا سازگاری تجاری نیست. استفاده از آن‌ها به عهده خود کاربر است.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">حقوق مالکیت معنوی</h2><p>به‌جز مواردی که منبع دیگری ذکر شده، طراحی، متن‌ها، کدهای اختصاصی و هویت بصری متعلق به فرزاد وطن‌دوست هستند. استفاده تجاری یا بازنشر باید با مجوز صورت گیرد.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">لینک‌های شخص ثالث</h2><p>لینک‌ها و سرویس‌های شخص ثالث تحت سیاست‌ها و مسئولیت خود آن‌ها هستند. هیچ تضمینی نسبت به محتوای آینده آن‌ها ارائه نمی‌شود.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">محدودیت مسئولیت</h2><p>در حد مجاز قانون، VfarzadV Dev مسئول خسارت مستقیم یا غیرمستقیم ناشی از استفاده یا عدم امکان استفاده از سایت نیست.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">تغییر شرایط</h2><p>این شرایط ممکن است به‌روز شوند. ادامه استفاده پس از انتشار تغییرات، به‌معنای پذیرش نسخه به‌روزشده است.</p></section>
      </div>
    </article>
  );
}
