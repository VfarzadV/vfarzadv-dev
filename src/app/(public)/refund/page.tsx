import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سیاست بازپرداخت",
  description: "سیاست بازپرداخت و لغو پرداخت برای خدمات VfarzadV.",
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <p className="text-xs font-medium text-sky-400">اطلاعات حقوقی</p>
        <h1 className="text-3xl font-bold text-white">سیاست بازپرداخت</h1>
        <p className="text-sm text-slate-500">آخرین به‌روزرسانی: ۱۹ دی ۱۴۰۳</p>
      </header>
      <div className="space-y-5 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 text-sm leading-8 text-slate-300 sm:p-8">
        <section><h2 className="mb-2 text-base font-bold text-white">وضعیت فعلی فروش</h2><p>در حال حاضر این وب‌سایت اصلی‌ترین راه ارائه ابزارها، مقالات و پروژه‌ها است و از طریق خود سایت فروش یا دریافت پرداخت مستقیم محصول فعال ندارد.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">سفارش و قرارداد آینده</h2><p>اگر در آینده خدماتی با دریافت پرداخت ارائه شود، شرایط لغو، بازپرداخت، موعد تحویل و استثناها پیش از پرداخت به‌طور واضح در همان پیشنهاد یا فاکتور اعلام می‌شوند.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">پرداخت اشتباه یا تکراری</h2><p>در صورت ثبت شدن پرداخت اشتباه یا تکراری برای خدمات توافق‌شده خارج از این سایت، می‌توانید با ارائه اطلاعات پرداخت ظرف مدت قابل قبول از نظر قانون و قوانین درگاه، درخواست بررسی و بازپرداخت بدهید.</p></section>
        <section><h2 className="mb-2 text-base font-bold text-white">حقوق قانونی</h2><p>این سیاست حقوق کاربر را طبق قوانین ایران و قوانین بازارهای مربوط محدود نمی‌کند و هر درخواست طبق قرارداد، مستندات و قانون جاری بررسی می‌شود.</p></section>
      </div>
    </article>
  );
}
