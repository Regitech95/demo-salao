# Aurora Cabelos — site demonstrativo

Site demonstrativo de portfólio para um salão feminino fictício, criado para mostrar como uma página profissional pode apresentar serviços de cabelo, preços e agendamento pelo WhatsApp sem complicação para a cliente.

> Marca, preços, horários, profissionais e contato são fictícios. Nenhum depoimento ou resultado de corte, cor ou tratamento é prometido — a página deixa isso claro no conteúdo, e cor, mechas e alinhamento passam por avaliação do fio e teste de mecha quando aplicável.

## O que a página tem

- **Hero elegante sem fotos**: arcos e fios desenhados só com gradientes CSS, chamada acolhedora e horários em destaque
- **Serviços com preços e duração**: 16 serviços em 4 categorias (Corte & Finalização, Cor & Mechas, Tratamento, Penteados & Noivas), com filtro por categoria e selo nos mais procurados
- **Favoritos de serviços**: o coração em cada cartão guarda o serviço neste navegador (`localStorage`, validado contra o catálogo) e o filtro "Favoritos" mostra só os guardados
- **Pacotes** com preço de/por, itens incluídos e **sessões incluídas em destaque**, incluindo um pacote em destaque (Brilho em Dia, Cronograma Capilar e Cor em Dia)
- **Contador demonstrativo de sessões restantes** em cada pacote: botões −/+ simulam o uso das sessões e o saldo fica salvo só no navegador (`localStorage`), rotulado como simulação local
- **Pacotes com vencimento visível**: cada pacote mostra a validade demonstrativa (60, 90 ou 120 dias conforme o pacote); ao simular a ativação — ou o primeiro uso pelo contador — a página calcula e mostra a data de vencimento e os dias restantes, salvo só no navegador e integrado ao contador de sessões (pacote vencido na simulação não desconta sessão; dá para reiniciar a simulação)
- **Teste de mecha agendado**: seção própria explicando quando é indicado (cor, mechas, balayage e alinhamento) e item específico no agendamento (R$ 0 demonstrativo, sem etapa de pagamento), com lembrete e sugestão de retorno em poucos dias para conversar sobre o próximo passo — deixando claro que o teste orienta a decisão, mas não garante resultado e pode indicar tratar ou esperar
- **Avaliação gratuita de primeira visita** em destaque (hero e seção de agendamento): análise do fio e teste de mecha demonstrativo quando aplicável, pré-seleciona o serviço de R$ 0 demonstrativo e o fluxo confirma sem etapa de pagamento, sem Pix/cartão e sem promessa de resultado
- **Produtos de manutenção com sacola demonstrativa**: catálogo fictício de 8 itens (máscara, óleo finalizador, leave-in, shampoo sem sulfato, condicionador, spray, escova e touca de cetim) com preço fictício, adicionar/remover/quantidade (limite demonstrativo de 10 por item), drawer acessível (Esc fecha e o foco volta), subtotal/total, sacola salva só no navegador e validada contra o catálogo; finalizar reutiliza a etapa de pagamento demonstrativa e monta a mensagem de itens para o WhatsApp fictício — sem venda real e sem promessa de resultado dos produtos
- **Histórico de cor/fórmula da cliente**: formulário (data, serviço/cor, fórmula e observações digitadas pela cliente) para registrar, listar e excluir anotações, com confirmação para apagar tudo; fica salvo só neste navegador (`localStorage`, validado, texto escapado, limite demonstrativo de 50), com aviso de privacidade demonstrativo de que nada sai do navegador e exemplo fictício rotulado, sem dado real pré-preenchido
- **Indicação premiada demonstrativa**: seção com benefício fictício para quem indica (R$ 30 de crédito de exemplo) e para quem é indicada (R$ 20 de desconto de exemplo), regras de exemplo, gerador local de código/link sem dado pessoal (salvo só no navegador), copiar código/link/mensagem e mensagem pronta para o WhatsApp fictício — deixando claro que é demonstração e nenhum prêmio real é garantido; abrir o link com `?indicacao=CÓDIGO` mostra o aviso do código recebido
- **Escolha da profissional** no agendamento: três profissionais fictícias demonstrativas (corte e cor; mechas e penteados; tratamento e finalização) ou "sem preferência", refletida no resumo ao vivo, na mensagem do WhatsApp, no lembrete e no retorno
- **"Minha profissional" favorita**: botões para marcar/remover a profissional favorita junto ao campo do agendamento; ela fica salva só neste navegador (`localStorage`, validado contra a lista de profissionais), já vem pré-selecionada ao abrir o agendamento, a agenda já abre mostrando a semana dela e o status é anunciado (`aria-live`); trocar ou remover atualiza o campo, a agenda e o resumo
- **Agenda de disponibilidade da semana (demonstrativa)**: dentro do agendamento, logo após a escolha da profissional, a cliente vê os 7 dias da semana (seg–dom, com a data de cada dia) e os horários livres/ocupados da profissional escolhida, com legenda (livre, ocupado demonstrativo, já passou, fechado), navegação entre semanas (sem voltar antes da semana atual nem passar do limite de 60 dias), sábado com grade reduzida, domingo fechado e horários já passados de hoje desabilitados; tocar num horário livre (botão real, operável por teclado, com `aria-pressed` e rótulo completo) já preenche data e horário do agendamento, destaca o slot e atualiza o resumo ao vivo. Os ocupados são fictícios e determinísticos (hash de profissional + data + horário, sem sorteio): a mesma profissional, no mesmo dia e horário, mostra sempre o mesmo estado ao recarregar, com equilíbrio por dia (seg–sex: 4 ocupados e 5 livres; sábado: 2 ocupados e 4 livres; hoje, pelo menos 2 livres entre os horários futuros) e agendas diferentes entre profissionais; com "sem preferência", o horário só aparece ocupado quando todas estão ocupadas. Trocar a profissional redesenha a agenda e limpa a seleção se o slot estiver ocupado para a nova profissional; mudar data/horário manualmente sincroniza a semana exibida e o destaque; navegar de semana não apaga a seleção. O campo de horário acompanha a agenda: ocupados aparecem desabilitados com o sufixo "(ocupado — demonstrativo)" e o envio não aceita horário ocupado, já passado ou domingo. Num salão real, a agenda viria do sistema do salão e a confirmação final seguiria pelo WhatsApp
- **Agendamento pelo WhatsApp**: a cliente escolhe serviço ou pacote, profissional e um horário livre na agenda da semana (ou data e horário manualmente), nome e observações — a página monta a mensagem completa e abre o WhatsApp pronta para enviar, com a confirmação final do horário na conversa
- **Lembrete do horário**: na tela de confirmação, a página monta uma mensagem pronta de lembrete com serviço, profissional, data e horário, com botão para abrir no WhatsApp (número fictício) e opção de copiar o texto — demonstrativo, sem envio automático
- **Lembrete de retorno demonstrativo conforme o serviço**: após agendar (serviço, pacote ou avaliação), a confirmação sugere retorno conforme o item (teste de mecha em poucos dias; demais serviços e pacotes em 30 a 45 dias, o prazo de cada item do catálogo) com data calculada e mensagem pronta para copiar/abrir no WhatsApp fictício, deixando claro que nada é enviado automaticamente; a última visita fica salva só no navegador e, ao voltar, um aviso oferece agendar o retorno ou dispensar
- **Filtro que lembra a última categoria** escolhida (`localStorage`, validado contra as categorias reais e Favoritos) e restaura ao abrir
- **Tema claro/escuro**: segue o aparelho (`prefers-color-scheme`) e tem botão manual no topo cuja escolha fica salva neste navegador, com contraste legível nos dois temas
- **Barra fixa no celular** com "Agendar horário" e "Ver pacotes" sempre visíveis, com espaço reservado no fim da página para não cobrir o conteúdo
- **Prova social honesta e demonstrativa**: seção que mostra o que dá para conferir na própria página (preço visível, avaliação prévia, sem promessa de resultado) e deixa claro que depoimentos reais só entrariam com autorização — nenhum depoimento, nome ou avaliação fictícia
- **Horários que se ajustam ao dia**: sábado com grade reduzida (9h às 15h), domingo fechado na agenda e bloqueado no agendamento com aviso gentil, horários já passados de hoje desabilitados na agenda e fora do campo de horário, ocupados demonstrativos desabilitados no campo e limite de 60 dias para agendar
- **Resumo ao vivo** da escolha antes de enviar, com mensagens de erro claras e acessíveis
- **Etapa de pagamento demonstrativa** ao fechar o agendamento: Pix, cartão de crédito com parcelas ou pagar no local, com tela de confirmação antes de enviar pelo WhatsApp
- **Seção sobre** com painéis ilustrativos em CSS (cor, corte e tratamento), diferenciais e posicionamento honesto sobre resultados
- **Comparador antes/depois demonstrativo e rotulado**: slider acessível por teclado (setas) sobre texturas de fios geradas em CSS, com aviso claro de que é imagem demonstrativa/ilustrativa — não é foto de cliente, não é antes/depois real de cabelo, resultados variam conforme cada fio e nenhum é prometido
- **Galeria de estilos ilustrativa**: ondas suaves, liso polido, cachos definidos e preso de festa desenhados só com gradientes CSS, rotulados como ilustração — não são fotos de clientes nem promessa de resultado
- **Quiz rápido "qual cuidado seu cabelo pede"**: três perguntas (objetivo, tempo disponível, frequência) que sugerem um serviço, pacote ou a avaliação gratuita do catálogo, com preço e duração/sessões e botão que pré-seleciona a sugestão no agendamento; aviso honesto de que não é diagnóstico nem substitui a avaliação presencial do fio
- **Atendimento inicial com orçamento por perguntas rápidas**: objetivo, serviços escolhidos (serviços e pacotes), prazo e nome opcional geram resumo com total demonstrativo somado dos preços do catálogo, mensagem pronta para o WhatsApp fictício e opção de copiar — sem compromisso, valor final confirmado na avaliação
- **Internet fraca/offline**: `sw.js` (service worker com cache versionado) guarda o essencial (HTML, CSS e JS — a página não usa arquivos de imagem) neste aparelho; navegação tenta a rede e cai para a cópia salva sem conexão, arquivos abrem do cache e atualizam em segundo plano; registro protegido só em http(s) — em `file://` nada é registrado e a página segue normal; aviso honesto na página quando está offline ou a conexão parece fraca
- **Horários de atendimento** e **perguntas frequentes** (avaliação e teste de mecha, remarcação, pagamento e parcelas, manutenção em casa, resultados que variam)
- Botão flutuante de WhatsApp, menu móvel, animações suaves de entrada e respeito a `prefers-reduced-motion`
- Movimento cinematográfico: hero em camadas com título revelado palavra por palavra, parallax leve, revelação escalonada por rolagem, contadores do próprio catálogo, barra de progresso de leitura e microinterações nos botões e cartões (CSS + JS puro, só `transform`/`opacity`, desligado com `prefers-reduced-motion`)

