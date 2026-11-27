import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, Product, buildWhatsAppUrl, formatMzn } from '../data/products';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  includeCalibration: boolean;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type PaymentMethod =
  | 'Pagamento na Entrega (Maputo/Matola)'
  | 'M-Pesa / e-Mola'
  | 'Transferência Bancária (BIM / BCI)'
  | 'Pedido de Fatura Pró-Forma';

const PROVINCES = [
  'Cidade de Maputo',
  'Província de Maputo (Matola / Boane)',
  'Sofala (Beira)',
  'Nampula / Nacala',
  'Tete',
  'Gaza (Xai-Xai)',
  'Inhambane',
  'Zambézia (Quelimane)',
  'Cabo Delgado (Pemba)',
  'Manica (Chimoio)',
  'Niassa (Lichinga)',
];

const PAYMENT_METHODS: PaymentMethod[] = [
  'Pagamento na Entrega (Maputo/Matola)',
  'M-Pesa / e-Mola',
  'Transferência Bancária (BIM / BCI)',
  'Pedido de Fatura Pró-Forma',
];

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  province: string;
  address: string;
  nuit: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: CartItem[];
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [nuit, setNuit] = useState('');
  const [province, setProvince] = useState(PROVINCES[0]);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const unit =
      item.product.priceMzn + (item.includeCalibration ? item.product.calibrationFeeMzn : 0);
    return sum + unit * item.quantity;
  }, 0);

  const qualifiesFreeDelivery =
    subtotal >= COMPANY_INFO.freeDeliveryThresholdMzn &&
    (province.startsWith('Cidade de Maputo') || province.startsWith('Província de Maputo'));

  const deliveryFee =
    items.length === 0
      ? 0
      : qualifiesFreeDelivery
        ? 0
        : province.startsWith('Cidade de Maputo') || province.startsWith('Província de Maputo')
          ? 750
          : 2500;

  const total = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, COMPANY_INFO.freeDeliveryThresholdMzn - subtotal);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Por favor, preencha o nome, contacto telefónico e endereço de entrega.');
      return;
    }
    setFormError('');

    const orderNum = `BAS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot: ConfirmedOrder = {
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      province,
      address: address.trim(),
      nuit: nuit.trim(),
      paymentMethod,
      subtotal,
      deliveryFee,
      total,
      items: [...items],
    };

    setConfirmedOrder(snapshot);
    onClearCart();
    setStep('confirmed');
  };

  const buildOrderMessage = (order: ConfirmedOrder) => {
    const lines = order.items.map((item) => {
      const unit =
        item.product.priceMzn + (item.includeCalibration ? item.product.calibrationFeeMzn : 0);
      return `• ${item.quantity}x ${item.product.name}${
        item.includeCalibration ? ' (c/ Calibração BAS)' : ''
      } — ${formatMzn(unit * item.quantity)}`;
    });

    return [
      `Nova Encomenda ${order.orderNumber} — BAS Balanças`,
      `Cliente: ${order.customerName}`,
      `Telefone: ${order.phone}`,
      order.nuit ? `NUIT: ${order.nuit}` : null,
      `Local: ${order.province} — ${order.address}`,
      `Pagamento: ${order.paymentMethod}`,
      '',
      'Artigos:',
      ...lines,
      '',
      `Total: ${formatMzn(order.total)}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyReceipt = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(confirmedOrder));
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 1800);
    } catch {
      setCopiedReceipt(false);
    }
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1B34]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de encomendas BAS"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
                aria-label="Voltar ao carrinho"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              {step === 'cart' && 'Sua Encomenda'}
              {step === 'checkout' && 'Dados de Entrega e Pagamento'}
              {step === 'confirmed' && 'Pedido Registado'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            aria-label="Fechar painel de encomenda"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Cart Items */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#F7F9FC] border border-[#E2E8F0] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#64748B]" strokeWidth={1.7} />
                  </div>
                  <p className="font-display text-base font-semibold text-[#0F172A]">
                    Ainda não selecionou equipamentos
                  </p>
                  <p className="mt-1.5 text-sm text-[#64748B] max-w-xs">
                    Adicione balanças comerciais, industriais ou acessórios para gerar a sua
                    encomenda ou pedido de fatura pró-forma.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 px-4 py-2.5 rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Ver Catálogo
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Delivery threshold info */}
                  <div className="p-3.5 rounded-lg bg-[#F7F9FC] border border-[#E2E8F0] flex items-start gap-2.5 text-xs text-[#334155]">
                    <Truck className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
                    <div>
                      {remainingForFreeDelivery === 0 ? (
                        <span className="font-medium text-[#0F172A]">
                          Entrega gratuita incluída para Maputo e Matola.
                        </span>
                      ) : (
                        <span>
                          Adicione mais{' '}
                          <strong className="font-mono tabular-nums text-[#0F172A]">
                            {formatMzn(remainingForFreeDelivery)}
                          </strong>{' '}
                          para entrega gratuita em Maputo e Matola.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-[#E2E8F0]">
                    {items.map((item) => {
                      const unitPrice =
                        item.product.priceMzn +
                        (item.includeCalibration ? item.product.calibrationFeeMzn : 0);

                      return (
                        <li key={item.key} className="py-4 flex gap-4">
                          <div className="w-20 h-20 rounded-lg border border-[#E2E8F0] bg-white p-2 shrink-0 flex items-center justify-center">
                            <ResilientImage
                              src={item.product.image}
                              alt={item.product.imageAlt}
                              fallbackTitle={item.product.shortName}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold text-[#0F172A] leading-snug">
                                {item.product.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                className="p-1 text-[#64748B] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                                aria-label={`Remover ${item.product.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="mt-1 text-xs text-[#64748B]">
                              {item.product.capacitySummary}
                              {item.includeCalibration ? ' · Com Calibração BAS' : ' · Padrão'}
                            </p>
                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center border border-[#E2E8F0] rounded-md bg-[#F7F9FC]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  className="w-8 h-8 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0]/60 cursor-pointer"
                                  aria-label="Diminuir quantidade"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-8 text-center font-mono tabular-nums text-xs font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  className="w-8 h-8 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0]/60 cursor-pointer"
                                  aria-label="Aumentar quantidade"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
                                {formatMzn(unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E2E8F0] bg-[#F7F9FC] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                      {formatMzn(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>Entrega estimada (Maputo/Matola)</span>
                    <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                      {remainingForFreeDelivery === 0 ? 'Grátis' : formatMzn(750)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3 px-4 min-h-[46px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Continuar para Finalização
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="order-name" className="block text-xs font-medium text-[#334155] mb-1.5">
                  Nome Completo ou Empresa *
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex.: António Nhantumbo / Armazéns da Beira, Lda"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+258 84 000 0000"
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                  />
                </div>
                <div>
                  <label htmlFor="order-nuit" className="block text-xs font-medium text-[#334155] mb-1.5">
                    NUIT (Opcional)
                  </label>
                  <input
                    id="order-nuit"
                    type="text"
                    value={nuit}
                    onChange={(e) => setNuit(e.target.value)}
                    placeholder="400123456"
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="order-province" className="block text-xs font-medium text-[#334155] mb-1.5">
                  Província / Cidade *
                </label>
                <select
                  id="order-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                >
                  {PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="order-address" className="block text-xs font-medium text-[#334155] mb-1.5">
                  Bairro, Rua ou Ponto de Referência *
                </label>
                <input
                  id="order-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex.: Bairro de Hulene, Av. Julius Nyerere..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#334155] mb-2">
                  Modalidade de Pagamento
                </span>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                        paymentMethod === method
                          ? 'border-[#1447A6] bg-[#EDF3FF] text-[#0F172A] font-medium'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="accent-[#1447A6]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-[#E2E8F0] bg-[#F7F9FC] space-y-3">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-[#475569]">
                  <span>Equipamentos</span>
                  <span className="font-mono tabular-nums">{formatMzn(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#475569]">
                  <span>Transporte ({province.split(' ')[0]})</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? 'Grátis' : formatMzn(deliveryFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] flex justify-between font-semibold text-[#0F172A]">
                  <span>Total Estimado</span>
                  <span className="font-mono tabular-nums text-[#1447A6]">{formatMzn(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 min-h-[46px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Confirmar Encomenda
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Post-Order Confirmation Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#1447A6] shrink-0" />
                <div>
                  <p className="text-xs font-mono tabular-nums text-[#64748B]">
                    Referência {confirmedOrder.orderNumber}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Encomenda Confirmada
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                O seu pedido foi registado com sucesso. A nossa equipa técnica em Hulene (Maputo)
                entrará em contacto pelo número{' '}
                <strong className="font-mono text-[#0F172A]">{confirmedOrder.phone}</strong> para
                coordenar a entrega ou envio da fatura.
              </p>

              <div className="mt-5 p-4 rounded-lg bg-[#F7F9FC] border border-[#E2E8F0] space-y-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Cliente</span>
                  <span className="text-[#0F172A] font-medium text-right">
                    {confirmedOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Destino</span>
                  <span className="text-[#0F172A] font-medium text-right">
                    {confirmedOrder.province}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64748B]">Pagamento</span>
                  <span className="text-[#0F172A] font-medium text-right">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#E2E8F0] space-y-1.5">
                  {confirmedOrder.items.map((item) => {
                    const unit =
                      item.product.priceMzn +
                      (item.includeCalibration ? item.product.calibrationFeeMzn : 0);
                    return (
                      <div key={item.key} className="flex justify-between gap-2 text-[#334155]">
                        <span>
                          {item.quantity}× {item.product.shortName}
                          {item.includeCalibration ? ' (Calibrada)' : ''}
                        </span>
                        <span className="font-mono tabular-nums font-medium">
                          {formatMzn(unit * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-2.5 border-t border-[#E2E8F0] flex justify-between text-sm font-semibold text-[#0F172A]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums text-[#1447A6]">
                    {formatMzn(confirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={buildWhatsAppUrl(buildOrderMessage(confirmedOrder))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Pedido por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyReceipt}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-lg border border-[#E2E8F0] hover:border-[#CBD5E1] text-[#0F172A] text-sm font-medium transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4 text-[#475569]" />
                <span>{copiedReceipt ? 'Resumo copiado' : 'Copiar resumo da encomenda'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
