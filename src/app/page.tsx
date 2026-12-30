import EditorialPreloader from '@/components/editorial/EditorialPreloader';
import EditorialNavbar from '@/components/editorial/EditorialNavbar';
import EditorialHero from '@/components/editorial/EditorialHero';
import EditorialSelectedWork from '@/components/editorial/EditorialSelectedWork';
import EditorialExperience from '@/components/editorial/EditorialExperience';
import EditorialToolkit from '@/components/editorial/EditorialToolkit';
import EditorialMapHighlights from '@/components/editorial/EditorialMapHighlights';
import EditorialFooterCTA from '@/components/editorial/EditorialFooterCTA';

export default function Home() {
  return (
    <main style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      <EditorialPreloader />
      <EditorialNavbar />
      <EditorialHero />
      <EditorialSelectedWork />
      <EditorialExperience />
      <EditorialToolkit />
      <EditorialMapHighlights />
      <EditorialFooterCTA />
    </main>
  );
}
