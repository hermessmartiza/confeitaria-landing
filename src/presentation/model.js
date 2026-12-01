export const STORAGE_KEY = 'confeitto_commercial_presentations_v1'

export const DIAGNOSIS = [
  { key: 'physicalStore', label: 'Loja física', group: 'Operação' },
  { key: 'tables', label: 'Atendimento em mesas', group: 'Operação' },
  { key: 'delivery', label: 'Entrega', group: 'Operação' },
  { key: 'pickup', label: 'Retirada', group: 'Operação' },
  { key: 'orders', label: 'Encomendas', group: 'Operação' },
  { key: 'festival', label: 'Festival de fatias', group: 'Operação' },
  { key: 'instagram', label: 'Vendas pelo Instagram', group: 'Canais' },
  { key: 'whatsapp', label: 'Pedidos manuais no WhatsApp', group: 'Canais' },
  { key: 'ownSite', label: 'Site ou loja própria', group: 'Canais' },
  { key: 'marketplace', label: 'Marketplace', group: 'Canais' },
]

export const MODULES = [
  { key: 'store', title: 'Loja com sua marca', description: 'Catálogo e pedidos em um endereço próprio.', status: 'disponível' },
  { key: 'pickup', title: 'Retirada', description: 'Cliente escolhe retirar o pedido na loja.', status: 'disponível', when: 'pickup' },
  { key: 'delivery', title: 'Delivery', description: 'Pedidos para entrega configurados pela loja.', status: 'configurável', when: 'delivery' },
  { key: 'counter', title: 'PDV de balcão', description: 'Vendas presenciais no mesmo ambiente de gestão.', status: 'disponível', when: 'physicalStore' },
  { key: 'tables', title: 'Mesas', description: 'Fluxo de salão, quando habilitado para a operação.', status: 'configurável', when: 'tables' },
  { key: 'stock', title: 'Disponibilidade de produtos', description: 'Controle do que ainda pode ser vendido.', status: 'disponível' },
  { key: 'presale', title: 'Pré-vendas', description: 'Reserva de quantidades antes da data de venda.', status: 'disponível', when: 'festival' },
  { key: 'coupons', title: 'Cupons', description: 'Campanhas com desconto configurado.', status: 'disponível' },
]

export const SECTION_DEFS = [
  { key: 'cover', title: 'Abertura', required: true },
  { key: 'diagnosis', title: 'O seu cenário' },
  { key: 'opportunity', title: 'A oportunidade' },
  { key: 'slice', title: 'A conta da fatia' },
  { key: 'festival', title: 'Festival de fatias', when: 'festival' },
  { key: 'journey', title: 'Jornada do cliente' },
  { key: 'operation', title: 'Operação conectada' },
  { key: 'comparison', title: 'Comparativo de custos' },
  { key: 'case', title: 'Caso real' },
  { key: 'offer', title: 'Sua proposta' },
  { key: 'next', title: 'Próximo passo', required: true },
]

export const DEFAULT_COPY = {
  cover: 'A melhor fatia do seu negócio deve ficar com você.',
  diagnosis: 'Vamos partir do que já funciona na sua confeitaria.',
  opportunity: 'Seu Instagram atrai clientes. Sua loja própria transforma interesse em pedidos.',
  slice: 'Mesmo produto. Mesmo recebimento. Uma conta clara.',
  festival: 'Organize a demanda antes da primeira fatia sair.',
  journey: 'Do primeiro interesse ao pedido concluído.',
  operation: 'Canais de venda e operação no mesmo lugar.',
  comparison: 'Compare os custos do seu cenário real.',
  case: 'Uma confeitaria que já escolheu o Confeitto.',
  offer: 'Uma proposta para a sua confeitaria.',
  next: 'Vamos colocar sua loja para vender?',
}

const DEFAULT_DIAGNOSIS = Object.fromEntries(DIAGNOSIS.map(({ key }) => [key, 'unknown']))

