import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://docs.yallabus.app'),
  title: {
    default: 'مركز المساعدة - يلا باص',
    template: '%s | يلا باص',
  },
  description:
    'مركز المساعدة والتوثيق لنظام يلا باص لإدارة وتشغيل الحافلات. تعلّم كيف تدير رحلاتك، حجوزاتك، أسطولك، وأكثر.',
  keywords: [
    'يلا باص',
    'YallaBus',
    'إدارة حافلات',
    'حجز حافلات',
    'نظام تشغيل حافلات',
    'حجز تذاكر',
    'إدارة أسطول',
    'اليمن',
    'bus booking',
    'bus management',
  ],
  openGraph: {
    title: 'مركز المساعدة - يلا باص',
    description:
      'مركز المساعدة والتوثيق لنظام يلا باص لإدارة وتشغيل الحافلات.',
    siteName: 'يلا باص - مركز المساعدة',
    locale: 'ar_YE',
    type: 'website',
    url: 'https://docs.yallabus.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مركز المساعدة - يلا باص',
    description:
      'مركز المساعدة والتوثيق لنظام يلا باص لإدارة وتشغيل الحافلات.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://docs.yallabus.app',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider
          dir="rtl"
          i18n={{
            locale: 'ar',
            translations: {
              search: 'بحث',
              searchNoResult: 'لا توجد نتائج',
              toc: 'في هذه الصفحة',
              tocNoHeadings: 'لا توجد عناوين',
              lastUpdate: 'آخر تحديث',
              chooseLanguage: 'اختر اللغة',
              nextPage: 'الصفحة التالية',
              previousPage: 'الصفحة السابقة',
              chooseTheme: 'اختر المظهر',
              editOnGithub: 'تعديل على GitHub',
            },
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
