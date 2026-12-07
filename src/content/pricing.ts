export interface PriceRow {
  item: string;
  note?: string;
  from: string;
}

export const prices: PriceRow[] = [
  { item: 'Landing page', from: '$149' },
  { item: 'Business website', from: '$299' },
  { item: 'Online store', note: 'Cash on delivery', from: '$649' },
  { item: 'Online store + online payments', from: '$899' },
  { item: 'Online store + AI sales assistant', from: '$849' },
  {
    item: 'AI sales assistant for your existing website',
    note: 'Setup. You pay the small monthly AI running cost on your own account.',
    from: '$249',
  },
  { item: 'Mobile app', from: '$1,500' },
];

export const supportIncluded = {
  title: '6 months of free support with every website',
  included: [
    'Bug fixes',
    'Small content changes, up to 4 requests a month',
    'Uptime and security checks',
  ],
  notIncluded: 'New features and redesigns are quoted separately.',
};
