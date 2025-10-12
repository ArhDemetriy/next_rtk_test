import type { Metadata } from 'next';

import MoneyBackGuarantee from '@/2_features/MoneyBackGuarantee';
import { Offer } from '@/2_features/Offer';
import PageTitle from '@/2_features/PageTitle';
import ProductImage from '@/2_features/ProductImage';
import PromoBanner from '@/2_features/PromoBanner';
import Purchase from '@/2_features/Purchase';
import PurchaseDisclaimer from '@/3_entities/Purchase/PurchaseDisclaimer';
import RecommendationAlert from '@/3_entities/Purchase/RecommendationAlert';

export const metadata: Metadata = {
  title: 'FitHub',
};

export default function Page() {
  return (
    <>
      <header className="fixed top-0 z-50 w-full">
        <PromoBanner />
      </header>
      <main className="flex w-full max-w-[1248px] flex-col items-center px-4">
        <PageTitle />
        <div className="mb-10 flex w-full flex-col items-start gap-6 sm:gap-8 xl:flex-row xl:gap-10">
          <ProductImage />
          <Purchase recommendationAlert={<RecommendationAlert />} purchaseDisclaimer={<PurchaseDisclaimer />}>
            <Offer />
          </Purchase>
        </div>
        <MoneyBackGuarantee />
      </main>
    </>
  );
}