## Tecnologias

- HTML5 semântico, CSS3 (variáveis, grid, flexbox) e JavaScript puro, sem framework
- Identidade própria: marfim, terracota suave e dourado rosé, com Playfair Display e Nunito Sans (Google Fonts)
- Nenhum arquivo de imagem: hero, painéis, comparador e galeria são gradientes, texturas CSS e SVG inline
- SEO básico: meta description, Open Graph e dados estruturados (JSON-LD) de salão de cabeleireiro (`HairSalon`)
- Acessibilidade: foco visível reforçado, link para pular ao conteúdo, labels e ajudas ligadas aos campos (`aria-describedby`), contagem e resumo anunciados (`aria-live`), menu fechável com Esc devolvendo o foco, modal com foco inicial no título, Esc nativo e foco devolvido a quem abriu, FAQ com `details/summary`, slider do comparador operável por teclado

## Como rodar

É um site estático: basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor simples:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Pagar agora ou no dia + área do profissional (demonstrativo)

No agendamento, o cliente escolhe **pagar agora** (Pix/cartão demonstrativo no site) ou **pagar no dia** do atendimento (confirmação direta, sem etapa de pagamento); a escolha aparece no resumo, na confirmação e na mensagem do WhatsApp fictício. Itens gratuitos (R$ 0) não mostram essa escolha.

