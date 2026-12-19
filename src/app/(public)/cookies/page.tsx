import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سیاست کوکی‌ها",
  description: "نوع و کاربرد کوکی‌ها در VfarzadV Dev.",
};

export default function CookiePolicyPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <p className="text-xs font-medium text-sky-400">اطلاعات حقوقی</p>
        <h1 className="text-3xl font-bold text-white">سیاست کوکی‌ها</h1>
        <p className="text-sm text-slate-500">آخرین به‌روزرسانی: ۱۹ دی ۱۴۰۳</p>
      </header>
      <div className="space-y-5 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 text-sm leading-8 text-slate-300 sm:p-8">
        <section><h2 className="mb-2 text-base font-bold text-white">کوکی‌های ضروری</h2><p>این کوکی‌ها برای احراز هویت ادمین، حفظ نشست و اجرای امن بخش مدیریت لازم‌اند و بدون آن‌ها این بخش قابل استفاده نیست.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">کوکی‌های عملکردی و ترجیحی</h2><p>انتخاب رضایت کوکی‌ها در مرورگر ذخیره می‌شود تا هنگام بازگشت دوباره از شما سوال تکراری پرسیده نشود.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">آنالیتیکس اختیاری</h2><p>آنالیتیکس داخلی فقط با انتخاب «پذیرش همه» یا فعال‌کردن گزینه آنالیتیکس در تنظیمات فعال می‌شود. می‌توانید بدون تأثیر بر دسترسی به بخش‌های عمومی، فقط کوکی‌های ضروری را بپذیرید.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">مدیریت رضایت</h2><p>برای تغییر انتخاب، حافظه وب‌سایت یا local storage مرورگر را پاک کنید تا بنر رضایت مجدداً نمایش داده شود. پاک‌کردن کوکی‌ها و اطلاعات سایت ممکن است شما را از حساب ادمین خارج کند.</p></section>
      </div>
    </article>
  );
}
