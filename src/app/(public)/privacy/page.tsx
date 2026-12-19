import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: "سیاست جمع‌آوری، استفاده و محافظت از داده‌ها در VfarzadV Dev.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <p className="text-xs font-medium text-sky-400">اطلاعات حقوقی</p>
        <h1 className="text-3xl font-bold text-white">سیاست حریم خصوصی</h1>
        <p className="text-sm text-slate-500">آخرین به‌روزرسانی: ۱۹ دی ۱۴۰۳</p>
      </header>

      <div className="space-y-5 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 text-sm leading-8 text-slate-300 sm:p-8">
        <section>
          <h2 className="mb-2 text-base font-bold text-white">دامنه این سیاست</h2>
          <p>این سیاست توضیح می‌دهد VfarzadV Dev هنگام استفاده از وب‌سایت، چه اطلاعاتی را پردازش می‌کند و از آن‌ها برای چه هدف‌هایی استفاده می‌شود.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">داده‌های ضروری</h2>
          <p>برای ورود امن به بخش مدیریت، اطلاعات احراز هویت از طریق Supabase پردازش می‌شود. این کوکی‌ها و نشست‌ها برای ورود، محافظت از حساب و جلوگیری از دسترسی غیرمجاز لازم هستند.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">آنالیتیکس و داده‌های اختیاری</h2>
          <p>فقط در صورت پذیرش آنالیتیکس اختیاری، داده‌های استفاده‌شده برای آمار کلی و بهبود تجربه ممکن است ثبت شوند؛ شامل نوع رویداد، مسیر صفحه و شناسه‌های فنی مرتبط با همان رویداد. نام، ایمیل یا اطلاعات حساس مستقیماً در رویدادهای آنالیتیکس ثبت نمی‌شود.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">اشتراک‌گذاری اطلاعات</h2>
          <p>اطلاعات با اشخاص ثالث برای تبلیغات هدفمند فروخته نمی‌شود. داده‌ها فقط در سرویس‌های زیرساختی مورد استفاده برای میزبانی، پایگاه داده و امنیت پردازش می‌شوند؛ از جمله Supabase برای ذخیره محتوا و احراز هویت.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">حقوق شما</h2>
          <p>می‌توانید رضایت آنالیتیکس اختیاری را از تنظیمات کوکی‌ها لغو کنید، درخواست حذف یا اصلاح داده‌های خود را بدهید و درباره نحوه پردازش اطلاعات سؤال کنید.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">تماس</h2>
          <p>برای سوالات حریم خصوصی، از طریق شبکه‌های معرفی‌شده در فوتر یا پورتفولیو شخصی با فرزاد وطن‌دوست ارتباط بگیرید.</p>
        </section>
      </div>
    </article>
  );
}
