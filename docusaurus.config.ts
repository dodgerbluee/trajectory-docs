import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const editUrl = 'https://github.com/dodgerbluee/trajectory-docs/edit/main/';

const config: Config = {
  title: 'Trajectory',
  tagline: "Your family's medical records on your own server",
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://dodgerbluee.github.io',
  baseUrl: '/trajectory-docs/',
  organizationName: 'dodgerbluee',
  projectName: 'trajectory-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl,
        },
        blog: {
          showReadingTime: false,
          editUrl,
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        docsRouteBasePath: '/',
        hashed: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Trajectory',
      logo: {
        alt: '',
        src: 'img/logo.png',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {type: 'search', position: 'right'},
        {
          href: 'https://github.com/dodgerbluee/trajectory',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      links: [
        {label: 'Install', to: '/quick-start'},
        {label: 'Releases', href: 'https://github.com/dodgerbluee/trajectory/releases'},
        {label: 'Issues', href: 'https://github.com/dodgerbluee/trajectory/issues'},
        {label: 'Licence', href: 'https://github.com/dodgerbluee/trajectory/blob/main/LICENSE'},
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'nginx'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
