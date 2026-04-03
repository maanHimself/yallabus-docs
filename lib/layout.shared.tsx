import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { MessageCircle } from 'lucide-react';
import { createElement } from 'react';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'يلا باص',
    },
    links: [
      {
        type: 'icon',
        label: 'واتساب الدعم',
        icon: createElement(MessageCircle, { className: 'size-5' }),
        text: 'واتساب',
        url: 'https://wa.me/967XXXXXXXXX',
        external: true,
      },
    ],
  };
}
