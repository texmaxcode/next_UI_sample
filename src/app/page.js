import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight-950 overflow-hidden dark">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="glow-orb w-96 h-96 bg-midnight-600 top-0 -left-48" />
        <div className="glow-orb w-[600px] h-[600px] bg-ember-500/20 top-1/4 -right-64" />
        <div className="glow-orb w-80 h-80 bg-midnight-500 bottom-0 left-1/3" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      <div className="relative z-10">
        <Header />
        <Hero />
        <Features />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