export function createPresentation() {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(), createdAt: now, updatedAt: now, status: 'rascunho',
    name: '', city: '', responsible: '', logo: '', color: '#b84a5a',
    notes: '', diagnosis: { ...DEFAULT_DIAGNOSIS },
    modules: {}, sections: SECTION_DEFS.map(({ key }) => ({ key, enabled: key !== 'case' })),
    copy: { ...DEFAULT_COPY },
    caseStudy: { name: '', summary: '', source: '', authorized: false },
    competitor: { name: 'Canal atual', source: '', checkedAt: '', monthly: 0, rate: 40, paymentRate: 0, fixedFee: 0, logistics: 0 },
    simulation: { slicePrice: 25, quantity: 300, festivalStock: 300, festivalReserved: 0, festivalSold: 0, monthlySales: 7500, migration: 30, currentOrders: 300, ourPaymentRate: 0, ourLogistics: 0 },
    offer: { monthly: 50, setup: 250, discount: 0, extras: '', validity: '', whatsapp: '', included: 'Loja virtual, catálogo e gestão de pedidos', conditions: '' },
  }
}

export function loadPresentations() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch { return [] }
}

export function savePresentations(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function relevantModules(presentation) {
  return MODULES.filter((module) => module.when ? presentation.diagnosis[module.when] === 'yes' : true)
}

export function visibleSections(presentation) {
  return presentation.sections.filter(({ key, enabled }) => {
    const definition = SECTION_DEFS.find((section) => section.key === key)
    if (key === 'case') return enabled && presentation.caseStudy?.authorized && presentation.caseStudy?.name && presentation.caseStudy?.summary && presentation.caseStudy?.source
    return enabled && (!definition?.when || presentation.diagnosis[definition.when] === 'yes')
  })
}

export function validateMoney(value) {
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? number : 0
}

export function validateRate(value) {
  const number = Number(value)
  return Number.isFinite(number) ? Math.max(0, number) : 0
}

const validNonNegative = (value) => Number.isFinite(Number(value)) && Number(value) >= 0

export function sliceCalculation(price, rate, paymentRate = 0, fixedFee = 0) {
  if (![price, rate, paymentRate, fixedFee].every(validNonNegative)) return null
  const target = validateMoney(price)
  const totalRate = validateRate(rate) + validateRate(paymentRate)
  if (totalRate >= 100) return null
  const fixed = validateMoney(fixedFee)
  const necessary = Math.ceil(((target + fixed) / (1 - totalRate / 100)) * 100 - 1e-8) / 100
  return {
    necessary,
    fee: Math.max(0, necessary - target),
    samePriceReceipt: target * (1 - totalRate / 100) - fixed,
    totalRate,
  }
}

export function festivalCalculation(simulation, competitor) {
  if (![simulation.quantity, simulation.slicePrice, competitor.rate, competitor.paymentRate, competitor.fixedFee].every(validNonNegative)) return null
  const quantity = validateMoney(simulation.quantity)
  const price = validateMoney(simulation.slicePrice)
  const rate = validateRate(competitor.rate) + validateRate(competitor.paymentRate)
  if (rate >= 100) return null
  const gross = quantity * price
  const fees = gross * rate / 100 + quantity * validateMoney(competitor.fixedFee)
  return { gross, fees, afterFees: gross - fees }
}

export function savingsCalculation(presentation) {
  const { competitor: c, simulation: s, offer: o } = presentation
  if ([c.monthly, c.rate, c.paymentRate, c.fixedFee, c.logistics, s.monthlySales, s.currentOrders, s.migration, s.ourPaymentRate, s.ourLogistics, o.monthly, o.setup, o.discount].some((value) => !validNonNegative(value))) return null
  if (Number(s.migration) > 100 || Number(o.discount) > 100) return null
  const sales = validateMoney(s.monthlySales)
  const orders = validateMoney(s.currentOrders)
  const moved = Math.min(100, Math.max(0, Number(s.migration) || 0)) / 100
  const rate = validateRate(c.rate) + validateRate(c.paymentRate)
  if (rate >= 100 || validateRate(s.ourPaymentRate) >= 100) return null
  const current = validateMoney(c.monthly) + sales * rate / 100 + orders * validateMoney(c.fixedFee) + validateMoney(c.logistics)
  const residual = moved === 1 ? 0 : validateMoney(c.monthly) + sales * (1 - moved) * rate / 100 + orders * (1 - moved) * validateMoney(c.fixedFee) + validateMoney(c.logistics) * (1 - moved)
  const own = validateMoney(o.monthly) + sales * moved * validateRate(s.ourPaymentRate) / 100 + validateMoney(s.ourLogistics)
  const projected = residual + own
  return { current, projected, monthly: current - projected, yearOne: (current - projected) * 12 - validateMoney(o.setup) * (1 - validateRate(o.discount) / 100) }
}

export const currency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0)
