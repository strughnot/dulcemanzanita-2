import { useState } from 'react';
import type { Catalog, CakeConfig } from '@/types';
import { useBuilder }    from '@/hooks/useBuilder';
import { useOrder }      from '@/hooks/useOrder';
import { useCartStore }  from '@/store/cart.store';
import { fmt }           from '@/utils/format';
import { WaIcon }        from '@/components/ui/WhatsAppFloat';
import StepSize          from './StepSize';
import StepFlavor        from './StepFlavor';
import StepFrosting      from './StepFrosting';
import StepToppings      from './StepToppings';
import StepMessage       from './StepMessage';
import StepNotes         from './StepNotes';
import OrderSummary      from './OrderSummary';
import s from './BuilderSection.module.css';

function calcTotal(cfg: CakeConfig, catalog: Catalog): number {
  const size   = catalog.sizes.find((x) => x.id === cfg.size);
  const flavor = catalog.flavors.find((x) => x.id === cfg.flavor);
  const frost  = catalog.frostings.find((x) => x.id === cfg.frosting);
  const tops   = cfg.toppings.reduce(
    (a, tid) => a + (catalog.toppings.find((t) => t.id === tid)?.extraPrice ?? 0), 0,
  );
  const msg    = catalog.messages.find((x) => x.id === cfg.message);
  return (size?.price??0)+(flavor?.extraPrice??0)+(frost?.extraPrice??0)+tops+(msg?.extraPrice??0);
}

interface Props { catalog: Catalog; }

export default function BuilderSection({ catalog }: Props) {
  const { config, update, toggleTopping, reset } = useBuilder();
  const addItem  = useCartStore((st) => st.addItem);
  const openCart = useCartStore((st) => st.openCart);
  const { submitOrder, isLoading } = useOrder();
  const [added, setAdded] = useState(false);

  const total = calcTotal(config, catalog);

  const handleAdd = () => {
    addItem(config, catalog);
    reset();
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const handleAddAndSendWhatsApp = () => {
    addItem(config, catalog);
    reset();
    openCart();
    submitOrder();
  };

  return (
    <section id="builder" className={s.section}>
      <div className="wrap">
        <div className={s.header}>
          <h2 className={s.title}>Diseña tu pastel</h2>
          <p className={s.sub}>Personaliza cada detalle — te lo hacemos con todo el amor 💜</p>
        </div>

        <div className={s.layout}>
          {/* Steps column */}
          <div className={s.steps}>
            <StepSize      config={config} catalog={catalog} onUpdate={(v) => update('size', v)} />
            <StepFlavor    config={config} catalog={catalog} onUpdate={(v) => update('flavor', v)} />
            <StepFrosting  config={config} catalog={catalog} onUpdate={(v) => update('frosting', v)} />
            <StepToppings  config={config} catalog={catalog} onToggle={toggleTopping} />
            <StepMessage   config={config} catalog={catalog} onUpdate={(k, v) => update(k, v)} />
            <StepNotes     config={config} onUpdate={(v) => update('notes', v)} />
          </div>

          {/* Sticky sidebar */}
          <aside className={s.sidebar}>
            <div className={s.stickyBox}>
              <p className={s.sidebarTitle}>Tu pastel</p>
              <OrderSummary config={config} catalog={catalog} total={total} />

              <button
                className={`${s.addBtn} ${added ? s.done : ''}`}
                onClick={handleAdd}
                disabled={added || isLoading}
              >
                {added ? '✓ ¡Agregado!' : `Agregar al carrito — ${fmt(total)}`}
              </button>

              <button
                type="button"
                className={s.waSendBtn}
                onClick={handleAddAndSendWhatsApp}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className={s.spinner} />
                ) : (
                  <WaIcon size={20} />
                )}
                {isLoading ? 'Enviando…' : 'Agregar y enviar por WhatsApp'}
              </button>

              <button className={s.cartLink} onClick={openCart}>
                Ver carrito →
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
