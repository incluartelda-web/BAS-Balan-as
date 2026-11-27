import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShieldCheck, Wrench, X } from 'lucide-react';
import { Product, buildWhatsAppUrl, formatMzn } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, includeCalibration: boolean) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [includeCalibration, setIncludeCalibration] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setIncludeCalibration(false);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const unitTotal = product.priceMzn + (includeCalibration ? product.calibrationFeeMzn : 0);
  const lineTotal = unitTotal * quantity;

  const whatsappText = `Olá BAS, gostaria de saber mais informações sobre: ${product.name} (${product.sku}) — Qtd: ${quantity}${
    includeCalibration ? ' com Calibração Inicial Certificada' : ''
  }.`;

  const handleAdd = () => {
    onAddToCart(product, quantity, includeCalibration);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B34]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-xl border border-[#E2E8F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs text-[#64748B] font-mono tabular-nums">
            <span>{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-[#0F172A] font-medium">{product.stockLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            aria-label="Fechar detalhes do produto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Studio Image & Applications */}
          <div className="lg:col-span-5 bg-[#F7F9FC] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            <div className="aspect-[4/3] w-full bg-white rounded-lg border border-[#E2E8F0] flex items-center justify-center p-6 overflow-hidden">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-xs font-medium text-[#64748B]">Aplicações recomendadas</p>
              <ul className="space-y-1.5 text-sm text-[#334155]">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-2 text-xs text-[#475569]">
                <ShieldCheck className="w-4 h-4 text-[#1447A6] shrink-0" />
                <span>Garantia técnica BAS de {product.warranty} com peças em Maputo.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module & Specs */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-[26px] font-bold text-[#0F172A] leading-tight text-balance"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono tabular-nums text-2xl font-semibold text-[#1447A6]">
                  {formatMzn(unitTotal)}
                </span>
                <span className="text-xs text-[#64748B]">
                  Preço de referência · Fatura com IVA disponível
                </span>
              </div>

              <p className="mt-4 text-sm text-[#475569] leading-relaxed">{product.description}</p>

              {/* Configuration Option: Standard vs Calibrated */}
              <div className="mt-6">
                <p className="text-xs font-medium text-[#475569] mb-2.5">
                  Configuração de entrega
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setIncludeCalibration(false)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      !includeCalibration
                        ? 'border-[#1447A6] bg-[#EDF3FF]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#0F172A]">Equipamento Padrão</div>
                    <div className="mt-0.5 text-xs text-[#475569] font-mono tabular-nums">
                      {formatMzn(product.priceMzn)}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeCalibration(true)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      includeCalibration
                        ? 'border-[#1447A6] bg-[#EDF3FF]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                      <Wrench className="w-3.5 h-3.5 text-[#1447A6]" />
                      <span>Com Calibração BAS</span>
                    </div>
                    <div className="mt-0.5 text-xs text-[#475569] font-mono tabular-nums">
                      + {formatMzn(product.calibrationFeeMzn)} · Certificado
                    </div>
                  </button>
                </div>
              </div>

              {/* Quantity & Primary Purchase CTA */}
              <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between sm:justify-start border border-[#E2E8F0] rounded-lg bg-[#F7F9FC]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0]/60 rounded-l-lg transition-colors cursor-pointer"
                    aria-label="Diminuir quantidade"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                    className="w-11 h-11 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0]/60 rounded-r-lg transition-colors cursor-pointer"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Adicionado à Encomenda</span>
                    </>
                  ) : (
                    <>
                      <span>Adicionar</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{formatMzn(lineTotal)}</span>
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-[#E2E8F0] hover:border-[#1447A6] text-[#0F172A] hover:text-[#1447A6] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="pt-5 border-t border-[#E2E8F0]">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                Especificações Técnicas
              </h3>
              <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                  >
                    <dt className="sm:col-span-5 text-[#64748B]">{spec.label}</dt>
                    <dd className="sm:col-span-7 text-[#0F172A] font-medium font-mono text-[13px] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