A seção **“Meu dia”** demonstra a área do profissional: agenda do dia organizada a partir dos mesmos horários ocupados demonstrativos da agenda da semana (cliente e serviço fictícios por horário), lembrete do próximo atendimento, produtos vendidos pelo site no dia (fictícios) totais do dia, **controle financeiro demonstrativo** (faturamento diário, semanal e mensal de serviços + produtos, já pago vs. a receber no dia, gráfico de barras da semana em CSS e entradas do mês por serviço e por produto, tudo fictício e consistente com a agenda demonstrativa) e **estoque demonstrativo** dos produtos vendidos (quantidade fictícia, estoque mínimo, aviso de baixo/acabando/sem estoque e entrada/saída simuladas salvas só neste navegador, com restauração das quantidades), com navegação entre profissionais e dias. Num projeto real, essa área teria login do profissional e dados vindos do sistema da casa.

## Pagamento (demonstrativo)

A página tem uma etapa de pagamento no fechamento, com três opções:

- **Pix** — QR Code ilustrativo e código copia-e-cola fictício
- **Cartão de crédito** — formulário demonstrativo com máscara, conferência de formato e parcelas em até 6x (use o cartão de teste `4242 4242 4242 4242`)
- **Pagar no local, no dia do atendimento**

É uma **simulação visual**: nenhum pagamento real é processado, nenhum dado de cartão é enviado para servidor ou armazenado, e a tela de confirmação (com número `DEMO-XXXXXX`) deixa isso explícito. Não digite dados reais de cartão.

