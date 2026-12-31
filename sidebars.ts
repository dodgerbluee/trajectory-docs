import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Set up',
      collapsed: false,
      items: ['quick-start', 'user-guide/first-time-setup', 'settings', 'reverse-proxy', 'sso'],
    },
    {
      type: 'category',
      label: 'Use and run',
      collapsed: false,
      items: ['user-guide', 'user-guide/visits-and-illnesses', 'operations', 'security', 'troubleshooting', 'faq'],
    },
    {
      type: 'category',
      label: 'Contribute',
      collapsed: false,
      items: ['development', 'architecture'],
    },
  ],
};

export default sidebars;
