import type { Metadata } from 'next';

import { FitHub } from '@/2_features/FitHub';

export const metadata: Metadata = {
  title: 'FitHub',
};

export default function Page() {
  return (
    <body className='flex flex-col items-center'>
      <FitHub />
    </body>
  );
}
