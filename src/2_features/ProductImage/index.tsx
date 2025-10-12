import Image from 'next/image';

export default function ProductImage() {
  return (
    <section className="relative h-[200px] w-full sm:h-[250px] xl:h-[767px] xl:max-w-[381px] xl:flex-shrink-0">
      <Image src="/freepik-export-20240531103402atHS 12.png" alt="Product" fill className="object-contain" />
      <div className="absolute bottom-0 h-1/10 w-full bg-gradient-to-b from-bg-primary/0 to-bg-primary" />
    </section>
  );
}