Num projeto real, o pagamento entra por um **provedor/gateway reconhecido** (Pix e cartão): a cliente paga na página segura do provedor ou com os dados trafegando direto para ele — o site **nunca armazena número de cartão**. A confirmação do pagamento chega ao sistema por **webhook verificado** (assinatura conferida) do provedor, e só então o pedido/agendamento é dado como pago. As condições de parcelamento (número de parcelas e juros) são as do provedor e do salão, exibidas antes da confirmação.

## Como adaptar para um salão real

1. Troque a constante `WHATSAPP` no início do `script.js` pelo número oficial (código do país + DDD + número, só dígitos).
2. Ajuste as listas `SERVICOS`, `PACOTES` (incluindo `validadeDias`) e `PRODUTOS` no `script.js` com serviços, pacotes, produtos, preços, durações e prazos de retorno (`retornoDias`) reais; cor e química devem manter o aviso de avaliação/teste de mecha. Histórico de cor, sacola, validade simulada e código de indicação são locais/demonstrativos: num projeto real, saldo, validade, pedidos e benefícios viriam do cadastro/sistema do salão, com as regras e a privacidade confirmadas.
3. Ajuste `PROFISSIONAIS`, `HORARIOS_SEMANA` e `HORARIOS_SABADO` conforme a equipe e a agenda do salão. A agenda da semana desta demonstração gera os horários ocupados de forma fictícia e determinística na própria página (`estadoHorarioAgenda`/`ocupadosDemonstrativosDoDia` no `script.js`): num projeto real, troque essa geração pela disponibilidade vinda do sistema/agenda do salão (com a confirmação final pelo WhatsApp) e ajuste os textos que rotulam os ocupados como demonstrativos. A "minha profissional" favorita é apenas uma preferência salva no navegador da cliente (`localStorage`), sem conta nem envio de dados.
4. Substitua marca, textos e horários no `index.html`; se entrar foto real, use apenas imagens próprias ou autorizadas e atualize a lista do `sw.js` (e a versão do cache).
5. Remova a faixa de "projeto demonstrativo" do topo e do rodapé.
6. Publique em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages) e conecte o domínio do salão.

## Estrutura

```
demo-salao/
├── index.html      # página completa
├── estilo.css      # identidade visual marfim/terracota/dourado rosé, responsivo
├── script.js       # serviços, teste de mecha, pacotes/validade, produtos/sacola, histórico, indicação, favoritos, profissional favorita, agenda semanal demonstrativa, filtros, quiz, orçamento e agendamento
└── sw.js           # cache versionado do essencial (internet fraca/offline)
```

## Segurança

- **Pagamento sem guardar cartão**: esta página nunca pede nem guarda número, validade ou CVV. O fluxo demonstrativo mostra Pix fictício e cartão apenas como simulação de parcelas; num projeto real, o cliente paga pelo Pix do negócio ou pelo link seguro da operadora de pagamento (ex.: PagBank ou InfinitePay), informa o cartão só na página da operadora e o dinheiro cai na conta cadastrada nela. Preço à vista, parcelas e taxa da operadora aparecem antes de confirmar.
- **Área do dono** (`#area-dono`, arquivos `seguranca.js` e `seguranca.css`): senha forte obrigatória (mínimo de 12 caracteres com maiúscula, minúscula, número e símbolo, sem senha comum, sequência óbvia ou nome do negócio), guardada só como hash com sal (PBKDF2) — nunca em texto puro. Verificação em duas etapas opcional com aplicativo autenticador (TOTP) e códigos de recuperação de uso único guardados como hash; o segredo do autenticador fica cifrado com a senha do dono. Sessão expira após 15 minutos de inatividade, tentativas erradas repetidas bloqueiam o acesso por alguns minutos, há registro de acessos e botão para desconectar de todos os aparelhos (trocar a senha também encerra as outras sessões).
- **Limite honesto da demonstração**: sem servidor, a credencial de teste e o registro ficam só neste navegador, e a redefinição de acesso demonstrativo apaga a senha de teste deste aparelho para ninguém ficar trancado fora da vitrine. Num projeto real de cliente, login, sessões, registro e recuperação rodam no servidor, com aviso ao dono em login novo — o desenho de segurança é o mesmo, com a proteção valendo em todos os aparelhos.
- **Painel do profissional protegido**: a área "Meu dia" (agenda, faturamento e estoque demonstrativos) só aparece depois do login do dono; sem login, a página mostra o aviso de área protegida.
