import type { Metadata } from 'next';

import { Offer } from '@/2_features/Offer';

export const metadata: Metadata = {
  title: 'FitHub',
};

export default function Page() {
  return (
    <body className="flex w-full flex-col items-center">
      <Offer />
    </body>
  );
}
