import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Callout } from 'fumadocs-ui/components/callout';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import {
  Rocket,
  Bus,
  Ticket,
  UserCog,
  ParkingCircle,
  Route,
  Wallet,
  BarChart3,
  Settings,
  HelpCircle,
} from 'lucide-react';
import { createElement } from 'react';
import type { MDXComponents } from 'mdx/types';

const icons: Record<string, React.FC<{ className?: string }>> = {
  Rocket,
  Bus,
  Ticket,
  UserCog,
  ParkingCircle,
  Route,
  Wallet,
  BarChart3,
  Settings,
  HelpCircle,
};

function IconCard(props: React.ComponentProps<typeof Card>) {
  const icon =
    typeof props.icon === 'string' && props.icon in icons
      ? createElement(icons[props.icon], { className: 'size-5' })
      : props.icon;
  return createElement(Card, { ...props, icon });
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Card: IconCard,
    Cards,
    Callout,
    Step,
    Steps,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
