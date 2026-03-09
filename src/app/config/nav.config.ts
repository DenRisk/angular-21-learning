import {NavSection} from '../app';

export const NAV_CONFIG: NavSection[] =
  [
    {
      title: 'Signals',
      icon: '◎',
      expanded: true,
      items: [
        {id: 'linked-signal', label: 'Dependent state with linkedSignal', section: 'Signals'},
        {id: 'resources', label: 'Async reactivity with resources', section: 'Signals'},
        {id: 'effects', label: 'Effects', section: 'Signals'},
      ]
    },
    {
      title: 'Grundlagen',
      icon: '◈',
      expanded: false,
      items: [
        {id: 'components', label: 'Components', section: 'Grundlagen'},
        {id: 'templates', label: 'Templates', section: 'Grundlagen'},
        {id: 'directives', label: 'Directives', section: 'Grundlagen'},
        {id: 'services', label: 'Services', section: 'Grundlagen'},
      ]
    },
  ]
