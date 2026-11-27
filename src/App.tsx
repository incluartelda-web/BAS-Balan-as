import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { BasLogo } from './components/BasLogo';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import {
  COMPANY_INFO,
  HERO_SHOWCASE_ITEMS,
  PRODUCTS,
  Product,
  ProductCategory,
  buildWhatsAppUrl,
  formatMzn,
} from './data/products';

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Comerciais',
  'Industriais',
  'Precisão',
  'Acessórios',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const KEY_METRICS = [
  {
    value: '0,01 g — 80 t',
    label: 'Gama de Pesagem',
    detail: 'De balanças de laboratório até pontes-báscula rodoviárias',
  },
  {
    value: 'Maputo · Hulene',
    label: 'Sede & Oficina Técnica',
    detail: 'Rua da Beira com envio e assistência em todo o país',
  },
  {
    value: '12 Meses',
    label: 'Garantia & Peças Locais',
    detail: 'Células de carga, indicadores, baterias e adaptadores',
  },
  {
    value: 'Calibração',
    label: 'Aferição Metrológica',
    detail: 'Diagnósticos precisos com massas-padrão certificadas',
  },
];

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.summary.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.capacitySummary.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMzn - b.priceMzn);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMzn - a.priceMzn);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalCartItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    includeCalibration = false
  ) => {
    const key = `${product.id}::${includeCalibration ? 'cal' : 'std'}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, quantity, includeCalibration }];
    });

    setAddedFeedbackId(product.id);
    window.setTimeout(() => {
      setAddedFeedbackId((current) => (current === product.id ? null : current));
    }, 1100);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const activeHeroSlide = HERO_SHOWCASE_ITEMS[heroIndex];

  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F172A]">
      <Header cartCount={totalCartItems} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* SECTION 1: Architectural Storefront Hero */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Value Proposition & Primary CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-[13px] font-medium text-[#1447A6] tracking-wide">
                  {COMPANY_INFO.legalName} · Maputo, Moçambique
                </p>

                <h1
                  className="mt-4 font-display font-bold text-[#0F172A] tracking-tight leading-[1.08] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
                >
                  Sua solução em balanças comerciais, industriais e de precisão.
                </h1>

                <p className="mt-5 text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                  Venda, reparação, calibração e manutenção técnica de balanças digitais em todo
                  o território moçambicano. Equipamentos prontos a operar com garantia e peças de
                  reposição em Maputo.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#catalogo"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Explorar Catálogo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#servicos"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg border border-[#CBD5E1] hover:border-[#1447A6] text-[#0F172A] hover:text-[#1447A6] text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Assistência e Calibração</span>
                  </a>
                </div>

                {/* Direct Contact Quiet Metadata */}
                <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#64748B]">
                  <a
                    href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#0F172A] hover:text-[#1447A6] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1447A6]" />
                    <span>{COMPANY_INFO.phonePrimary}</span>
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`tel:${COMPANY_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                    className="font-mono tabular-nums text-[#0F172A] hover:text-[#1447A6] transition-colors"
                  >
                    {COMPANY_INFO.phoneSecondary}
                  </a>
                  <span aria-hidden="true">·</span>
                  <span>Hulene, Rua da Beira</span>
                </div>
              </div>

              {/* Right Column: Real BAS Equipment & Field Work Interactive Showcase */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] overflow-hidden">
                  <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] bg-white overflow-hidden">
                    <ResilientImage
                      src={activeHeroSlide.image}
                      alt={activeHeroSlide.title}
                      fallbackTitle={activeHeroSlide.title}
                      loading="eager"
                      className={`w-full h-full transition-opacity duration-200 ${
                        activeHeroSlide.fit === 'cover'
                          ? 'object-cover'
                          : 'object-contain p-8 sm:p-10'
                      }`}
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 p-5 sm:p-6 ${
                        activeHeroSlide.fit === 'cover'
                          ? 'bg-gradient-to-t from-[#0B1B34]/90 via-[#0B1B34]/55 to-transparent text-white'
                          : 'bg-white/95 backdrop-blur-xs border-t border-[#E2E8F0] text-[#0F172A]'
                      }`}
                    >
                      <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                        {activeHeroSlide.title}
                      </p>
                      <p
                        className={`mt-0.5 text-xs sm:text-sm ${
                          activeHeroSlide.fit === 'cover' ? 'text-slate-200' : 'text-[#475569]'
                        }`}
                      >
                        {activeHeroSlide.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Showcase Switcher */}
                  <div
                    role="tablist"
                    aria-label="Equipamentos em destaque"
                    className="grid grid-cols-3 border-t border-[#E2E8F0] bg-[#F7F9FC] divide-x divide-[#E2E8F0]"
                  >
                    {HERO_SHOWCASE_ITEMS.map((item, idx) => {
                      const active = idx === heroIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setHeroIndex(idx)}
                          className={`px-3 py-3 text-xs font-medium transition-colors text-center truncate cursor-pointer ${
                            active
                              ? 'bg-[#1447A6] text-white'
                              : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Capabilities Strip */}
          <div className="border-t border-[#E2E8F0] bg-[#F7F9FC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
                {KEY_METRICS.map((metric) => (
                  <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                    <p className="font-mono tabular-nums text-base font-semibold text-[#1447A6]">
                      {metric.value}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#0F172A]">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Interactive E-Commerce Scale Catalog */}
        <section id="catalogo" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#1447A6] tracking-wide">
                  Catálogo Comercial e Industrial · Preços em Metical (MT)
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
                  Balanças e Componentes Disponíveis
                </h2>
              </div>
              <p className="text-sm text-[#475569] max-w-md leading-relaxed">
                Preços indicativos prontos para encomenda ou emissão de fatura pró-forma. Todos os
                equipamentos podem ser entregues já calibrados.
              </p>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="mt-8 pb-6 border-b border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Interactive Category Segmented Control */}
              <div
                role="tablist"
                aria-label="Filtrar por categoria"
                className="flex items-center gap-1 p-1 bg-[#EEF2F7] rounded-lg overflow-x-auto"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#1447A6] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar modelo, capacidade..."
                    aria-label="Pesquisar balanças"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#1447A6] focus:ring-2 focus:ring-[#1447A6]/15"
                  />
                </div>

                <div className="relative inline-flex items-center">
                  <SlidersHorizontal className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Ordenar equipamentos"
                    className="w-full sm:w-auto pl-9 pr-8 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:border-[#1447A6] cursor-pointer"
                  >
                    <option value="featured">Ordenar: Destaque</option>
                    <option value="price-asc">Preço: Menor para Maior</option>
                    <option value="price-desc">Preço: Maior para Menor</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Count Info */}
            <div className="mt-5 flex items-center justify-between text-xs text-[#64748B]">
              <span>
                A mostrar{' '}
                <strong className="font-mono tabular-nums text-[#0F172A]">
                  {filteredProducts.length}
                </strong>{' '}
                {filteredProducts.length === 1 ? 'equipamento' : 'equipamentos'}
                {selectedCategory !== 'Todos' ? ` em ${selectedCategory}` : ''}
              </span>
              {totalCartItems > 0 && (
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#1447A6] font-medium hover:underline cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Ver encomenda ({totalCartItems})</span>
                </button>
              )}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 py-16 px-6 bg-white border border-[#E2E8F0] rounded-xl text-center">
                <p className="font-display text-lg font-semibold text-[#0F172A]">
                  Nenhum equipamento encontrado para &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Experimente limpar a pesquisa ou consultar outra categoria de balanças.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todos');
                    setSearchQuery('');
                  }}
                  className="mt-5 px-4 py-2.5 rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Mostrar todos os equipamentos
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
                {filteredProducts.map((product) => {
                  const isAdded = addedFeedbackId === product.id;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white rounded-xl border border-[#E2E8F0] hover:border-[#1447A6]/45 hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 flex flex-col overflow-hidden"
                    >
                      {/* Uniform 4:3 Studio Product Stage */}
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative aspect-[4/3] w-full bg-white border-b border-[#E2E8F0] p-3 sm:p-6 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1447A6]"
                        aria-label={`Ver especificações técnicas de ${product.name}`}
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.shortName}
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
                        />
                      </button>

                      {/* Card Body: Strict Uniform Field Order */}
                      <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-5">
                        <div>
                          {/* Clean Unboxed Metadata */}
                          <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#64748B] truncate">
                            <span className="font-medium text-[#1447A6] shrink-0">
                              {product.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums truncate">
                              {product.capacitySummary}
                            </span>
                            <span aria-hidden="true" className="hidden sm:inline">
                              ·
                            </span>
                            <span className="hidden sm:inline truncate">
                              {product.precisionSummary}
                            </span>
                          </div>

                          <h3 className="mt-1.5 sm:mt-2 font-display text-[13px] sm:text-base font-semibold text-[#0F172A] leading-snug line-clamp-2">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="text-left hover:text-[#1447A6] transition-colors cursor-pointer"
                            >
                              {product.name}
                            </button>
                          </h3>

                          <p className="hidden sm:line-clamp-2 mt-2 text-sm text-[#475569] leading-relaxed">
                            {product.summary}
                          </p>
                        </div>

                        {/* Aligned Price Baseline & Actions */}
                        <div className="pt-3 sm:pt-4 border-t border-[#E2E8F0] space-y-2.5 sm:space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2">
                            <span className="font-mono tabular-nums text-[15px] sm:text-lg font-semibold text-[#0F172A]">
                              {formatMzn(product.priceMzn)}
                            </span>
                            <span className="text-[11px] sm:text-xs text-[#475569] truncate">
                              {product.stockLabel}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="px-2.5 sm:px-3.5 py-2 sm:py-2.5 min-h-[38px] sm:min-h-[42px] rounded-lg border border-[#CBD5E1] hover:border-[#1447A6] text-[#0F172A] hover:text-[#1447A6] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Ver Ficha
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, 1, false)}
                              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[42px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                isAdded
                                  ? 'bg-[#0B1B34] text-white'
                                  : 'bg-[#1447A6] hover:bg-[#0F3785] text-white'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                                  <span>Adicionado</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                                  <span>Adicionar</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Technical Services, Calibration & Mozambique Weighbridges */}
        <ServicesSection />

        {/* SECTION 4: Contacts & Maputo Headquarters */}
        <section id="contactos" className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#1447A6] tracking-wide">
                  Atendimento Direto · Maputo
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                  Visite a nossa loja e oficina em Hulene ou fale connosco agora.
                </h2>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Fornecemos equipamentos para mercados, talhos, indústrias, portos, farmácias e
                  armazéns em todas as províncias de Moçambique.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá BAS — Balança Acessoria e Serviços! Gostaria de falar com um consultor sobre balanças.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1447A6] hover:bg-[#0F3785] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Falar no WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#CBD5E1] hover:border-[#1447A6] text-[#0F172A] hover:text-[#1447A6] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Ligar Agora</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
                  <div className="flex items-center gap-2 text-[#1447A6] mb-3">
                    <Phone className="w-4 h-4" />
                    <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                      Telefones e WhatsApp
                    </h3>
                  </div>
                  <div className="space-y-1.5 font-mono tabular-nums text-sm text-[#0F172A]">
                    <a
                      href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                      className="block hover:text-[#1447A6] transition-colors"
                    >
                      {COMPANY_INFO.phonePrimary}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                      className="block hover:text-[#1447A6] transition-colors"
                    >
                      {COMPANY_INFO.phoneSecondary}
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-[#64748B]">
                    Atendimento comercial, encomendas e suporte técnico imediato.
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
                  <div className="flex items-center gap-2 text-[#1447A6] mb-3">
                    <MapPin className="w-4 h-4" />
                    <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                      Localização
                    </h3>
                  </div>
                  <p className="text-sm font-medium text-[#0F172A]">{COMPANY_INFO.address}</p>
                  <p className="mt-2 text-xs text-[#64748B]">
                    {COMPANY_INFO.hoursWeekdays}
                    <br />
                    {COMPANY_INFO.hoursSaturday}
                  </p>
                </div>

                <div className="sm:col-span-2 p-6 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Facebook className="w-5 h-5 text-[#1447A6] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                        Página Oficial no Facebook
                      </h3>
                      <p className="mt-0.5 text-sm text-[#475569]">{COMPANY_INFO.facebookName}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#64748B] whitespace-nowrap">
                    Entregas em Maputo, Matola e províncias
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Corporate Footer */}
      <footer className="bg-[#0B1B34] text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center p-1.5 shrink-0">
                <BasLogo className="w-full h-full" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="text-xs text-slate-400">
                  {COMPANY_INFO.slogan} · {COMPANY_INFO.taglineEn}
                </p>
              </div>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#catalogo" className="hover:text-white transition-colors">
                Catálogo
              </a>
              <a href="#servicos" className="hover:text-white transition-colors">
                Assistência Técnica
              </a>
              <a href="#pontes-bascula" className="hover:text-white transition-colors">
                Pontes-Báscula
              </a>
              <a href="#contactos" className="hover:text-white transition-colors">
                Contactos
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. Todos os direitos reservados.
            </p>
            <p>{COMPANY_INFO.address} · Moçambique</p>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
