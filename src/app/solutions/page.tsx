import PageHeaderSolutions from '../../components/PageHeaderSolutions';
import Services from '../../components/Services';
import Cta from '../../components/Cta';

export default function SolutionsPage() {
  return (
    <main className="min-h-screen">
      <section id="page-header" className="scroll-mt-16">
        <PageHeaderSolutions />
      </section>
      <section id="services" className="scroll-mt-16">
        <Services />
      </section>
      <section id="cta" className="scroll-mt-16">
        <Cta />
      </section>
    </main>
  );
}