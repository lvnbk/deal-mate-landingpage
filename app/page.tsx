import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Sources } from '@/components/Sources';
import { HowItWorks } from '@/components/HowItWorks';
import { Faq } from '@/components/Faq';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Sources />
        <HowItWorks />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
