import { useRef } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar         from '@/components/Layout/Navbar';
import Hero           from '@/components/Layout/Hero';
import Footer         from '@/components/Layout/Footer';
import BuilderSection from '@/components/Builder/BuilderSection';
import CartPanel      from '@/components/Cart/CartPanel';
import WhatsAppFloat  from '@/components/ui/WhatsAppFloat';
import { useCatalog } from '@/hooks/useCatalog';
import '@/styles/globals.css';

const queryClient = new QueryClient();

function AppInner() {
  const builderRef = useRef<HTMLDivElement>(null);
  const { data: catalog, isLoading, isError } = useCatalog();

  return (
    <>
      <Navbar />

      <Hero onCta={() => builderRef.current?.scrollIntoView({ behavior: 'smooth' })} />

      <div ref={builderRef}>
        {isLoading && (
          <p style={{ textAlign:'center', padding:'4rem', color:'var(--p300)' }}>
            Cargando catálogo…
          </p>
        )}
        {isError && (
          <p style={{ textAlign:'center', padding:'4rem', color:'#f87171' }}>
            No se pudo cargar el catálogo. Asegúrate de que el servidor NestJS esté corriendo en el puerto 3000.
          </p>
        )}
        {catalog && <BuilderSection catalog={catalog} />}
      </div>

      <Footer />
      <CartPanel />
      <WhatsAppFloat />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
