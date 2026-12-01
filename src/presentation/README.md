# Apresentações comerciais

Rota local: `http://localhost:5191/apresentacao` (`npm run dev -- --port 5191`).
Rota de produção preparada: `https://confeitto.app/apresentacao`.

## Uso

Crie uma apresentação, preencha o perfil e marque cada item do diagnóstico como sim, não ou não sei. O diagnóstico sugere módulos e remove do roteiro seções condicionais, como festival de fatias. Na aba Conteúdo é possível ligar/desligar seções, mudar a ordem com as setas e editar cada frase. A aba Simulações concentra premissas, taxas e fontes. O botão Apresentar abre o modo cliente, com navegação por setas, toque ou botões. Alterações numéricas feitas nesse modo são temporárias.

As apresentações são salvas no `localStorage` do navegador, sob a chave `confeitto_commercial_presentations_v1`. O logotipo deve ter até 400 KB. Não há sincronização entre dispositivos nem link público nesta versão. Notas privadas nunca são renderizadas no modo cliente.

## Conteúdo e regras

- `model.js` define diagnóstico, módulos, ordem padrão, textos iniciais e cálculos. Para cadastrar módulo ou seção, adicione um item ao catálogo correspondente e, para uma seção nova, implemente seu visual em `SlideContent`.
- Módulos com `when` exigem `yes` no diagnóstico; desconhecido não habilita a sugestão. Seções com `when` seguem a mesma regra.
- Um caso real só aparece com autorização, nome, descrição, fonte e a seção ligada. A interface não inclui depoimentos ou resultados predefinidos.
- O canal de comparação tem valores livres. Não há tabela de preços de concorrentes codificada como atual. A apresentação informa quando os números são apenas hipóteses.
- O preço para receber um valor alvo usa arredondamento para cima ao centavo. Taxas somadas de 100% ou mais bloqueiam o cálculo.

Teste: `npm run test:presentation`. Build: `npm run build`.

## Limites atuais

Persistência compartilhada, autenticação específica, link revogável, PDF, importação de leads e cálculo de 12 meses variáveis dependem de uma etapa de backend. A proposta deve ser revisada pelo vendedor antes de ser apresentada; os valores R$ 50/mês e R$ 250 de implantação são referências editáveis, não preço garantido.
