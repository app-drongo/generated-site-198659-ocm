import PageHeaderSecurity from '../../components/PageHeaderSecurity';
import Cta from '../../components/Cta';

export default function SecurityPage() {
  return (
    <main className="min-h-screen">
      <section id="page-header" className="scroll-mt-16">
        <PageHeaderSecurity />
      </section>
      <section id="cta" className="scroll-mt-16">
        <Cta />
      </section>
    </main>
  );
}