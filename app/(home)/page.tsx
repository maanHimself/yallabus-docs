import Image from 'next/image';
import { cn } from '@/lib/cn';
import Link from 'next/link';
import { cva } from 'class-variance-authority';
import {
  BatteryChargingIcon,
  CreditCardIcon,
  FileIcon,
  FileTextIcon,
  Heart,
  MapPinIcon,
  SearchIcon,
  TicketIcon,
  TimerIcon,
} from 'lucide-react';
import {
  Hero,
  AgnosticBackground,
  PreviewImages,
  Writing,
  Marquee,
} from './page.client';
import ShadcnImage from './shadcn.png';
import StoryImage from './story.png';
import CLIImage from './cli.png';
import Bg2Image from './bg-2.png';

const headingVariants = cva('font-medium tracking-tight', {
  variants: {
    variant: {
      h2: 'text-3xl lg:text-4xl',
      h3: 'text-xl lg:text-2xl',
    },
  },
});

const buttonVariants = cva(
  'inline-flex justify-center px-5 py-3 rounded-full font-medium tracking-tight transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-brand text-brand-foreground hover:bg-brand-200',
        secondary: 'border bg-fd-secondary text-fd-secondary-foreground hover:bg-fd-accent',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

const cardVariants = cva('rounded-2xl text-sm p-6 bg-origin-border shadow-lg', {
  variants: {
    variant: {
      secondary: 'bg-brand-secondary text-brand-secondary-foreground',
      default: 'border bg-fd-card',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export default function Page() {
  return (
    <main className="text-landing-foreground pt-4 pb-6 dark:text-landing-foreground-dark md:pb-12">
      <div className="relative flex min-h-[600px] h-[70vh] max-h-[900px] border rounded-2xl overflow-hidden mx-auto w-full max-w-[1400px] bg-origin-border">
        <Hero />
        <div className="flex flex-col z-2 px-4 size-full md:p-12 max-md:items-center max-md:text-center">
          <p className="mt-12 text-xs text-brand font-medium rounded-full p-2 border border-brand/50 w-fit">
            منصة إدارة الحافلات التي يحبها المشغلون.
          </p>
          <h1 className="text-4xl my-8 leading-tighter font-medium xl:text-5xl xl:mb-12">
            أدِر أسطولك
            <br className="md:hidden" /> بكل سهولة،
            <br />
            على <span className="text-brand">طريقتك</span>.
          </h1>
          <div className="flex flex-row items-center justify-center gap-4 flex-wrap w-fit">
            <Link href="/docs/getting-started" className={cn(buttonVariants(), 'max-sm:text-sm')}>
              ابدأ الآن
            </Link>
            <a
              href="https://driver.yallabus.app"
              target="_blank"
              rel="noreferrer noopener"
              className={cn(buttonVariants({ variant: 'secondary' }), 'max-sm:text-sm')}
            >
              افتح لوحة التحكم
            </a>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-10 mt-12 px-6 mx-auto w-full max-w-[1400px] md:px-12 lg:grid-cols-2 lg:mt-20">
        <p className="text-2xl tracking-tight leading-snug font-light col-span-full md:text-3xl xl:text-4xl">
          يلا باص هو نظام <span className="text-brand font-medium">متكامل</span> لإدارة
          وتشغيل <span className="text-brand font-medium">الحافلات</span>، صُمم بعناية من فريق{' '}
          <span className="text-brand font-medium">يلا باص</span>. أدوات قوية لإدارة الحجوزات،
          الرحلات، الأسطول، السائقين، والشؤون المالية — كل ما تحتاجه في مكان واحد.
        </p>
        <div className="relative p-4 rounded-2xl col-span-full z-2 overflow-hidden md:p-8">
          <Image
            src={CLIImage}
            alt=""
            className="absolute inset-0 size-full object-top object-cover -z-1"
          />
          <div className="mx-auto w-full max-w-[900px] p-2 bg-fd-card text-fd-card-foreground border rounded-2xl shadow-lg">
            <div className="flex flex-row gap-2 items-center mb-2">
              <h2 className="text-brand content-center font-bold border-2 border-brand/50 px-3 py-1 rounded-xl text-sm">
                نظرة سريعة
              </h2>
              <p className="text-xs text-fd-muted-foreground">لوحة التحكم الرئيسية</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
              <div className="bg-fd-secondary rounded-xl p-3 text-center border">
                <p className="text-xl font-bold text-brand">١٢</p>
                <p className="text-[10px] text-fd-muted-foreground">رحلات اليوم</p>
              </div>
              <div className="bg-fd-secondary rounded-xl p-3 text-center border">
                <p className="text-xl font-bold text-brand">٨٧</p>
                <p className="text-[10px] text-fd-muted-foreground">حجز جديد</p>
              </div>
              <div className="bg-fd-secondary rounded-xl p-3 text-center border">
                <p className="text-xl font-bold text-brand">٩٤٪</p>
                <p className="text-[10px] text-fd-muted-foreground">نسبة الإشغال</p>
              </div>
              <div className="bg-fd-secondary rounded-xl p-3 text-center border">
                <p className="text-xl font-bold text-brand">٢٣</p>
                <p className="text-[10px] text-fd-muted-foreground">حافلة نشطة</p>
              </div>
            </div>

            <div className="bg-fd-secondary rounded-xl border shadow-md">
              <div className="flex flex-row items-center gap-2 border-b p-2 text-fd-muted-foreground">
                <MapPinIcon className="size-4" />
                <span className="text-xs font-medium">الرحلات النشطة</span>
                <div className="ms-auto me-2 size-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="p-3 space-y-2.5">
                {[
                  { route: 'صنعاء ← عدن', bus: 'حافلة #42', driver: 'أحمد', progress: 67, status: 'في الطريق' },
                  { route: 'عدن ← تعز', bus: 'حافلة #17', driver: 'محمد', progress: 34, status: 'في الطريق' },
                  { route: 'تعز ← صنعاء', bus: 'حافلة #31', driver: 'يوسف', progress: 0, status: 'جاهزة' },
                ].map((trip) => (
                  <div key={trip.route} className="flex items-center gap-3 text-sm">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-fd-card-foreground">{trip.route}</span>
                        <span className="text-[10px] text-fd-muted-foreground">{trip.bus} · {trip.driver}</span>
                      </div>
                      <div className="w-full bg-fd-muted rounded-full h-1">
                        <div className="bg-brand h-1 rounded-full transition-all" style={{ width: `${trip.progress}%` }} />
                      </div>
                    </div>
                    <span className={cn(
                      'text-[10px] px-2 py-0.5 rounded-full shrink-0',
                      trip.progress > 0
                        ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                        : 'bg-neutral-500/20 text-neutral-600 dark:text-neutral-400',
                    )}>
                      {trip.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Feedback />
        <Aesthetics />

        <AnybodyCanWrite />

        <ForEngineers />
        <OpenSource />
      </div>
    </main>
  );
}

function Story() {
  return (
    <div className="relative col-span-full min-h-[570px] px-2 py-6 rounded-2xl z-2 border shadow-md">
      <Image
        src={StoryImage}
        alt=""
        className="absolute inset-0 size-full -z-1 pointer-events-none object-cover object-top rounded-2xl"
      />

      <div className="w-full m-auto max-w-[500px] text-start shadow-xl p-2 bg-fd-card/80 backdrop-blur-md rounded-xl border shadow-black/50 dark:bg-fd-card/50">
        <div className="pt-3 px-3">
          <h2
            className={cn(
              headingVariants({
                className: 'mb-4',
                variant: 'h3',
              }),
            )}
          >
            تتبع الرحلات المباشر
          </h2>
          <p className="text-sm mb-4">
            صُمم لمشغلي الأساطيل — تابع كل حافلة على كل مسار في الوقت الفعلي
            عبر خريطة تفاعلية.
          </p>
          <Link
            href="/docs/trips"
            className={cn(buttonVariants({ variant: 'primary', className: 'text-sm py-2 mb-4' }))}
          >
            استكشف
          </Link>
        </div>
        <div className="rounded-lg border bg-fd-secondary p-4 text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium">صنعاء ← عدن</span>
            <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
              في الطريق
            </span>
          </div>
          <div className="flex items-center justify-between text-fd-muted-foreground">
            <span>حافلة #42 · السائق: أحمد</span>
            <span>٦٧٪ مكتمل</span>
          </div>
          <div className="w-full bg-fd-muted rounded-full h-1.5">
            <div className="bg-brand h-1.5 rounded-full w-[67%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Aesthetics() {
  return (
    <>
      <div
        className={cn(
          cardVariants({
            variant: 'secondary',
            className: 'flex items-center justify-center p-0',
          }),
        )}
      >
        <PreviewImages />
      </div>
      <div className={cn(cardVariants(), 'flex flex-col')}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          تصميم أنيق، تحكم كامل.
        </h3>
        <p className="mb-4">
          يلا باص يوفر لوحة تحكم عصرية ونظيفة مع تخصيص عميق يناسب سير عمل شركتك.
        </p>
        <p className="mb-4">تحكم كامل في الصلاحيات والإعدادات والمظهر.</p>
        <Image
          src={ShadcnImage}
          alt="لوحة التحكم"
          className="mt-auto rounded-xl border shadow-md"
        />
      </div>
    </>
  );
}

function AnybodyCanWrite() {
  return (
    <Writing
      tabs={{
        writer: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="bg-fd-card border rounded-xl shadow-lg overflow-hidden">
              <div className="bg-fd-secondary px-4 py-2 border-b flex items-center gap-2 text-fd-muted-foreground text-xs font-medium">
                <TicketIcon className="size-3.5" />
                لوحة الحجوزات
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-green-500" />
                    <div>
                      <p className="text-sm font-medium">حجز #1042</p>
                      <p className="text-xs text-fd-muted-foreground">صنعاء ← ��دن · علي محمد</p>
                    </div>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">مؤكد</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">حجز #1043</p>
                      <p className="text-xs text-fd-muted-foreground">تعز ← صنعاء · سارة أحمد</p>
                    </div>
                  </div>
                  <span className="text-xs bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full">معلق</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-green-500" />
                    <div>
                      <p className="text-sm font-medium">حجز #1044</p>
                      <p className="text-xs text-fd-muted-foreground">عدن ← تعز · خالد يوسف</p>
                    </div>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">مؤكد</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-xs text-fd-muted-foreground">
                  <span>٣ حجوزات اليوم</span>
                  <span className="text-brand font-medium">عرض الكل ←</span>
                </div>
              </div>
            </div>
            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                حجوزات بسيطة وسريعة.
              </h3>
              <p>
                نظام حجز مبسط يستطيع أي موظف إتقانه، مع ميزات قوية تحت الغطاء.
              </p>
              <ul className="text-xs list-disc list-inside mt-8">
                <li>إنشاء حجوزات في ثوانٍ</li>
                <li>خرائط مقاعد لحظية</li>
                <li>تسعير تذاكر مرن</li>
                <li>إدارة الإلغاء والاسترداد</li>
                <li>إشعارات الركاب</li>
                <li>تذاكر مطبوعة ورقمية</li>
                <li>سجل الحجوزات والبحث</li>
              </ul>
            </div>
          </div>
        ),
        developer: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="bg-fd-card border rounded-xl shadow-lg overflow-hidden">
              <div className="bg-fd-secondary px-4 py-2 border-b flex items-center gap-2 text-fd-muted-foreground text-xs font-medium">
                <MapPinIcon className="size-3.5" />
                إدارة الرحلات
              </div>
              <div className="p-4 space-y-3">
                <div className="p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">صنعاء ← عدن</span>
                    <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full">في الطريق</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-fd-muted-foreground mb-2">
                    <span>حافلة #42 · السائق: أحمد</span>
                    <span>٦٧٪</span>
                  </div>
                  <div className="w-full bg-fd-muted rounded-full h-1.5">
                    <div className="bg-brand h-1.5 rounded-full w-[67%]" />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">عدن ← تعز</span>
                    <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">جاهزة</span>
                  </div>
                  <div className="text-xs text-fd-muted-foreground">
                    حافلة #17 · السائق: محمد · المغادرة: ٠٨:٠٠ ص
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-fd-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">تعز ← صنعاء</span>
                    <span className="text-xs bg-neutral-500/20 text-neutral-600 dark:text-neutral-400 px-2 py-0.5 rounded-full">مجدولة</span>
                  </div>
                  <div className="text-xs text-fd-muted-foreground">
                    حافلة #31 · السائق: يوسف · المغادرة: ١٠:٠٠ ص
                  </div>
                </div>
              </div>
            </div>
            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                تحكم كامل بالرحلات.
              </h3>
              <p>
                أنشئ وجدوِل وراقب الرحلات من البداية للنهاية. عيّن الحافلات والسائقين، وتابع التقدم مباشرة.
              </p>
              <ul className="text-xs list-disc list-inside mt-8">
                <li>إنشاء وجدولة الرحلات</li>
                <li>تعيين الحافلات والسائقين</li>
                <li>تتبع GPS لحظي</li>
                <li>إدارة المسارات والمحطات</li>
                <li>تقارير التأخير والحوادث</li>
                <li>تحليلات أداء الرحلات</li>
                <li>قوالب رحلات متكررة</li>
              </ul>
            </div>
          </div>
        ),
        automation: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="bg-fd-card border rounded-xl shadow-lg overflow-hidden">
              <div className="bg-fd-secondary px-4 py-2 border-b flex items-center gap-2 text-fd-muted-foreground text-xs font-medium">
                <CreditCardIcon className="size-3.5" />
                التقارير المالية
              </div>
              <div className="p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-fd-secondary text-center">
                    <p className="text-lg font-bold text-brand">٢.٥M</p>
                    <p className="text-xs text-fd-muted-foreground">إجمالي الإيرادات (ر.ي)</p>
                  </div>
                  <div className="p-3 rounded-lg bg-fd-secondary text-center">
                    <p className="text-lg font-bold text-brand">٣,٨٤٧</p>
                    <p className="text-xs text-fd-muted-foreground">إجمالي الحجوزات</p>
                  </div>
                  <div className="p-3 rounded-lg bg-fd-secondary text-center">
                    <p className="text-lg font-bold text-brand">٨٧٪</p>
                    <p className="text-xs text-fd-muted-foreground">متوسط الإشغال</p>
                  </div>
                  <div className="p-3 rounded-lg bg-fd-secondary text-center">
                    <p className="text-lg font-bold text-brand">٤٥٦</p>
                    <p className="text-xs text-fd-muted-foreground">رحلات مكتملة</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-fd-secondary">
                  <div className="flex-1 flex flex-col gap-1">
                    {[85, 92, 78, 95, 88, 91, 87].map((v, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[10px] text-fd-muted-foreground w-6">{['سبت', 'أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع'][i]}</span>
                        <div className="flex-1 bg-fd-muted rounded-full h-1.5">
                          <div className="bg-brand h-1.5 rounded-full" style={{ width: `${v}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                تقارير محدّثة دائماً.
              </h3>
              <p>
                تقارير مالية وتشغيلية شاملة تُحدّث لحظياً — الإيرادات، المصروفات، نسب الإشغال، أداء السائقين، كل شيء في مكان واحد.
              </p>
              <ul className="text-xs list-disc list-inside mt-8">
                <li>تتبع الإيرادات والمصروفات</li>
                <li>ربحية كل مسار</li>
                <li>تقارير أداء السائقين</li>
                <li>تحليلات نسب الإشغال</li>
                <li>تصدير PDF و Excel</li>
                <li>منشئ تقارير مخصصة</li>
              </ul>
            </div>
          </div>
        ),
      }}
    />
  );
}

const feedback = [
  {
    avatar: 'https://i.pravatar.cc/150?img=11',
    user: 'أحمد السيد',
    role: 'مدير الأسطول، شركة النقل الحديث',
    message: `يلا باص غيّر طريقة إدارتنا للأسطول بالكامل. عمليات كانت تأخذ ساعات أصبحت تتم في دقائق.\n\nنظام الحجز وحده وفّر علينا ٣٠٪ من التكاليف الإدارية.`,
  },
  {
    avatar: 'https://i.pravatar.cc/150?img=12',
    user: 'سارة علي',
    role: 'مديرة العمليات',
    message: `نقلة نوعية من نظامنا الورقي القديم. التتبع المباشر للرحلات والتقارير الآلية غيّرت قواعد اللعبة لأعمالنا.`,
  },
  {
    avatar: 'https://i.pravatar.cc/150?img=33',
    user: 'محمد عبدالله',
    role: 'المدير التنفيذي، خطوط إكسبرس',
    message: 'يلا باص هو أفضل منصة لإدارة الحافلات استخدمناها — بلا منازع.',
  },
  {
    avatar: 'https://i.pravatar.cc/150?img=53',
    user: 'فاطمة حسن',
    role: 'رئيسة خدمة العملاء',
    message: `السائقون يحبون التطبيق، العملاء يحبون إشعارات SMS، وأنا أحب لوحة التحكم. الكل يفوز.`,
  },
];

function Feedback() {
  return (
    <>
      <div className={cn(cardVariants())}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          منصة يحبها المشغلون.
        </h3>
        <p className="mb-6">
          يثق بها مشغلو الحافلات وشركات النقل في المنطقة — تتطور يومياً لتكون الحل الأمثل لإدارة الأساطيل.
        </p>
        <Link href="/docs/bookings" className={cn(buttonVariants())}>
          استكشف المميزات
        </Link>
      </div>
      <div
        className={cn(
          cardVariants({
            variant: 'secondary',
            className: 'relative p-0',
          }),
        )}
      >
        <div className="absolute inset-0 z-2 inset-shadow-[0_10px_60px] inset-shadow-brand-secondary rounded-2xl" />
        <Marquee className="p-8">
          {feedback.map((item) => (
            <div
              key={item.user}
              className="flex flex-col rounded-xl border bg-fd-card text-landing-foreground p-4 shadow-lg w-[320px]"
            >
              <p className="text-sm whitespace-pre-wrap">{item.message}</p>

              <div className="mt-auto flex flex-row items-center gap-2 pt-4">
                <Image
                  src={item.avatar}
                  alt="avatar"
                  width="32"
                  height="32"
                  unoptimized
                  className="size-8 rounded-full"
                />
                <div>
                  <p className="text-sm font-medium">{item.user}</p>
                  <p className="text-xs text-fd-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </>
  );
}

function ForEngineers() {
  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'text-brand text-center mb-4 col-span-full',
          }),
        )}
      >
        صُمم لمشغلي الحافلات.
      </h2>
      <Story />

      <div className={cn(cardVariants(), 'relative flex flex-col overflow-hidden z-2')}>
        <h3
          className={cn(
            headingVariants({
              variant: 'h3',
              className: 'mb-6',
            }),
          )}
        >
          منصة متكاملة
        </h3>
        <p className="mb-20">
          الحجوزات، الرحلات، الأسطول، السائقون، المسارات، المالية — كل الأقسام تعمل معاً بسلاسة.
        </p>
        <div className="flex flex-row gap-2 mt-auto bg-brand text-brand-foreground rounded-xl p-2 w-fit">
          <svg fill="currentColor" viewBox="0 0 24 24" className="size-6">
            <title>Bookings</title>
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
          </svg>
          <svg fill="currentColor" viewBox="0 0 24 24" className="size-6">
            <title>Fleet</title>
            <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" />
          </svg>
          <svg fill="currentColor" viewBox="0 0 24 24" className="size-6">
            <title>Routes</title>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <svg fill="currentColor" viewBox="0 0 24 24" className="size-6">
            <title>Reports</title>
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
          </svg>
        </div>

        <AgnosticBackground />
      </div>
      <div
        className={cn(
          cardVariants({
            className: 'flex flex-col',
          }),
        )}
      >
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          نظام مرن ومتكامل.
        </h3>
        <p className="mb-8">
          منظم على شكل <span className="text-brand">حجوزات</span> ←{' '}
          <span className="text-brand">رحلات</span> ← <span className="text-brand">تقارير</span>،
          يوفر المرونة التي يحبها المشغلون — استخدم ما تحتاجه، وتوسع مع نمو أعمالك.
        </p>
        <div className="mt-auto flex flex-col gap-2 @container mask-[linear-gradient(to_bottom,white,transparent)]">
          {[
            {
              name: 'محرك الحجوزات',
              description: 'إنشاء وإدارة وتتبع جميع حجوزات الركاب.',
            },
            {
              name: 'مدير الرحلات',
              description: 'جدولة الرحلات، تعيين الحافلات والسائقين، تتبع مباشر.',
            },
            {
              name: 'التحكم بالأسطول',
              description: 'مراقبة أسطولك بالكامل، الصيانة والحالة.',
            },
            {
              name: 'التقارير المالية',
              description: 'الإيرادات، المصروفات، الربحية لكل مسار.',
            },
            {
              name: 'بوابة السائقين',
              description: 'ملفات السائقين، الأداء، الجداول والرواتب.',
            },
          ].map((item) => (
            <div
              key={item.name}
              className="flex flex-col text-sm gap-2 p-2 border border-dashed border-brand-secondary @lg:flex-row @lg:items-center last:@max-lg:hidden"
            >
              <p className="font-medium text-nowrap">{item.name}</p>
              <p className="text-xs flex-1 @lg:text-end">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={cn(cardVariants())}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          يعمل مع مساراتك.
        </h3>
        <p className="mb-4">
          صُمم للتعامل مع أي <span className="text-brand">شبكة مسارات</span>، يلا باص
          يدير المسارات المعقدة متعددة المحطات، شرائح التسعير، وإعدادات المحطات.
        </p>
        <div className="flex flex-row w-fit items-center gap-4 mb-6">
          {[
            { text: 'مسارات متعددة المدن' },
            { text: 'محطات التوقف' },
            { text: 'تسعير حسب المنطقة' },
          ].map((item) => (
            <span
              key={item.text}
              className="text-sm text-brand hover:underline"
            >
              {item.text}
            </span>
          ))}
        </div>
        <div className="bg-fd-secondary rounded-xl p-4 text-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-brand ring-2 ring-brand/30" />
            <span className="font-medium">صنعاء</span>
            <div className="flex-1 border-t-2 border-dashed border-brand/40" />
            <div className="size-3 rounded-full bg-brand/60 ring-2 ring-brand/20" />
            <span className="font-medium">تعز</span>
            <div className="flex-1 border-t-2 border-dashed border-brand/40" />
            <div className="size-3 rounded-full bg-brand ring-2 ring-brand/30" />
            <span className="font-medium">عدن</span>
          </div>
          <div className="flex items-center justify-between text-xs text-fd-muted-foreground pt-1 border-t">
            <span>٣ محطات · ٤ رحلات يومياً</span>
            <span className="text-brand">تسعير حسب المنطقة</span>
          </div>
        </div>
      </div>
      <div
        className={cn(cardVariants({ className: 'relative overflow-hidden min-h-[400px] z-2' }))}
      >
        <Image
          src={Bg2Image}
          alt=""
          className="absolute inset-0 size-full object-cover object-top -z-1"
        />
        <div className="absolute top-8 left-4 w-[70%] flex flex-col bg-neutral-50/80 backdrop-blur-lg border text-neutral-800 p-2 rounded-xl shadow-lg shadow-black dark:bg-neutral-900/80 dark:text-neutral-200">
          <p className="px-2 pb-2 font-medium border-b mb-2 text-neutral-500 dark:text-neutral-400">
            نظرة عامة على الأسطول
          </p>
          {['حافلة #42 — نشطة', 'حافلة #17 — في الطريق', 'حافلة #08 — صيانة', 'حافلة #31 — متوقفة'].map((page) => (
            <div
              key={page}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-400/20"
            >
              <FileIcon className="stroke-neutral-500 size-4 dark:stroke-neutral-400" />
              <span className="text-sm">{page}</span>
              <div className="px-3 py-1 font-mono rounded-full bg-brand text-xs text-brand-foreground ms-auto">
                {page.includes('نشطة') ? 'نشطة' : page.includes('الطريق') ? 'متحركة' : page.includes('صيانة') ? 'صيانة' : 'جاهزة'}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-8 right-4 w-[70%] flex flex-col bg-neutral-100 text-neutral-800 rounded-xl border shadow-lg shadow-black dark:bg-neutral-900 dark:text-neutral-200">
          <div className="px-4 py-2 text-neutral-500 border-b font-medium dark:text-neutral-400">
            جدول اليوم
          </div>
          <pre className="text-base text-neutral-800 overflow-auto p-4 dark:text-neutral-400" dir="rtl">
            {`٠٦:٠٠  صنعاء ← عدن       حافلة #42
٠٨:٠٠  عدن ← تعز        حافلة #17
١٠:٠٠  تعز ← صنعاء      حافلة #31
١٤:٠٠  صنعاء ← الحديدة   حافلة #08`}
          </pre>
        </div>
      </div>
      <div className={cn(cardVariants(), 'flex flex-col max-md:pb-0')}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          ابحث عن أي شيء، فوراً.
        </h3>
        <p className="mb-6">
          ابحث في الحجوزات، الرحلات، السائقين، المسارات — جِد ما تحتاجه في أجزاء من الثانية.
        </p>
        <Link
          href="/docs/getting-started"
          className={cn(buttonVariants({ className: 'w-fit mb-8' }))}
        >
          اعرف المزيد
        </Link>
        <Search />
      </div>
      <div className={cn(cardVariants(), 'flex flex-col p-0 overflow-hidden')}>
        <div className="p-6 mb-2">
          <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
            لوحة التحكم للمشغلين
          </h3>
          <p className="mb-6">
            لوحة تحكم إدارية قوية صُممت خصيصاً لمشغلي الحافلات — أدِر كل جوانب أعمالك من شاشة واحدة.
          </p>
          <Link href="/docs/buses" className={cn(buttonVariants({ className: 'w-fit' }))}>
            عرض الدليل
          </Link>
        </div>
        <Image src={ShadcnImage} alt="dashboard" className="mt-auto flex-1 w-full object-cover" />
      </div>
    </>
  );
}

const searchItemVariants = cva('rounded-md p-2 text-sm text-fd-popover-foreground');

function Search() {
  return (
    <div className="flex select-none flex-col mt-auto bg-fd-popover rounded-xl border mask-[linear-gradient(to_bottom,white_40%,transparent_90%)] max-md:-mx-4">
      <div className="inline-flex items-center gap-2 px-4 py-3 text-sm text-fd-muted-foreground">
        <SearchIcon className="size-4" />
        بحث...
      </div>
      <div className="border-t p-2">
        {[
          ['حجز #1042', 'صنعاء ← عدن · الراكب: علي محمد'],
          ['جدول الرحلات', 'عرض جميع الرحلات والتعيينات القادمة.'],
          ['السائق أحمد', 'درجة الأداء: ٩٤٪ · ١٢٧ رحلة مكتملة.'],
          ['تقرير الإيرادات', 'مارس ٢٠٢٦ — الإجمالي: ٢,٥٠٠,٠٠٠ ر.ي'],
        ].map(([title, description], i) => (
          <div key={i} className={cn(searchItemVariants(), i === 0 && 'bg-fd-accent')}>
            <div className="flex flex-row items-center gap-2">
              <FileTextIcon className="size-4 text-fd-muted-foreground" />
              <p>{title}</p>
            </div>
            <p className="text-xs mt-2 text-fd-muted-foreground ps-6">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OpenSource() {
  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'mt-8 text-brand text-center mb-4 col-span-full',
          }),
        )}
      >
        المنصة المفضلة.
      </h2>

      <div className={cn(cardVariants({ className: 'flex flex-col' }))}>
        <Heart fill="currentColor" className="text-pink-500 mb-4" />
        <h3
          className={cn(
            headingVariants({
              variant: 'h3',
              className: 'mb-6',
            }),
          )}
        >
          صُنع بشغف.
        </h3>
        <p className="mb-8">
          يلا باص مدعوم بفريق متفانٍ هدفه جعل إدارة الحافلات سهلة وبسيطة.
        </p>
        <div className="mb-8 flex flex-row items-center gap-2">
          <Link href="/docs/getting-started" className={cn(buttonVariants({ variant: 'primary' }))}>
            اقرأ الدليل
          </Link>
          <a
            href="https://wa.me/967XXXXXXXXX"
            rel="noreferrer noopener"
            target="_blank"
            className={cn(buttonVariants({ variant: 'secondary' }))}
          >
            تواصل معنا
          </a>
        </div>
      </div>
      <div
        className={cn(
          cardVariants({
            className: 'flex flex-col p-0 pt-8',
          }),
        )}
      >
        <h2 className="text-3xl text-center font-extrabold font-mono uppercase mb-4 lg:text-4xl">
          أدِر أسطولك
        </h2>
        <p className="text-center font-mono text-xs opacity-50 mb-8">
          سلس وبسيط، كما ينبغي أن يكون.
        </p>
        <div className="h-[200px] mt-auto overflow-hidden p-8 bg-gradient-to-b from-brand-secondary/10">
          <div className="mx-auto bg-radial-[circle_at_0%_100%] from-60% from-transparent to-brand-secondary size-[500px] rounded-full" />
        </div>
      </div>

      <ul
        className={cn(
          cardVariants({
            className: 'flex flex-col gap-6 col-span-full',
          }),
        )}
      >
        <li>
          <span className="flex flex-row items-center gap-2 font-medium">
            <BatteryChargingIcon className="size-5" />
            تحسين مستمر.
          </span>
          <span className="mt-2 text-sm text-fd-muted-foreground">
            تحديثات مستمرة مع ميزات جديدة كل شهر.
          </span>
        </li>
        <li>
          <span className="flex flex-row items-center gap-2 font-medium">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
            </svg>
            آمن وموثوق.
          </span>
          <span className="mt-2 text-sm text-fd-muted-foreground">
            أمان بمستوى المؤسسات مع ضمان تشغيل ٩٩.٩٪.
          </span>
        </li>
        <li>
          <span className="flex flex-row items-center gap-2 font-medium">
            <TimerIcon className="size-5" />
            ابدأ خلال دقائق.
          </span>
          <span className="mt-2 text-sm text-fd-muted-foreground">
            أعدّ شركتك وابدأ إدارة الرحلات فوراً.
          </span>
        </li>
        <li className="flex flex-row flex-wrap gap-2 mt-auto">
          <Link href="/docs/getting-started" className={cn(buttonVariants())}>
            اقرأ الدليل
          </Link>
          <a
            href="https://driver.yallabus.app"
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              buttonVariants({
                variant: 'secondary',
              }),
            )}
          >
            افتح لوحة التحكم
          </a>
        </li>
      </ul>
    </>
  );
}
