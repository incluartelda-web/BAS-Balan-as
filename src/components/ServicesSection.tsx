import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, SERVICE_PILLARS, buildWhatsAppUrl } from '../data/products';
import { ResilientImage } from './ResilientImage';

type ServiceTab = 'manutencao' | 'ponte-bascula';

export const ServicesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceTab>('manutencao');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [equipmentType, setEquipmentType] = useState('Balança Comercial / Retalho');
  const [location, setLocation] = useState('Maputo / Matola');
  const [details, setDetails] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleTabChange = (tab: ServiceTab) => {
    setActiveTab(tab);
    setTicketId(null);
    if (tab === 'ponte-bascula') {
      setEquipmentType('Ponte-Báscula Rodoviária (60t – 80t)');
    } else {
      setEquipmentType('Balança Comercial / Retalho');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    const generated = `AT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(generated);
  };

  const whatsappSummary = `Olá BAS, submeti o pedido técnico ${ticketId ?? ''} (${
    activeTab === 'ponte-bascula' ? 'Ponte-Báscula' : 'Calibração/Reparação'
  }). Nome: ${contactName}, Equipamento: ${equipmentType}, Local: ${location}. ${details}`;

  return (
    <section
      id="servicos"
      className="bg-[#0B1B34] text-white py-20 sm:py-24 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Engineering Split: Real Mozambique Weighbridge Showcase */}
        <div
          id="pontes-bascula"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#93B4F5]">
                Assistência Técnica Especializada · Todo o País
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance leading-[1.15]">
                Venda, reparação e calibração que mantêm a sua operação sem paragens.
              </h2>
              <p className="mt-4 text-[15px] text-slate-300 leading-relaxed max-w-xl">
                Somos uma empresa especializada em serviços de assistência técnica para balanças em
                Moçambique. Garantimos a confiabilidade e precisão dos seus equipamentos — da
                balança de bancada até à montagem completa de pontes-báscula industriais.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-white/10">
              {SERVICE_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <h3 className="font-display text-base font-semibold text-white">
                    <span className="font-mono text-[#93B4F5] mr-1.5">{pillar.index}</span>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Real Weighbridge Field Photo */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-full rounded-xl overflow-hidden border border-white/12 bg-[#122647]">
              <ResilientImage
                src={COMPANY_INFO.weighbridgeImage}
                alt="Instalação de estrutura metálica de ponte-báscula rodoviária pela equipa técnica BAS em Moçambique"
                fallbackTitle="Montagem de Ponte-Báscula Rodoviária BAS"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1B34]/95 via-[#0B1B34]/65 to-transparent p-6 sm:p-7">
                <p className="text-xs font-mono text-[#93B4F5] tabular-nums">
                  Projeto Real · Montagem em Obra
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Estrutura Metálica de Ponte-Báscula Rodoviária
                </p>
                <p className="mt-1 text-sm text-slate-200 max-w-md">
                  Montagem estrutural, células de carga de 30t/40t, caixa de junção e calibração
                  final no local de operação.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Technical Scheduling & Weighbridge Quote Module */}
        <div className="mt-16 pt-14 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-white text-balance">
              Agendar Calibração, Reparação ou Orçamento de Obra
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Indique o tipo de balança e a localização da sua empresa. A nossa equipa em Maputo
              prepara o diagnóstico técnico, lista de peças de reposição ou proposta chave-na-mão.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                <span className="text-slate-400">Linha Técnica Principal</span>
                <a
                  href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="font-mono tabular-nums text-white hover:text-[#93B4F5] transition-colors"
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                <span className="text-slate-400">Linha Secundária</span>
                <a
                  href={`tel:${COMPANY_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                  className="font-mono tabular-nums text-white hover:text-[#93B4F5] transition-colors"
                >
                  {COMPANY_INFO.phoneSecondary}
                </a>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                <span className="text-slate-400">Oficina & Balcão</span>
                <span className="text-right text-white">Hulene, Rua da Beira · Maputo</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#122647] border border-white/12 rounded-xl p-6 sm:p-8">
            {/* Functional Segmented Selector */}
            <div className="inline-flex p-1 rounded-lg bg-[#0B1B34] border border-white/10 mb-6">
              <button
                type="button"
                onClick={() => handleTabChange('manutencao')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'manutencao'
                    ? 'bg-[#1447A6] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Calibração e Reparação
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('ponte-bascula')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'ponte-bascula'
                    ? 'bg-[#1447A6] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Orçamento Ponte-Báscula
              </button>
            </div>

            {ticketId ? (
              <div className="py-4 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#93B4F5] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs text-[#93B4F5] tabular-nums">
                      Pedido {ticketId}
                    </p>
                    <h4 className="mt-1 font-display text-xl font-bold text-white">
                      Solicitação Técnica Registada
                    </h4>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Obrigado, <strong className="text-white">{contactName}</strong>. A equipa BAS
                      irá responder pelo número{' '}
                      <span className="font-mono text-white">{contactPhone}</span> sobre{' '}
                      <span className="text-white">{equipmentType}</span> em{' '}
                      <span className="text-white">{location}</span>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1447A6] hover:bg-[#1E56BE] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Acelerar via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setTicketId(null);
                      setDetails('');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-white/20 hover:bg-white/5 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Novo Pedido
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="svc-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Nome / Empresa *
                    </label>
                    <input
                      id="svc-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex.: Logística Moçambique, SA"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1B34] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="svc-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="svc-phone"
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+258 87 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#0B1B34] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="svc-equip" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Tipo de Equipamento
                    </label>
                    <select
                      id="svc-equip"
                      value={equipmentType}
                      onChange={(e) => setEquipmentType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1B34] border border-white/15 text-white focus:outline-none focus:border-[#60A5FA]"
                    >
                      {activeTab === 'manutencao' ? (
                        <>
                          <option value="Balança Comercial / Retalho">Balança Comercial / Retalho</option>
                          <option value="Plataforma Industrial (300 kg – 5 t)">
                            Plataforma Industrial (300 kg – 5 t)
                          </option>
                          <option value="Balança de Precisão / Laboratório">
                            Balança de Precisão / Laboratório
                          </option>
                          <option value="Substituição de Célula ou Indicador">
                            Substituição de Célula ou Indicador
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="Ponte-Báscula Rodoviária (60t – 80t)">
                            Ponte-Báscula Rodoviária (60t – 80t)
                          </option>
                          <option value="Conversão / Digitalização de Báscula Existente">
                            Conversão / Digitalização de Báscula Existente
                          </option>
                          <option value="Calibração e Aferição de Ponte-Báscula">
                            Calibração e Aferição de Ponte-Báscula
                          </option>
                        </>
                      )}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="svc-loc" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Localização da Intervenção
                    </label>
                    <input
                      id="svc-loc"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Maputo, Matola, Beira, Nampula..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1B34] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="svc-details" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Descrição da necessidade ou avaria
                  </label>
                  <textarea
                    id="svc-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      activeTab === 'ponte-bascula'
                        ? 'Indique o comprimento pretendido (ex.: 18 m), capacidade e tipo de terreno...'
                        : 'Descreva se necessita de calibração periódica, troca de bateria/célula ou diagnóstico...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1B34] border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1447A6] hover:bg-[#1E56BE] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>
                      {activeTab === 'ponte-bascula'
                        ? 'Pedir Proposta de Ponte-Báscula'
                        : 'Solicitar Assistência Técnica'}
                    </span>
                  </button>
                  <span className="text-xs text-slate-400">
                    Resposta técnica no mesmo dia útil.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
