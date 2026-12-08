export const FESTIVAL = {
  kicker: 'PARA QUEM VENDE FATIAS',
  title: 'Organize o próximo festival de fatias',
  intro: 'Abra a pré-venda, planeje as retiradas e registre as vendas do balcão sem depender de uma lista perdida no WhatsApp.',
  steps: [
    { title: 'Abra a pré-venda', text: 'Publique os sabores, informe a quantidade disponível e divulgue o link da sua loja.' },
    { title: 'Prepare as retiradas', text: 'Confira os pedidos antes do evento e organize a produção para a data combinada.' },
    { title: 'Venda no balcão', text: 'Registre as vendas presenciais no PDV e confira os pedidos no painel da sua loja.' },
  ],
  demoLabel: 'Pedir uma demonstração pelo WhatsApp',
  message: 'Olá! Quero ver como organizar um festival de fatias no Confeitto.',
  costs: 'O Confeitto não cobra comissão sobre vendas nem taxa própria por pedido. Implantação, mensalidade, tarifas de pagamento e frete são custos separados.',
}

export function festivalDemoLink(number) {
  if (typeof number !== 'string' || !/^[1-9]\d{9,14}$/.test(number)) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(FESTIVAL.message)}`
}
