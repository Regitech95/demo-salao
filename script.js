// Aurora Cabelos — projeto demonstrativo de portfólio.
// Para adaptar a um salão real: troque o número abaixo pelo WhatsApp
// oficial (código do país + DDD + número, só dígitos) e ajuste os
// serviços, pacotes e horários nas listas a seguir.
const WHATSAPP = "5500000000000"; // número fictício demonstrativo

const SERVICOS = [
  { id: "corte-feminino", nome: "Corte feminino", categoria: "Corte & Finalização", preco: 89, duracao: "1h", destaque: "Mais procurado", retornoDias: 45,
    descricao: "Corte pensado para o seu formato de rosto e rotina, com lavagem e finalização incluídas." },
  { id: "escova-modelada", nome: "Escova modelada", categoria: "Corte & Finalização", preco: 69, duracao: "50 min", retornoDias: 30,
    descricao: "Lavagem, escova e acabamento com movimento ou alinhado, conforme a sua preferência." },
  { id: "corte-escova", nome: "Corte + escova", categoria: "Corte & Finalização", preco: 139, duracao: "1h30", retornoDias: 45,
    descricao: "Renovação completa: corte, lavagem, escova e orientação de finalização em casa." },
  { id: "franja", nome: "Franja e acabamento", categoria: "Corte & Finalização", preco: 35, duracao: "20 min", retornoDias: 30,
    descricao: "Ajuste de franja e pontas entre um corte e outro, para manter o desenho em dia." },
  { id: "coloracao-raiz", nome: "Coloração — retoque de raiz", categoria: "Cor & Mechas", preco: 169, duracao: "1h30", retornoDias: 40,
    descricao: "Retoque da raiz com tonalização do comprimento quando necessário. Avaliação do fio antes da aplicação." },
  { id: "coloracao-completa", nome: "Coloração completa", categoria: "Cor & Mechas", preco: 219, duracao: "2h", retornoDias: 45,
    descricao: "Cor uniforme da raiz às pontas, com escolha do tom a partir da análise do seu fio e histórico." },
  { id: "mechas-luzes", nome: "Mechas / luzes", categoria: "Cor & Mechas", preco: 329, duracao: "3h", destaque: "Mais procurado", retornoDias: 45,
    descricao: "Clareamento em mechas com tonalização e tratamento pós-cor. Teste de mecha antes, quando aplicável." },
  { id: "balayage", nome: "Balayage demonstrativa", categoria: "Cor & Mechas", preco: 389, duracao: "3h30", retornoDias: 45,
    descricao: "Clareamento com transição suave a partir do comprimento. O tom possível depende do teste de mecha e do histórico do fio." },
  { id: "hidratacao-capilar", nome: "Hidratação capilar", categoria: "Tratamento", preco: 99, duracao: "1h", retornoDias: 30,
    descricao: "Reposição de água e maciez para fios ressecados, com massagem no couro cabeludo e finalização." },
  { id: "nutricao-capilar", nome: "Nutrição capilar", categoria: "Tratamento", preco: 119, duracao: "1h", retornoDias: 30,
    descricao: "Reposição de lipídios para fios opacos e com frizz, indicada após análise do fio." },
  { id: "reconstrucao-capilar", nome: "Reconstrução capilar", categoria: "Tratamento", preco: 149, duracao: "1h15", retornoDias: 35,
    descricao: "Tratamento de força para fios sensibilizados por química, com plano de manutenção em casa." },
  { id: "alinhamento", nome: "Alinhamento / progressiva", categoria: "Tratamento", preco: 249, duracao: "2h30", retornoDias: 45,
    descricao: "Redução de volume e frizz somente após avaliação do fio e teste de mecha quando aplicável. Nem todo cabelo pode receber — a decisão é da avaliação." },
  { id: "penteado-festa", nome: "Penteado de festa", categoria: "Penteados & Noivas", preco: 149, duracao: "1h", retornoDias: 30,
    descricao: "Preso, semipreso ou ondas para eventos, montado para durar a festa com conforto." },
  { id: "prova-penteado", nome: "Prova de penteado (noivas)", categoria: "Penteados & Noivas", preco: 129, duracao: "1h", retornoDias: 30,
    descricao: "Teste do penteado do grande dia com antecedência, para ajustar volume, véu e acessórios com calma." },
  { id: "maquiagem-leve", nome: "Maquiagem leve", categoria: "Penteados & Noivas", preco: 99, duracao: "45 min", retornoDias: 30,
    descricao: "Maquiagem suave para acompanhar o penteado em eventos, fotos e celebrações." },
  { id: "penteado-maquiagem", nome: "Penteado + maquiagem leve", categoria: "Penteados & Noivas", preco: 219, duracao: "1h45", destaque: "Para eventos", retornoDias: 30,
    descricao: "Produção completa para o evento: penteado e maquiagem leve no mesmo horário." }
];

const PACOTES = [
  { id: "pacote-brilho", nome: "Brilho em Dia", precoDe: 276, preco: 229, destaque: false, sessoes: 4, retornoDias: 30, validadeDias: 60,
    descricao: "Escova sempre em dia, sem precisar pensar toda semana.",
    itens: ["4 escovas modeladas", "Lavagem incluída em todas", "Orientação de finalização em casa"] },
  { id: "pacote-cronograma", nome: "Cronograma Capilar", precoDe: 446, preco: 359, destaque: true, sessoes: 4, retornoDias: 35, validadeDias: 90,
    descricao: "Hidratação, nutrição e reconstrução alternadas conforme o fio pede.",
    itens: ["2 hidratações capilares", "1 nutrição capilar", "1 reconstrução capilar", "Avaliação do fio incluída"] },
  { id: "pacote-cor", nome: "Cor em Dia", precoDe: 507, preco: 429, destaque: false, sessoes: 3, retornoDias: 40, validadeDias: 120,
    descricao: "Raiz retocada com constância, sem deixar a cor desbotar no caminho.",
    itens: ["3 retoques de raiz", "Tonalização quando necessária", "Lembrete de retorno pelo WhatsApp"] }
];

/* Avaliação gratuita da primeira visita: valor zero demonstrativo.
   Análise do fio e teste de mecha demonstrativo quando aplicável.
   O fluxo de agendamento trata esse item sem etapa de pagamento. */
const AVALIACAO = { id: "avaliacao-gratuita", nome: "Avaliação gratuita — primeira visita", preco: 0, duracao: "30 min", retornoDias: 30 };

/* Teste de mecha com horário próprio: valor zero demonstrativo,
   indicado antes de cor, mechas, balayage e alinhamento.
   Orienta a decisão, mas não garante resultado; o retorno sugerido
   é curto (conversar sobre o próximo passo em poucos dias). */
const TESTE_MECHA = { id: "teste-de-mecha", nome: "Teste de mecha demonstrativo", preco: 0, duracao: "30 min", retornoDias: 7 };

/* Profissionais fictícias, só para demonstrar a escolha no agendamento. */
const PROFISSIONAIS = [
  { id: "sem-preferencia", nome: "Sem preferência" },
  { id: "renata", nome: "Renata — corte e cor (profissional demonstrativa)" },
  { id: "paula", nome: "Paula — mechas e penteados (profissional demonstrativa)" },
  { id: "beatriz", nome: "Beatriz — tratamento e finalização (profissional demonstrativa)" }
];

const HORARIOS_SEMANA = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const HORARIOS_SABADO = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00"];

/* ---------- Agenda semanal demonstrativa: lógica de ocupação ----------
   Os horários ocupados são fictícios, gerados nesta página de forma
   determinística (hash de profissional + data + horário, sem sorteio):
   a mesma profissional, no mesmo dia e horário, mostra sempre o mesmo
   estado ao recarregar. A construção garante equilíbrio em dia aberto
   futuro (seg–sex: 4 ocupados e 5 livres; sábado: 2 ocupados e
   4 livres), agendas diferentes entre profissionais e, no dia de
   hoje, pelo menos 2 horários livres entre os que ainda não passaram
   (quando restam pelo menos 2). Com "sem preferência", o horário só
   aparece ocupado quando todas as profissionais estão ocupadas nele.
   Num projeto real, esta geração é substituída pela agenda vinda do
   sistema do salão; a confirmação final segue pelo WhatsApp. */
/* agenda-logica-inicio */
function analisarISO(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ""))) return null;
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) return null;
  return data;
}
function isoDaData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}
function somarDiasAgenda(iso, dias) {
  const data = analisarISO(iso);
  if (!data) return "";
  data.setDate(data.getDate() + Number(dias || 0));
  return isoDaData(data);
}
function segundaFeiraDaSemana(iso) {
  const data = analisarISO(iso);
  if (!data) return "";
  const deslocamento = (data.getDay() + 6) % 7; // segunda = 0 … domingo = 6
  data.setDate(data.getDate() - deslocamento);
  return isoDaData(data);
}
function horariosDoDiaISO(iso) {
  const data = analisarISO(iso);
  if (!data) return [];
  if (data.getDay() === 0) return []; // domingo: fechado
  return data.getDay() === 6 ? [...HORARIOS_SABADO] : [...HORARIOS_SEMANA];
}
function hashTexto(texto) {
  let hash = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    hash = Math.imul(hash ^ texto.charCodeAt(i), 16777619) >>> 0;
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 2246822519) >>> 0;
  hash ^= hash >>> 13;
  return hash >>> 0;
}
function ordenarPorHash(horarios, semente) {
  return [...horarios].sort((a, b) => {
    const diferenca = hashTexto(`${semente}|${a}`) - hashTexto(`${semente}|${b}`);
    return diferenca !== 0 ? diferenca : a.localeCompare(b);
  });
}
/* Papéis de cada horário ocupado do dia, para uma profissional:
   - comum: um horário ocupado para todas (garante que "sem
     preferência" também tenha algum ocupado em dia futuro);
   - marcador: um horário só desta profissional, que as outras não
     ocupam (garante agendas diferentes entre profissionais);
   - preenchimento: os demais ocupados, pelo hash da profissional. */
function papeisOcupacaoDoDia(profissionalId, iso) {
  const horarios = horariosDoDiaISO(iso);
  const papeis = { comum: "", marcador: "", preenchimento: [] };
  if (horarios.length === 0) return papeis;
  const profissionais = PROFISSIONAIS.filter((prof) => prof.id !== "sem-preferencia");
  papeis.comum = ordenarPorHash(horarios, `todas|${iso}`)[0];
  const candidatosMarcador = ordenarPorHash(
    horarios.filter((h) => h !== papeis.comum), `marcador|${iso}`);
  const marcadores = {};
  profissionais.forEach((prof, indice) => { marcadores[prof.id] = candidatosMarcador[indice] || ""; });
  papeis.marcador = marcadores[profissionalId] || "";
  const totalOcupados = Math.round(horarios.length * 0.4); // 9 → 4; 6 → 2
  const reservados = new Set([papeis.comum, ...Object.values(marcadores)]);
  const livresParaPreencher = horarios.filter((h) => !reservados.has(h));
  papeis.preenchimento = ordenarPorHash(livresParaPreencher, `${profissionalId}|${iso}`)
    .slice(0, Math.max(0, totalOcupados - 2));
  return papeis;
}
function referenciaAgora(agora) {
  return agora && typeof agora.getTime === "function" && !Number.isNaN(agora.getTime())
    ? agora : new Date();
}
function minutosDoHorario(horario) {
  const [hh, mm] = String(horario || "").split(":").map(Number);
  return Number.isInteger(hh) && Number.isInteger(mm) ? hh * 60 + mm : NaN;
}
/* Conjunto de horários ocupados demonstrativos de uma profissional
   num dia. No dia de hoje, se sobrarem menos de 2 livres entre os
   horários futuros, libera ocupados futuros (primeiro os de
   preenchimento, depois o marcador e por último o comum, sempre
   pelo hash) até garantir 2 livres futuros, quando existirem. */
function ocupadosDemonstrativosDoDia(profissionalId, iso, agora) {
  const horarios = horariosDoDiaISO(iso);
  const ocupados = new Set();
  if (horarios.length === 0) return ocupados;
  const papeis = papeisOcupacaoDoDia(profissionalId, iso);
  if (papeis.comum) ocupados.add(papeis.comum);
  if (papeis.marcador) ocupados.add(papeis.marcador);
  papeis.preenchimento.forEach((h) => ocupados.add(h));

  const referencia = referenciaAgora(agora);
  if (iso === isoDaData(referencia)) {
    const agoraMinutos = referencia.getHours() * 60 + referencia.getMinutes();
    const futuros = horarios.filter((h) => minutosDoHorario(h) > agoraMinutos);
    const metaLivres = Math.min(2, futuros.length);
    let livresFuturos = futuros.filter((h) => !ocupados.has(h)).length;
    if (livresFuturos < metaLivres) {
      const ordemLiberacao = [
        ...ordenarPorHash(papeis.preenchimento, `${profissionalId}|${iso}`),
        papeis.marcador,
        papeis.comum
      ].filter((h) => h && futuros.includes(h) && ocupados.has(h));
      for (const horario of ordemLiberacao) {
        if (livresFuturos >= metaLivres) break;
        ocupados.delete(horario);
        livresFuturos += 1;
      }
    }
  }
  return ocupados;
}
/* Estado de um horário: "livre", "ocupado", "passado" ou "fechado".
   Com "sem-preferencia" (ou id desconhecido), só é "ocupado" quando
   todas as profissionais estão ocupadas naquele horário. */
function estadoHorarioAgenda(profissionalId, iso, horario, agora) {
  const horarios = horariosDoDiaISO(iso);
  if (!horarios.includes(horario)) return "fechado";
  const referencia = referenciaAgora(agora);
  const hojeISO = isoDaData(referencia);
  if (iso < hojeISO) return "passado";
  if (iso === hojeISO) {
    const agoraMinutos = referencia.getHours() * 60 + referencia.getMinutes();
    if (minutosDoHorario(horario) <= agoraMinutos) return "passado";
  }
  const profissionais = PROFISSIONAIS.filter((prof) => prof.id !== "sem-preferencia");
  const escolhida = profissionais.find((prof) => prof.id === profissionalId);
  if (escolhida) {
    return ocupadosDemonstrativosDoDia(escolhida.id, iso, referencia).has(horario)
      ? "ocupado" : "livre";
  }
  const todasOcupadas = profissionais.every((prof) =>
    ocupadosDemonstrativosDoDia(prof.id, iso, referencia).has(horario));
  return todasOcupadas ? "ocupado" : "livre";
}
/* agenda-logica-fim */

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/* Texto digitado pela cliente nunca entra como HTML na página. */
function escaparHTML(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

const gradeServicos = document.getElementById("gradeServicos");
const filtrosEl = document.getElementById("filtros");
const contagemEl = document.getElementById("contagem");
const vazioEl = document.getElementById("vazio");
const campoServico = document.getElementById("campoServico");
const campoProfissional = document.getElementById("campoProfissional");
const notaAvaliacao = document.getElementById("notaAvaliacao");
const notaTesteMecha = document.getElementById("notaTesteMecha");
const textoEnviarAgendamento = document.getElementById("textoEnviarAgendamento");
const campoData = document.getElementById("campoData");
const campoHorario = document.getElementById("campoHorario");
const campoNome = document.getElementById("campoNome");
const campoObs = document.getElementById("campoObs");
const formErro = document.getElementById("formErro");
const resumoEl = document.getElementById("resumo");
const favoritaStatus = document.getElementById("favoritaStatus");
const botaoMarcarFavorita = document.getElementById("botaoMarcarFavorita");
const botaoRemoverFavorita = document.getElementById("botaoRemoverFavorita");
const agendaProfissionalTexto = document.getElementById("agendaProfissionalTexto");
const agendaPeriodo = document.getElementById("agendaPeriodo");
const agendaGrade = document.getElementById("agendaGrade");
const agendaFeedback = document.getElementById("agendaFeedback");
const botaoSemanaAnterior = document.getElementById("agendaSemanaAnterior");
const botaoSemanaProxima = document.getElementById("agendaSemanaProxima");

/* Filtro lembrado neste navegador, validado contra as categorias reais. */
/* Favoritos salvos só neste navegador, validados contra o catálogo. */
function favoritosSalvos() {
  try {
    const lista = JSON.parse(localStorage.getItem("aurora-demo-favoritos") || "[]");
    if (Array.isArray(lista)) return lista.filter((id) => SERVICOS.some((serv) => serv.id === id));
  } catch { /* sem armazenamento: nenhum favorito */ }
  return [];
}
let favoritos = favoritosSalvos();
function alternarFavorito(id) {
  favoritos = favoritos.includes(id) ? favoritos.filter((f) => f !== id) : [...favoritos, id];
  try { localStorage.setItem("aurora-demo-favoritos", JSON.stringify(favoritos)); } catch { /* segue sem salvar */ }
  renderizarServicos();
}

function categoriaSalva() {
  try {
    const salva = localStorage.getItem("aurora-demo-filtro");
    const validas = ["Todos", "Favoritos", ...new Set(SERVICOS.map((s) => s.categoria))];
    if (validas.includes(salva)) return salva;
  } catch { /* sem armazenamento: começa em Todos */ }
  return "Todos";
}
let categoriaAtiva = categoriaSalva();

/* ---------- Serviços ---------- */
function renderizarFiltros() {
  const categorias = ["Todos", "Favoritos", ...new Set(SERVICOS.map((s) => s.categoria))];
  filtrosEl.innerHTML = categorias
    .map((cat) => `<button type="button" class="filtro${cat === categoriaAtiva ? " ativo" : ""}" data-categoria="${cat}" aria-pressed="${cat === categoriaAtiva}">${cat}</button>`)
    .join("");
  filtrosEl.querySelectorAll(".filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.categoria;
      try { localStorage.setItem("aurora-demo-filtro", categoriaAtiva); } catch { /* segue sem salvar */ }
      renderizarFiltros();
      renderizarServicos();
    });
  });
}

function renderizarServicos() {
  const lista = categoriaAtiva === "Todos"
    ? SERVICOS
    : categoriaAtiva === "Favoritos"
      ? SERVICOS.filter((s) => favoritos.includes(s.id))
      : SERVICOS.filter((s) => s.categoria === categoriaAtiva);

  gradeServicos.innerHTML = lista.map((s) => `
    <article class="cartao-servico">
      ${s.destaque ? `<span class="selo-destaque">${s.destaque}</span>` : ""}
      <span class="servico-categoria">${s.categoria}</span>
      <h3>${s.nome}</h3>
      <p>${s.descricao}</p>
      <div class="servico-rodape">
        <div class="servico-preco">
          <strong>${formatarPreco(s.preco)}</strong>
          <span>${s.duracao} de atendimento</span>
        </div>
        <div class="servico-acoes">
          <button type="button" class="servico-favorito" data-favorito="${s.id}" aria-pressed="${favoritos.includes(s.id)}" aria-label="${favoritos.includes(s.id) ? "Remover" : "Guardar"} ${s.nome} nos favoritos deste navegador">${favoritos.includes(s.id) ? "♥" : "♡"}</button>
          <button type="button" class="servico-agendar" data-agendar="${s.id}">Agendar</button>
        </div>
      </div>
    </article>`).join("");

  contagemEl.textContent = lista.length === 1
    ? "1 serviço nesta categoria"
    : `${lista.length} serviços${categoriaAtiva === "Todos" ? "" : " nesta categoria"}`;
  vazioEl.hidden = lista.length > 0;

  gradeServicos.querySelectorAll("[data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
  gradeServicos.querySelectorAll("[data-favorito]").forEach((botao) => {
    botao.addEventListener("click", () => alternarFavorito(botao.dataset.favorito));
  });
  if (categoriaAtiva === "Favoritos" && lista.length === 0) {
    vazioEl.textContent = "Nenhum favorito ainda. Toque no coração de um serviço para guardá-lo aqui, só neste navegador.";
  } else {
    vazioEl.textContent = "Nenhum serviço nesta categoria no momento.";
  }
}

/* ---------- Pacotes ---------- */
/* Contador demonstrativo de sessões restantes: fica salvo só neste
   navegador (localStorage), sem conta e sem envio para servidor. */
function sessoesRestantes(pacote) {
  try {
    const salvo = Number(localStorage.getItem(`aurora-demo-sessoes-${pacote.id}`));
    if (Number.isInteger(salvo) && salvo >= 0 && salvo <= pacote.sessoes) return salvo;
  } catch { /* navegador sem armazenamento: usa o total do pacote */ }
  return pacote.sessoes;
}

function salvarSessoesRestantes(pacote, valor) {
  const limitado = Math.max(0, Math.min(pacote.sessoes, valor));
  try { localStorage.setItem(`aurora-demo-sessoes-${pacote.id}`, String(limitado)); } catch { /* segue sem salvar */ }
  const mostrador = document.getElementById(`sessoes-restantes-${pacote.id}`);
  if (mostrador) mostrador.textContent = String(limitado);
  const rotulo = document.getElementById(`sessoes-rotulo-${pacote.id}`);
  if (rotulo) rotulo.textContent = limitado === 1 ? "sessão restante" : "sessões restantes";
  return limitado;
}


/* Validade demonstrativa do pacote: dias contados a partir da
   ativação simulada (ou do primeiro uso simulado), salva só neste
   navegador e integrada ao contador de sessões acima. */
function validadeDiasValidos(dias) {
  const numero = Number(dias);
  return Number.isInteger(numero) && numero >= 1 && numero <= 365 ? numero : 90;
}
function isoDataValida(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ""))) return false;
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
}
function somarDiasISO(iso, dias) {
  if (!isoDataValida(iso)) return "";
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  data.setDate(data.getDate() + Number(dias || 0));
  return dataLocalISO(data);
}
function diferencaDiasISO(deISO, ateISO) {
  if (!isoDataValida(deISO) || !isoDataValida(ateISO)) return NaN;
  const [a1, m1, d1] = deISO.split("-").map(Number);
  const [a2, m2, d2] = ateISO.split("-").map(Number);
  return Math.round((Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 86400000);
}
function ativacaoPacote(pacote) {
  try {
    const salvo = localStorage.getItem(`aurora-demo-pacote-ativacao-${pacote.id}`);
    if (isoDataValida(salvo) && salvo <= dataLocalISO(new Date())) return salvo;
  } catch { /* sem armazenamento: pacote não ativado nesta visita */ }
  return "";
}
function statusValidadePacote(pacote, ativacaoISO, hojeISO) {
  const validadeDias = validadeDiasValidos(pacote.validadeDias);
  if (!isoDataValida(ativacaoISO)) {
    return { estado: "nao-ativado", validadeDias, ativacaoISO: "", vencimentoISO: "", diasRestantes: null };
  }
  const vencimentoISO = somarDiasISO(ativacaoISO, validadeDias);
  const diasRestantes = diferencaDiasISO(hojeISO || dataLocalISO(new Date()), vencimentoISO);
  const estado = diasRestantes < 0 ? "vencido" : diasRestantes === 0 ? "vence-hoje" : "ativo";
  return { estado, validadeDias, ativacaoISO, vencimentoISO, diasRestantes };
}
function textoValidadePacote(pacote, status) {
  if (status.estado === "nao-ativado") {
    return `Validade demonstrativa: ${status.validadeDias} dias a partir da ativação simulada. Ainda não ativado nesta simulação.`;
  }
  const ativado = `Ativado (simulação) em ${formatarDataCompleta(status.ativacaoISO)}`;
  const vence = `vence em ${formatarDataCompleta(status.vencimentoISO)}`;
  if (status.estado === "vencido") {
    const dias = Math.abs(status.diasRestantes);
    return `${ativado} · ${vence} · vencido há ${dias} ${dias === 1 ? "dia" : "dias"} nesta simulação.`;
  }
  if (status.estado === "vence-hoje") return `${ativado} · ${vence} · vence hoje nesta simulação.`;
  return `${ativado} · ${vence} · faltam ${status.diasRestantes} ${status.diasRestantes === 1 ? "dia" : "dias"}.`;
}
function atualizarValidadePacote(pacote) {
  const status = statusValidadePacote(pacote, ativacaoPacote(pacote));
  const mostrador = document.getElementById(`validade-status-${pacote.id}`);
  if (mostrador) {
    mostrador.textContent = textoValidadePacote(pacote, status);
    mostrador.classList.toggle("vencido", status.estado === "vencido");
  }
  const botao = document.getElementById(`validade-acao-${pacote.id}`);
  if (botao) {
    botao.textContent = status.estado === "nao-ativado"
      ? "Simular ativação hoje"
      : "Reiniciar simulação do pacote";
    botao.setAttribute("aria-label", status.estado === "nao-ativado"
      ? `Simular a ativação do pacote ${pacote.nome} hoje e ver o vencimento`
      : `Reiniciar a simulação do pacote ${pacote.nome}, apagando ativação e restaurando as sessões`);
  }
  return status;
}

function renderizarPacotes() {
  document.getElementById("gradePacotes").innerHTML = PACOTES.map((p) => {
    const restantes = sessoesRestantes(p);
    return `
    <article class="cartao-pacote${p.destaque ? " destaque" : ""}">
      ${p.destaque ? `<span class="selo-destaque">Mais escolhido</span>` : ""}
      <h3>Pacote ${p.nome}</h3>
      <p>${p.descricao}</p>
      <p class="pacote-sessoes">${p.sessoes} sessões incluídas neste pacote</p>
      <ul>${p.itens.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="contador-sessoes" aria-label="Simulação de sessões restantes do pacote ${p.nome}">
        <span class="contador-titulo">Simulação demonstrativa de uso</span>
        <div class="contador-linha">
          <button type="button" class="contador-botao" data-sessao-menos="${p.id}" aria-label="Marcar uma sessão do pacote ${p.nome} como usada">−</button>
          <strong class="contador-valor" aria-live="polite"><span id="sessoes-restantes-${p.id}">${restantes}</span> <span id="sessoes-rotulo-${p.id}">${restantes === 1 ? "sessão restante" : "sessões restantes"}</span></strong>
          <button type="button" class="contador-botao" data-sessao-mais="${p.id}" aria-label="Devolver uma sessão ao pacote ${p.nome}">+</button>
        </div>
        <span class="contador-nota">Controle local de demonstração, salvo neste navegador. Num salão real, o saldo e a validade viriam do cadastro da cliente.</span>
        <p class="pacote-validade" id="validade-status-${p.id}" aria-live="polite"></p>
        <button type="button" class="contador-ativar" id="validade-acao-${p.id}" data-validade-acao="${p.id}">Simular ativação hoje</button>
      </div>
      <div class="pacote-preco">
        <span class="de">${formatarPreco(p.precoDe)}</span>
        <strong>${formatarPreco(p.preco)}</strong>
        <span>parcelável no cartão — condições no agendamento</span>
      </div>
      <button type="button" class="botao ${p.destaque ? "botao-primario" : "botao-secundario"}" data-agendar="${p.id}">Quero este pacote</button>
    </article>`;
  }).join("");

  PACOTES.forEach((pacote) => atualizarValidadePacote(pacote));
  document.querySelectorAll("[data-validade-acao]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const pacote = PACOTES.find((p) => p.id === botao.dataset.validadeAcao);
      if (!pacote) return;
      try {
        if (ativacaoPacote(pacote)) {
          // Reiniciar: apaga a ativação simulada e restaura as sessões.
          localStorage.removeItem(`aurora-demo-pacote-ativacao-${pacote.id}`);
          salvarSessoesRestantes(pacote, pacote.sessoes);
        } else {
          localStorage.setItem(`aurora-demo-pacote-ativacao-${pacote.id}`, dataLocalISO(new Date()));
        }
      } catch { /* sem armazenamento: a simulação vale só nesta tela */ }
      atualizarValidadePacote(pacote);
    });
  });
  document.querySelectorAll("#gradePacotes [data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
  document.querySelectorAll("[data-sessao-menos], [data-sessao-mais]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = botao.dataset.sessaoMenos || botao.dataset.sessaoMais;
      const pacote = PACOTES.find((p) => p.id === id);
      if (!pacote) return;
      const atual = sessoesRestantes(pacote);
      if (botao.dataset.sessaoMenos) {
        const status = statusValidadePacote(pacote, ativacaoPacote(pacote));
        if (status.estado === "vencido") {
          const mostrador = document.getElementById(`validade-status-${pacote.id}`);
          if (mostrador) {
            mostrador.textContent = "Pacote vencido nesta simulação: a sessão não foi descontada. Reinicie a simulação para testar de novo.";
            mostrador.classList.add("vencido");
          }
          return;
        }
        // Primeiro uso simulado também ativa o pacote e inicia a validade.
        if (status.estado === "nao-ativado" && atual > 0) {
          try { localStorage.setItem(`aurora-demo-pacote-ativacao-${pacote.id}`, dataLocalISO(new Date())); } catch { /* segue sem salvar */ }
        }
      }
      salvarSessoesRestantes(pacote, atual + (botao.dataset.sessaoMais ? 1 : -1));
      atualizarValidadePacote(pacote);
    });
  });
}

/* ---------- Agendamento ---------- */
/* "Minha profissional" favorita: salva só neste navegador e validada
   contra PROFISSIONAIS ("sem preferência" não é favorita). Ao abrir o
   agendamento, ela já vem pré-selecionada e a agenda mostra a semana
   dela; trocar ou remover atualiza select, agenda e resumo. */
const CHAVE_PROFISSIONAL_FAVORITA = "aurora-demo-profissional-favorita";
function lerProfissionalFavorita() {
  try {
    const salva = localStorage.getItem(CHAVE_PROFISSIONAL_FAVORITA);
    if (PROFISSIONAIS.some((prof) => prof.id === salva && prof.id !== "sem-preferencia")) return salva;
  } catch { /* sem armazenamento: nenhuma favorita */ }
  return "";
}
function nomeCurtoProfissional(prof) {
  return prof.nome.split(" — ")[0];
}
function sincronizarFavoritaUI(mensagem) {
  const favorita = PROFISSIONAIS.find((prof) => prof.id === lerProfissionalFavorita());
  favoritaStatus.textContent = mensagem || (favorita
    ? `Minha profissional: ${nomeCurtoProfissional(favorita)} — salva neste navegador, pré-selecionada ao abrir o agendamento e com a agenda da semana dela abaixo.`
    : "Nenhuma profissional favorita salva neste navegador.");
  const selecionada = profissionalSelecionada();
  if (selecionada.id === "sem-preferencia") {
    botaoMarcarFavorita.disabled = true;
    botaoMarcarFavorita.textContent = "Escolha uma profissional para marcar como favorita";
  } else if (favorita && selecionada.id === favorita.id) {
    botaoMarcarFavorita.disabled = true;
    botaoMarcarFavorita.textContent = `${nomeCurtoProfissional(selecionada)} já é a sua profissional favorita`;
  } else {
    botaoMarcarFavorita.disabled = false;
    botaoMarcarFavorita.textContent = `Marcar ${nomeCurtoProfissional(selecionada)} como minha profissional`;
  }
  botaoRemoverFavorita.disabled = !favorita;
  botaoRemoverFavorita.textContent = favorita
    ? `Remover ${nomeCurtoProfissional(favorita)} das favoritas`
    : "Remover minha profissional";
}
function marcarProfissionalFavorita() {
  const selecionada = profissionalSelecionada();
  if (selecionada.id === "sem-preferencia") return;
  try { localStorage.setItem(CHAVE_PROFISSIONAL_FAVORITA, selecionada.id); } catch { /* vale só nesta visita */ }
  campoProfissional.value = selecionada.id;
  aoTrocarProfissional();
  sincronizarFavoritaUI(
    `${nomeCurtoProfissional(selecionada)} agora é a sua profissional favorita: fica salva neste navegador, já vem pré-selecionada ao abrir o agendamento e a agenda abaixo mostra a semana dela.`);
}
function removerProfissionalFavorita() {
  const favorita = PROFISSIONAIS.find((prof) => prof.id === lerProfissionalFavorita());
  try { localStorage.removeItem(CHAVE_PROFISSIONAL_FAVORITA); } catch { /* segue sem armazenamento */ }
  campoProfissional.value = "sem-preferencia";
  aoTrocarProfissional();
  sincronizarFavoritaUI(favorita
    ? `${nomeCurtoProfissional(favorita)} foi removida das favoritas deste navegador. O agendamento voltou para “sem preferência”.`
    : "Nenhuma profissional favorita salva neste navegador.");
}

function preencherProfissionais() {
  campoProfissional.innerHTML = PROFISSIONAIS
    .map((prof) => `<option value="${prof.id}">${prof.nome}</option>`)
    .join("");
  campoProfissional.value = lerProfissionalFavorita() || "sem-preferencia";
}

function profissionalSelecionada() {
  return PROFISSIONAIS.find((prof) => prof.id === campoProfissional.value) || PROFISSIONAIS[0];
}

/* ---------- Agenda da semana (demonstrativa) ---------- */
let semanaAgendaInicioISO = segundaFeiraDaSemana(isoDaData(new Date()));

function semanaMinimaAgendaISO() {
  return segundaFeiraDaSemana(isoDaData(new Date()));
}
function semanaMaximaAgendaISO() {
  // Última semana navegável: a que contém o limite de 60 dias do campoData.
  const limiteISO = campoData.max || somarDiasAgenda(isoDaData(new Date()), 60);
  return segundaFeiraDaSemana(limiteISO);
}
function limitarSemanaAgenda(isoSegunda) {
  const minima = semanaMinimaAgendaISO();
  const maxima = semanaMaximaAgendaISO();
  if (!isoSegunda || isoSegunda < minima) return minima;
  if (isoSegunda > maxima) return maxima;
  return isoSegunda;
}
function sincronizarSemanaComData() {
  if (analisarISO(campoData.value)) {
    semanaAgendaInicioISO = limitarSemanaAgenda(segundaFeiraDaSemana(campoData.value));
  }
}
/* Se o slot escolhido não estiver livre para a profissional atual
   (ocupado demonstrativo, já passado ou fechado), limpa a seleção de
   data/horário e avisa. Retorna true quando limpou. */
function limparSelecaoSeIndisponivel() {
  if (!campoData.value || !campoHorario.value) return false;
  const estado = estadoHorarioAgenda(
    campoProfissional.value, campoData.value, campoHorario.value);
  if (estado === "livre") return false;
  const rotulo = `${formatarDataBR(campoData.value)} às ${campoHorario.value.replace(":", "h")}`;
  campoData.value = "";
  campoHorario.value = "";
  agendaFeedback.textContent = estado === "ocupado"
    ? `O horário de ${rotulo} está ocupado (demonstrativo) para ${nomeCurtoProfissional(profissionalSelecionada())}, então a seleção foi limpa. Toque em um horário livre da agenda.`
    : `O horário de ${rotulo} não está mais disponível, então a seleção foi limpa. Toque em um horário livre da agenda.`;
  return true;
}
function aoTrocarProfissional() {
  limparSelecaoSeIndisponivel();
  atualizarHorarios();
  renderizarAgenda();
  sincronizarFavoritaUI();
  mostrarErro("");
  atualizarResumo();
}
function formatarDiaMesAgenda(iso) {
  const data = analisarISO(iso);
  return data.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
}
function renderizarAgenda() {
  semanaAgendaInicioISO = limitarSemanaAgenda(semanaAgendaInicioISO);
  const inicioISO = semanaAgendaInicioISO;
  const fimISO = somarDiasAgenda(inicioISO, 6);
  const hojeISO = isoDaData(new Date());
  const limiteISO = campoData.max || somarDiasAgenda(hojeISO, 60);
  const profissional = profissionalSelecionada();
  const agora = new Date();

  agendaPeriodo.textContent =
    `Semana de ${formatarDiaMesAgenda(inicioISO)} a ${formatarDiaMesAgenda(fimISO)}`;
  agendaProfissionalTexto.textContent = profissional.id === "sem-preferencia"
    ? "Sem preferência: um horário aparece livre quando pelo menos uma profissional está livre nele — ocupado só quando todas estão ocupadas (demonstrativo)."
    : `Mostrando a agenda demonstrativa de ${nomeCurtoProfissional(profissional)}. Troque a profissional acima para ver a agenda de outra.`;
  botaoSemanaAnterior.disabled = inicioISO <= semanaMinimaAgendaISO();
  botaoSemanaProxima.disabled = inicioISO >= semanaMaximaAgendaISO();

  const dias = [];
  for (let deslocamento = 0; deslocamento < 7; deslocamento++) {
    const iso = somarDiasAgenda(inicioISO, deslocamento);
    const data = analisarISO(iso);
    const diaSemanaLongo = data.toLocaleDateString("pt-BR", { weekday: "long" });
    const diaSemanaCurto = data.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    const dataCurta = data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
    const ehHoje = iso === hojeISO;
    const foraDoPeriodo = iso > limiteISO;
    const horarios = horariosDoDiaISO(iso);

    let corpo = "";
    if (horarios.length === 0) {
      corpo = `<p class="agenda-dia-fechado">Fechado</p>`;
    } else if (foraDoPeriodo) {
      corpo = `<p class="agenda-dia-fechado">Fora do período de agendamento</p>`;
    } else {
      corpo = horarios.map((horario) => {
        const estado = estadoHorarioAgenda(profissional.id, iso, horario, agora);
        const selecionado = campoData.value === iso && campoHorario.value === horario;
        const horaTexto = horario.replace(":", "h");
        const rotuloBase = `${diaSemanaLongo}, ${formatarDiaMesAgenda(iso)}, ${horaTexto}`;
        if (estado === "livre") {
          return `<button type="button" class="agenda-slot livre${selecionado ? " selecionado" : ""}"
            data-agenda-data="${iso}" data-agenda-horario="${horario}" aria-pressed="${selecionado}"
            aria-label="${rotuloBase}, livre${selecionado ? ", selecionado" : ""} — tocar para selecionar este horário">
            <span class="agenda-slot-hora">${horaTexto}${selecionado ? " ✓" : ""}</span>
            <span class="agenda-slot-estado">${selecionado ? "selecionado" : "livre"}</span>
          </button>`;
        }
        const estadoTexto = estado === "ocupado" ? "ocupado" : "já passou";
        const estadoRotulo = estado === "ocupado" ? "ocupado (demonstrativo)" : "já passou";
        return `<button type="button" class="agenda-slot ${estado}" disabled
          aria-label="${rotuloBase}, ${estadoRotulo}">
          <span class="agenda-slot-hora">${horaTexto}</span>
          <span class="agenda-slot-estado">${estadoTexto}</span>
        </button>`;
      }).join("");
    }

    dias.push(`
      <div class="agenda-dia${ehHoje ? " hoje" : ""}${horarios.length === 0 ? " fechado" : ""}">
        <div class="agenda-dia-cabecalho">
          <strong>${diaSemanaCurto}</strong>
          <span>${dataCurta}</span>
          ${ehHoje ? `<span class="agenda-hoje">hoje</span>` : ""}
        </div>
        <div class="agenda-dia-horarios">${corpo}</div>
      </div>`);
  }
  agendaGrade.innerHTML = dias.join("");
}
function selecionarSlotAgenda(iso, horario) {
  const estado = estadoHorarioAgenda(campoProfissional.value, iso, horario);
  if (estado !== "livre") {
    agendaFeedback.textContent = estado === "ocupado"
      ? "Esse horário está ocupado (demonstrativo). Toque em um horário livre da agenda."
      : "Esse horário não está disponível. Toque em um horário livre da agenda.";
    renderizarAgenda();
    return;
  }
  campoData.value = iso;
  atualizarHorarios();
  campoHorario.value = horario;
  sincronizarSemanaComData();
  renderizarAgenda();
  mostrarErro("");
  atualizarResumo();
  agendaFeedback.textContent =
    `Horário selecionado: ${formatarDataBR(iso)} às ${horario.replace(":", "h")}, com ${nomeCurtoProfissional(profissionalSelecionada())}. Ele já entrou no agendamento abaixo.`;
}
agendaGrade.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-agenda-data]");
  if (!botao || botao.disabled) return;
  selecionarSlotAgenda(botao.dataset.agendaData, botao.dataset.agendaHorario);
});
botaoSemanaAnterior.addEventListener("click", () => {
  semanaAgendaInicioISO = limitarSemanaAgenda(somarDiasAgenda(semanaAgendaInicioISO, -7));
  renderizarAgenda();
});
botaoSemanaProxima.addEventListener("click", () => {
  semanaAgendaInicioISO = limitarSemanaAgenda(somarDiasAgenda(semanaAgendaInicioISO, 7));
  renderizarAgenda();
});
botaoMarcarFavorita.addEventListener("click", marcarProfissionalFavorita);
botaoRemoverFavorita.addEventListener("click", removerProfissionalFavorita);

function preencherOpcoesServico() {
  const opcoesServicos = SERVICOS
    .map((s) => `<option value="${s.id}">${s.nome} — ${formatarPreco(s.preco)} (${s.duracao})</option>`)
    .join("");
  const opcoesPacotes = PACOTES
    .map((p) => `<option value="${p.id}">Pacote ${p.nome} — ${formatarPreco(p.preco)}</option>`)
    .join("");
  campoServico.innerHTML = `
    <option value="">Escolha um serviço ou pacote…</option>
    <optgroup label="Antes da química"><option value="${AVALIACAO.id}">${AVALIACAO.nome} — R$ 0 (${AVALIACAO.duracao}, sem pagamento)</option><option value="${TESTE_MECHA.id}">${TESTE_MECHA.nome} — R$ 0 (${TESTE_MECHA.duracao}, sem pagamento)</option></optgroup>
    <optgroup label="Serviços">${opcoesServicos}</optgroup>
    <optgroup label="Pacotes">${opcoesPacotes}</optgroup>`;
}

function buscarItem(id) {
  if (id === AVALIACAO.id) return { nome: AVALIACAO.nome, preco: 0, detalhe: AVALIACAO.duracao, gratuita: true, tipo: "avaliacao", retornoDias: AVALIACAO.retornoDias };
  if (id === TESTE_MECHA.id) return { nome: TESTE_MECHA.nome, preco: 0, detalhe: TESTE_MECHA.duracao, gratuita: true, tipo: "teste-mecha", retornoDias: TESTE_MECHA.retornoDias };
  const servico = SERVICOS.find((s) => s.id === id);
  if (servico) return { nome: servico.nome, preco: servico.preco, detalhe: servico.duracao, retornoDias: servico.retornoDias || 30 };
  const pacote = PACOTES.find((p) => p.id === id);
  if (pacote) return { nome: `Pacote ${pacote.nome}`, preco: pacote.preco, detalhe: "pacote", sessoes: pacote.sessoes, validadeDias: validadeDiasValidos(pacote.validadeDias), retornoDias: pacote.retornoDias || 30 };
  return null;
}

function selecionarServico(id) {
  campoServico.value = id;
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
}

document.querySelectorAll(".js-avaliacao").forEach((botao) => {
  botao.addEventListener("click", () => selecionarServico(AVALIACAO.id));
});
document.querySelectorAll(".js-teste-mecha").forEach((botao) => {
  botao.addEventListener("click", () => selecionarServico(TESTE_MECHA.id));
});

function dataLocalISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function configurarDataMinima() {
  const hoje = new Date();
  campoData.min = dataLocalISO(hoje);
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + 60);
  campoData.max = dataLocalISO(limite);
}

function atualizarHorarios() {
  const valorAnterior = campoHorario.value;
  let opcoes = [];
  let aviso = "Escolha…";
  const hojeISO = dataLocalISO(new Date());

  if (campoData.value && analisarISO(campoData.value)) {
    const data = analisarISO(campoData.value);
    const diaSemana = data.getDay();
    if (diaSemana === 0) {
      aviso = "Domingo não atendemos";
    } else if (campoData.value < hojeISO) {
      aviso = "Essa data já passou";
    } else if (campoData.max && campoData.value > campoData.max) {
      aviso = "Fora do período de agendamento";
    } else {
      // Mesma regra da agenda da semana: horários passados de hoje
      // ficam fora e os ocupados demonstrativos aparecem desabilitados.
      const agora = new Date();
      opcoes = horariosDoDiaISO(campoData.value)
        .map((h) => ({
          horario: h,
          estado: estadoHorarioAgenda(campoProfissional.value, campoData.value, h, agora)
        }))
        .filter((opcao) => opcao.estado !== "passado");
      if (opcoes.length === 0) aviso = "Sem horários restantes hoje";
    }
  }

  campoHorario.innerHTML = `<option value="">${aviso}</option>` +
    opcoes.map((opcao) => opcao.estado === "ocupado"
      ? `<option value="${opcao.horario}" disabled>${opcao.horario.replace(":", "h")} (ocupado — demonstrativo)</option>`
      : `<option value="${opcao.horario}">${opcao.horario.replace(":", "h")}</option>`).join("");
  const anteriorLivre = opcoes.some(
    (opcao) => opcao.horario === valorAnterior && opcao.estado === "livre");
  if (anteriorLivre) campoHorario.value = valorAnterior;
  campoHorario.disabled = opcoes.length === 0;
}

function formatarDataBR(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}

function atualizarResumo() {
  const item = buscarItem(campoServico.value);
  notaAvaliacao.hidden = !(item && item.tipo === "avaliacao");
  if (notaTesteMecha) notaTesteMecha.hidden = !(item && item.tipo === "teste-mecha");
  document.getElementById("campoQuandoPagar").hidden = Boolean(item && item.gratuita);
  textoEnviarAgendamento.textContent = item && item.tipo === "teste-mecha"
    ? "Confirmar teste de mecha gratuito pelo WhatsApp"
    : item && item.gratuita
      ? "Confirmar avaliação gratuita pelo WhatsApp"
      : quandoPagarSelecionado() === "no-dia"
        ? "Confirmar agendamento — pagar no dia"
        : "Continuar para o pagamento (pagar agora)";
  if (!item) {
    resumoEl.classList.remove("visivel");
    resumoEl.innerHTML = "";
    return;
  }
  let texto = item.gratuita
    ? `Você escolheu <strong>${item.nome}</strong> — <strong>gratuita (R$ 0 demonstrativo, sem pagamento)</strong>`
    : `Você escolheu <strong>${item.nome}</strong> — ${formatarPreco(item.preco)}`;
  texto += `, com <strong>${profissionalSelecionada().nome}</strong>`;
  if (item.sessoes) texto += ` (${item.sessoes} sessões incluídas, validade demonstrativa de ${item.validadeDias} dias após a ativação)`;
  if (item.tipo === "teste-mecha") texto += ` — indicado antes de cor, mechas, balayage e alinhamento, sem garantia de resultado`;
  if (campoData.value && campoHorario.value) {
    texto += `, para <strong>${formatarDataBR(campoData.value)} às ${campoHorario.value.replace(":", "h")}</strong> (horário livre na agenda demonstrativa; confirmação final pelo WhatsApp)`;
  } else if (campoData.value) {
    texto += `, no dia <strong>${formatarDataBR(campoData.value)}</strong> — agora escolha um horário livre na agenda da semana`;
  } else {
    texto += ` — agora toque em um horário livre na agenda da semana`;
  }
  if (!item.gratuita) texto += ` — <strong>${rotuloQuandoPagar(item)}</strong>`;
  resumoEl.innerHTML = texto + ".";
  resumoEl.classList.add("visivel");
}

function mostrarErro(mensagem) {
  formErro.textContent = mensagem;
  formErro.hidden = !mensagem;
}

document.getElementById("formAgendar").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const item = buscarItem(campoServico.value);

  if (!item) {
    mostrarErro("Escolha um serviço ou pacote para continuar.");
    campoServico.focus();
    return;
  }
  if (!campoData.value || !analisarISO(campoData.value)) {
    mostrarErro("Escolha a data — ou toque em um horário livre na agenda da semana.");
    campoData.focus();
    return;
  }
  const hojeISO = dataLocalISO(new Date());
  if (campoData.value < hojeISO) {
    mostrarErro("Essa data já passou. Escolha um dia a partir de hoje, por favor.");
    campoData.focus();
    return;
  }
  if (campoData.max && campoData.value > campoData.max) {
    mostrarErro("Essa data está além do período de agendamento (60 dias). Escolha um dia mais próximo, por favor.");
    campoData.focus();
    return;
  }
  const [ano, mes, dia] = campoData.value.split("-").map(Number);
  if (new Date(ano, mes - 1, dia).getDay() === 0) {
    mostrarErro("Não atendemos aos domingos. Escolha outro dia, por favor.");
    campoData.focus();
    return;
  }
  if (!campoHorario.value) {
    mostrarErro("Escolha um horário livre na agenda da semana.");
    campoHorario.focus();
    return;
  }
  const estadoSlot = estadoHorarioAgenda(
    campoProfissional.value, campoData.value, campoHorario.value);
  if (estadoSlot !== "livre") {
    mostrarErro(estadoSlot === "ocupado"
      ? `O horário das ${campoHorario.value.replace(":", "h")} está ocupado (demonstrativo) para ${nomeCurtoProfissional(profissionalSelecionada())} nesse dia. Toque em um horário livre na agenda da semana.`
      : estadoSlot === "passado"
        ? "Esse horário já passou. Toque em um horário livre na agenda da semana."
        : "Esse horário não está na grade de atendimento desse dia. Toque em um horário livre na agenda da semana.");
    atualizarHorarios();
    renderizarAgenda();
    campoHorario.focus();
    return;
  }
  mostrarErro("");

  const nome = campoNome.value.trim();
  const obs = campoObs.value.trim();
  const linhas = [
    `Olá, Aurora Cabelos! ${nome ? `Sou ${nome} e ` : ""}gostaria de agendar:`,
    "",
    `Serviço: ${item.nome} (${item.gratuita ? "gratuita — R$ 0, sem pagamento" : formatarPreco(item.preco)})`,
    `Profissional: ${profissionalSelecionada().nome}`,
    `Data: ${formatarDataBR(campoData.value)}`,
    `Horário: ${campoHorario.value.replace(":", "h")} (livre na agenda do site)`
  ];
  if (obs) linhas.push(`Observações: ${obs}`);
  if (item.tipo === "teste-mecha") {
    linhas.push("Quero fazer o teste antes de decidir por cor, mechas, balayage ou alinhamento.");
    linhas.push("Sei que o teste orienta a decisão, mas não garante resultado.");
  }
  if (item.validadeDias) linhas.push(`Validade demonstrativa do pacote: ${item.validadeDias} dias a partir da ativação.`);
  linhas.push("", "Podem confirmar esse horário? Obrigada!");

  // Guarda a escolha para montar o lembrete na tela de confirmação.
  window.agendamentoDemo = {
    itemId: campoServico.value,
    servico: item.nome,
    profissional: profissionalSelecionada().nome,
    data: formatarDataBR(campoData.value),
    dataISO: campoData.value,
    horario: campoHorario.value.replace(":", "h"),
    nome,
    gratuita: Boolean(item.gratuita),
    tipo: item.tipo || "servico",
    retornoDias: item.retornoDias || 30
  };

  const aoEnviarWhats = () => {
      const finais = [...linhas];
      if (window.formaPagamentoDemo) finais.splice(finais.length - 2, 0, `Pagamento: ${window.formaPagamentoDemo}`);
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(finais.join("\n"))}`;
      window.open(url, "_blank", "noopener");
    };
  const aoNovoPedido = () => {
    window.formaPagamentoDemo = "";
    document.getElementById("formAgendar").reset();
    preencherProfissionais(); // a favorita volta pré-selecionada
    semanaAgendaInicioISO = semanaMinimaAgendaISO();
    agendaFeedback.textContent = "";
    atualizarHorarios();
    renderizarAgenda();
    sincronizarFavoritaUI();
    atualizarResumo();
  };

  if (item.gratuita) {
    // Valor zero: nenhuma cobrança, nenhum Pix/cartão — só a confirmação.
    const ehTeste = item.tipo === "teste-mecha";
    window.formaPagamentoDemo = ehTeste
      ? "Teste de mecha gratuito (demonstrativo) — sem pagamento"
      : "Avaliação gratuita (demonstrativo) — sem pagamento";
    abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido, {
      titulo: ehTeste ? "Teste de mecha demonstrativo registrado!" : "Avaliação gratuita demonstrativa registrada!",
      aviso: ehTeste
        ? "Teste de mecha demonstrativo: <strong>nenhum pagamento é necessário</strong> e nenhum agendamento real foi enviado. O teste orienta a decisão, mas não garante resultado. Confirme o horário pelo WhatsApp fictício abaixo."
        : "Avaliação gratuita demonstrativa: <strong>nenhum pagamento é necessário</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo."
    });
    return;
  }

  window.quandoPagarDemo = quandoPagarSelecionado();
  if (window.quandoPagarDemo === "no-dia") {
    // Só agenda agora e paga no dia: confirmação direta, sem Pix/cartão.
    window.formaPagamentoDemo =
      `Pagar no dia do atendimento (${formatarPreco(item.preco)}) — nada pago agora (demonstrativo)`;
    abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido, {
      total: item.preco,
      rotulo: window.formaPagamentoDemo,
      titulo: "Agendamento demonstrativo registrado — pagar no dia!",
      aviso: "Você escolheu <strong>pagar no dia do atendimento</strong>: nenhuma etapa de pagamento foi aberta, <strong>nenhum pagamento foi processado</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo — a mensagem já leva essa escolha."
    });
    return;
  }

  // Pagar agora: etapa Pix/cartão demonstrativa antes do WhatsApp.
  abrirPagamentoDemo(item.preco, aoEnviarWhats, aoNovoPedido);
});

campoServico.addEventListener("change", () => {
  mostrarErro("");
  atualizarResumo();
});
campoProfissional.addEventListener("change", aoTrocarProfissional);
campoData.addEventListener("change", () => {
  const horarioAnterior = campoHorario.value;
  sincronizarSemanaComData();
  atualizarHorarios();
  if (horarioAnterior && !campoHorario.value && campoData.value) {
    agendaFeedback.textContent =
      "O horário que estava selecionado não está livre nesse dia (demonstrativo), então ele foi limpo. Toque em um horário livre da agenda.";
  }
  renderizarAgenda();
  mostrarErro("");
  atualizarResumo();
});
campoHorario.addEventListener("change", () => {
  sincronizarSemanaComData();
  renderizarAgenda();
  mostrarErro("");
  atualizarResumo();
});

document.querySelectorAll('input[name="quandoPagar"]').forEach((radio) =>
  radio.addEventListener("change", atualizarResumo));

/* ---------- Menu móvel ---------- */
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");
menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", String(aberto));
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
function fecharMenu(devolverFoco) {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
  if (devolverFoco) menuBotao.focus();
}
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => fecharMenu(false));
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("aberto")) fecharMenu(true);
});

/* ---------- Animação de entrada ---------- */
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

/* ---------- Início ---------- */
renderizarFiltros();
renderizarServicos();
renderizarPacotes();
preencherOpcoesServico();
preencherProfissionais();
configurarDataMinima();
semanaAgendaInicioISO = semanaMinimaAgendaISO();
atualizarHorarios();
renderizarAgenda();
sincronizarFavoritaUI();

/* ---------- Pagamento demonstrativo ----------
   Simulação visual de checkout: nenhum pagamento real é processado,
   nenhum dado de cartão sai desta página ou fica armazenado.
   Em produção, o pagamento entra por um provedor reconhecido
   (gateway de Pix/cartão), sem armazenar cartão no site. */
const pagamentoDemo = { total: 0, forma: "pix", aoEnviarWhats: null, aoNovoPedido: null, focoAnterior: null, contexto: "agendamento", aoConfirmar: null };
window.formaPagamentoDemo = "";

function pgtoMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function pgtoDesenharQr() {
  const canvas = document.getElementById("pgto-qr");
  const ctx = canvas.getContext("2d");
  const modulos = 25, tamanho = canvas.width / modulos;
  let semente = Math.round(pagamentoDemo.total * 100) + 42;
  const aleatorio = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#111111";
  for (let y = 0; y < modulos; y++) for (let x = 0; x < modulos; x++)
    if (aleatorio() > 0.52) ctx.fillRect(x * tamanho, y * tamanho, tamanho, tamanho);
  // Cantos no estilo dos marcadores de um QR de verdade (só ilustração).
  const marcador = (mx, my) => {
    ctx.fillStyle = "#111"; ctx.fillRect(mx * tamanho, my * tamanho, 7 * tamanho, 7 * tamanho);
    ctx.fillStyle = "#fff"; ctx.fillRect((mx + 1) * tamanho, (my + 1) * tamanho, 5 * tamanho, 5 * tamanho);
    ctx.fillStyle = "#111"; ctx.fillRect((mx + 2) * tamanho, (my + 2) * tamanho, 3 * tamanho, 3 * tamanho);
  };
  marcador(0, 0); marcador(modulos - 7, 0); marcador(0, modulos - 7);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(canvas.width / 2 - 34, canvas.height / 2 - 13, 68, 26);
  ctx.fillStyle = "#b3261e"; ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("DEMO", canvas.width / 2, canvas.height / 2 + 1);
}

function pgtoAtualizarParcelas() {
  const select = document.getElementById("pgto-parcelas");
  select.innerHTML = [1, 2, 3, 4, 5, 6].map((n) =>
    `<option value="${n}">${n}x de ${pgtoMoeda(pagamentoDemo.total / n)}${n === 1 ? " à vista" : " sem juros (demonstrativo)"}</option>`
  ).join("");
}

function pgtoMostrarPainel() {
  const forma = document.querySelector('input[name="pgto-forma"]:checked').value;
  pagamentoDemo.forma = forma;
  ["pix", "cartao", "local"].forEach((f) => {
    document.getElementById(`pgto-painel-${f}`).hidden = f !== forma;
  });
  document.getElementById("pgto-erro").hidden = true;
}

function abrirPagamentoDemo(total, aoEnviarWhats, aoNovoPedido, opcoes) {
  const extras = opcoes || {};
  pagamentoDemo.focoAnterior = extras.focoAnterior || document.activeElement;
  pagamentoDemo.total = total;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  pagamentoDemo.contexto = extras.contexto || "agendamento";
  pagamentoDemo.aoConfirmar = typeof extras.aoConfirmar === "function" ? extras.aoConfirmar : null;
  document.getElementById("pgto-total").textContent = pgtoMoeda(total);
  document.getElementById("pgto-etapa").hidden = false;
  document.getElementById("pgto-confirmacao").hidden = true;
  document.querySelector('input[name="pgto-forma"][value="pix"]').checked = true;
  const opcaoLocal = document.querySelector('input[name="pgto-forma"][value="local"]');
  if (opcaoLocal) opcaoLocal.closest("label").hidden = pagamentoDemo.contexto === "agendamento";
  pgtoMostrarPainel();
  pgtoDesenharQr();
  pgtoAtualizarParcelas();
  document.getElementById("pgto-titulo").textContent = extras.tituloPagamento || "Pagamento";
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  document.getElementById("pgto-titulo").focus();
}

/* Valor zero (avaliação gratuita): confirma sem Pix, cartão ou cobrança. */
function abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido, opcoes) {
  pagamentoDemo.focoAnterior = document.activeElement;
  const extras = opcoes || {};
  pagamentoDemo.total = extras.total || 0;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  pagamentoDemo.contexto = "agendamento";
  pagamentoDemo.aoConfirmar = null;
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  mostrarConfirmacaoDemo(extras.rotulo || window.formaPagamentoDemo || "Gratuito (demonstrativo) — sem pagamento",
    extras.total || 0, !extras.total, extras);
}

/* Tela de confirmação compartilhada (pago demonstrativo ou gratuito). */
function mostrarConfirmacaoDemo(rotulo, total, gratuita, opcoes) {
  const extras = opcoes || {};
  const ehProdutos = pagamentoDemo.contexto === "produtos";
  document.getElementById("pgto-numero-pedido").textContent =
    "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("pgto-forma-resumo").textContent = rotulo;
  document.getElementById("pgto-total-resumo").textContent = pgtoMoeda(total);
  document.getElementById("pgto-confirmacao-titulo").textContent = extras.titulo || (gratuita
    ? "Avaliação gratuita demonstrativa registrada!"
    : ehProdutos
      ? "Pedido demonstrativo de produtos confirmado!"
      : "Pedido demonstrativo confirmado!");
  document.getElementById("pgto-confirmacao-aviso").innerHTML = extras.aviso || (gratuita
    ? "Avaliação gratuita demonstrativa: <strong>nenhum pagamento é necessário</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo."
    : ehProdutos
      ? "Isto foi uma simulação: <strong>nenhum pagamento foi processado</strong>, nenhuma venda real foi feita e nenhum produto será enviado. Retirada ou entrega seriam combinadas na conversa."
      : "Isto foi uma simulação: <strong>nenhum pagamento foi processado</strong> e nenhum pedido real foi enviado.");
  // Lembrete/retorno só fazem sentido para agendamento, não para produtos.
  document.getElementById("lembrete").hidden = ehProdutos;
  document.getElementById("retorno").hidden = ehProdutos;
  document.getElementById("pgto-enviar-whats").textContent = ehProdutos
    ? "Enviar pedido pelo WhatsApp (fictício)"
    : "Enviar também pelo WhatsApp";
  if (!ehProdutos) {
    preencherLembreteDemo();
    preencherRetornoDemo();
    salvarUltimaVisitaDemo();
  }
  document.getElementById("pgto-etapa").hidden = true;
  document.getElementById("pgto-confirmacao").hidden = false;
  document.getElementById("pgto-confirmacao-titulo").focus();
}

function pgtoErro(mensagem, campoId) {
  const erro = document.getElementById("pgto-erro");
  erro.textContent = mensagem;
  erro.hidden = false;
  if (campoId) document.getElementById(campoId).focus();
}

function pgtoValidarCartao() {
  const numero = document.getElementById("pgto-cartao-numero").value.replace(/\D/g, "");
  if (numero.length !== 16) { pgtoErro("Confira o número do cartão de teste: são 16 dígitos (ex.: 4242 4242 4242 4242).", "pgto-cartao-numero"); return false; }
  // Conferência de formato (dígito verificador), só para a demonstração parecer real.
  let soma = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(numero[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    soma += d;
  }
  if (soma % 10 !== 0) { pgtoErro("Esse número não passa na conferência de formato. Use o cartão de teste 4242 4242 4242 4242.", "pgto-cartao-numero"); return false; }
  if (document.getElementById("pgto-cartao-nome").value.trim().length < 3) {
    pgtoErro("Informe um nome de teste para o cartão.", "pgto-cartao-nome"); return false;
  }
  const validade = document.getElementById("pgto-cartao-validade").value;
  const partes = validade.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!partes) { pgtoErro("Validade no formato MM/AA, ex.: 12/30.", "pgto-cartao-validade"); return false; }
  const agora = new Date();
  const anoValidade = 2000 + Number(partes[2]);
  if (anoValidade < agora.getFullYear() || (anoValidade === agora.getFullYear() && Number(partes[1]) < agora.getMonth() + 1)) {
    pgtoErro("Essa validade já passou. Use uma data futura de teste, ex.: 12/30.", "pgto-cartao-validade"); return false;
  }
  if (!/^\d{3,4}$/.test(document.getElementById("pgto-cartao-cvv").value.trim())) {
    pgtoErro("CVV com 3 ou 4 dígitos (ex.: 123).", "pgto-cartao-cvv"); return false;
  }
  return true;
}

document.querySelectorAll('input[name="pgto-forma"]').forEach((radio) =>
  radio.addEventListener("change", pgtoMostrarPainel));

document.getElementById("pgto-cartao-numero").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
});
document.getElementById("pgto-cartao-validade").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
});
document.getElementById("pgto-cartao-cvv").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
});

document.getElementById("pgto-copiar").addEventListener("click", async () => {
  const campo = document.getElementById("pgto-codigo-pix");
  try { await navigator.clipboard.writeText(campo.value); }
  catch { campo.select(); document.execCommand("copy"); }
  document.getElementById("pgto-copiar").textContent = "Copiado!";
  setTimeout(() => { document.getElementById("pgto-copiar").textContent = "Copiar"; }, 2000);
});

const PGTO_ROTULOS = { pix: "Pix (demonstrativo)", cartao: "Cartão de crédito (demonstrativo)", local: "Pagar no local / na entrega" };

document.getElementById("pgto-confirmar").addEventListener("click", () => {
  if (pagamentoDemo.forma === "cartao" && !pgtoValidarCartao()) return;
  document.getElementById("pgto-erro").hidden = true;
  let rotulo = PGTO_ROTULOS[pagamentoDemo.forma];
  if (pagamentoDemo.forma === "cartao") {
    const parcelas = document.getElementById("pgto-parcelas").value;
    rotulo += ` em ${parcelas}x de ${pgtoMoeda(pagamentoDemo.total / parcelas)}`;
  }
  if (pagamentoDemo.contexto === "agendamento" && window.quandoPagarDemo === "agora") {
    rotulo = `Pago agora no site — ${rotulo}`;
  }
  window.formaPagamentoDemo = rotulo;
  if (pagamentoDemo.aoConfirmar) {
    const aoConfirmar = pagamentoDemo.aoConfirmar;
    pagamentoDemo.aoConfirmar = null;
    aoConfirmar();
  }
  // Limpa os campos do cartão de teste assim que a simulação termina.
  ["pgto-cartao-numero", "pgto-cartao-nome", "pgto-cartao-validade", "pgto-cartao-cvv"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  mostrarConfirmacaoDemo(rotulo, pagamentoDemo.total, false);
});

/* Lembrete do horário: mensagem pronta para a cliente guardar ou
   encaminhar. É demonstrativo — nada é enviado automaticamente. */
function preencherLembreteDemo() {
  const dados = window.agendamentoDemo || {};
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  const texto = [
    `${saudacao} Este é o lembrete do seu horário na Aurora Cabelos:`,
    "",
    `Serviço: ${dados.servico || "a confirmar"}`,
    `Profissional: ${dados.profissional || "Sem preferência"}`,
    `Data: ${dados.data || "a confirmar"}`,
    `Horário: ${dados.horario || "a confirmar"}`,
    "",
    ...(dados.tipo === "teste-mecha"
      ? ["É o teste de uma mecha antes da química: ele orienta a decisão, mas não garante resultado.", ""]
      : []),
    "Se precisar remarcar, avise com pelo menos 4 horas de antecedência. Até lá!"
  ].join("\n");
  document.getElementById("lembrete-texto").textContent = texto;
  document.getElementById("lembrete-feedback").textContent = "";
  document.getElementById("lembrete-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

/* Retorno demonstrativo: sugestão conforme o serviço (30 a 45 dias)
   a partir da data escolhida. Nada é enviado automaticamente;
   a última visita fica só neste navegador. */
function diasRetornoValidos(dias) {
  const numero = Number(dias);
  // Teste de mecha sugere conversa em poucos dias; serviços, 30 a 45.
  return Number.isInteger(numero) && numero >= 7 && numero <= 45 ? numero : 30;
}
function dataRetornoISO(dataISO, dias) {
  const partes = String(dataISO || "").split("-").map(Number);
  if (partes.length !== 3 || partes.some((n) => !Number.isInteger(n))) return "";
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  data.setDate(data.getDate() + diasRetornoValidos(dias));
  return dataLocalISO(data);
}

function formatarDataCompleta(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function textoRetornoDemo(dados, retornoISO) {
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  if (dados.tipo === "teste-mecha") {
    return [
      `${saudacao} Que tal conversarmos sobre o próximo passo depois do teste de mecha na Aurora Cabelos?`,
      "",
      `Sugestão de retorno (${diasRetornoValidos(dados.retornoDias)} dias depois do teste): ${formatarDataCompleta(retornoISO)}`,
      `Profissional: ${dados.profissional || "Sem preferência"}`,
      "",
      "O teste orienta a decisão, mas não garante resultado: o próximo passo pode ser o serviço, um tratamento ou esperar.",
      "Mensagem demonstrativa: nada foi enviado automaticamente. Responda por aqui para escolher o melhor horário."
    ].join("\n");
  }
  return [
    `${saudacao} Que tal agendar seu retorno na Aurora Cabelos?`,
    "",
    `Sugestão de retorno (${diasRetornoValidos(dados.retornoDias)} dias depois, conforme o serviço): ${formatarDataCompleta(retornoISO)}`,
    `Último serviço: ${dados.servico || "a confirmar"}`,
    `Profissional: ${dados.profissional || "Sem preferência"}`,
    "",
    "Mensagem demonstrativa: nada foi enviado automaticamente. Responda por aqui para escolher o melhor horário."
  ].join("\n");
}

function preencherRetornoDemo() {
  const dados = window.agendamentoDemo || {};
  const retornoISO = dataRetornoISO(dados.dataISO, dados.retornoDias) || dataRetornoISO(dataLocalISO(new Date()), dados.retornoDias);
  const texto = textoRetornoDemo(dados, retornoISO);
  document.getElementById("retorno-texto").textContent = texto;
  document.getElementById("retorno-feedback").textContent = "";
  document.getElementById("retorno-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function salvarUltimaVisitaDemo() {
  const dados = window.agendamentoDemo || {};
  if (!dados.dataISO) return;
  try {
    localStorage.setItem("aurora-demo-ultima-visita", JSON.stringify({
      itemId: dados.itemId || "",
      servico: String(dados.servico || "").slice(0, 120),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      tipo: ["avaliacao", "teste-mecha", "servico"].includes(dados.tipo) ? dados.tipo : "servico",
      dataISO: dados.dataISO,
      tipo: ["avaliacao", "teste-mecha", "servico"].includes(dados.tipo) ? dados.tipo : "servico",
      retornoISO: dataRetornoISO(dados.dataISO, dados.retornoDias),
      retornoDias: diasRetornoValidos(dados.retornoDias)
    }));
    localStorage.removeItem("aurora-demo-retorno-dispensado");
  } catch { /* sem armazenamento: o retorno continua visível na confirmação */ }
}

function lerUltimaVisitaDemo() {
  try {
    const dados = JSON.parse(localStorage.getItem("aurora-demo-ultima-visita") || "null");
    if (!dados || typeof dados !== "object") return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.dataISO || "")) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.retornoISO || "")) return null;
    return {
      itemId: typeof dados.itemId === "string" ? dados.itemId : "",
      servico: String(dados.servico || "seu serviço").slice(0, 120),
      retornoDias: diasRetornoValidos(dados.retornoDias),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      dataISO: dados.dataISO,
      retornoISO: dados.retornoISO
    };
  } catch { return null; }
}

function mostrarAvisoRetorno() {
  const visita = lerUltimaVisitaDemo();
  const aviso = document.getElementById("avisoRetorno");
  if (!visita || !aviso) return;
  try {
    if (localStorage.getItem("aurora-demo-retorno-dispensado") === visita.retornoISO) return;
  } catch { /* mostra mesmo sem conseguir ler a dispensa */ }
  const hojeISO = dataLocalISO(new Date());
  const quando = visita.retornoISO <= hojeISO
    ? `a sugestão de retorno era para ${formatarDataCompleta(visita.retornoISO)}`
    : `sugerimos retornar por volta de ${formatarDataCompleta(visita.retornoISO)} (${visita.retornoDias} dias depois da última visita demonstrativa, conforme o serviço)`;
  document.getElementById("avisoRetornoTexto").textContent = visita.tipo === "teste-mecha"
    ? `Última visita demonstrativa: ${visita.servico}, com ${visita.profissional}, em ${formatarDataCompleta(visita.dataISO)}. Para conversar sobre o próximo passo (o teste não garante resultado), ${quando}.`
    : `Última visita demonstrativa: ${visita.servico}, com ${visita.profissional}, em ${formatarDataCompleta(visita.dataISO)}. Para manter a constância, ${quando}.`;
  aviso.hidden = false;
}

document.getElementById("avisoRetornoDispensar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  try {
    if (visita) localStorage.setItem("aurora-demo-retorno-dispensado", visita.retornoISO);
  } catch { /* dispensa só nesta tela */ }
  document.getElementById("avisoRetorno").hidden = true;
  document.getElementById("agendarTitulo").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("avisoRetornoAgendar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  document.getElementById("avisoRetorno").hidden = true;
  // Depois do teste, o retorno é a conversa de avaliação do próximo passo.
  if (visita && visita.tipo === "teste-mecha") campoServico.value = AVALIACAO.id;
  else if (visita && buscarItem(visita.itemId)) campoServico.value = visita.itemId;
  const prof = PROFISSIONAIS.find((p) => p.nome === (visita && visita.profissional));
  if (prof) campoProfissional.value = prof.id;
  if (visita) {
    const hojeISO = dataLocalISO(new Date());
    const [ano, mes, dia] = visita.retornoISO.split("-").map(Number);
    const domingo = new Date(ano, mes - 1, dia).getDay() === 0;
    if (visita.retornoISO >= hojeISO && visita.retornoISO <= campoData.max && !domingo) {
      campoData.value = visita.retornoISO;
    }
  }
  sincronizarSemanaComData();
  atualizarHorarios();
  renderizarAgenda();
  sincronizarFavoritaUI();
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
});

document.getElementById("retorno-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("retorno-texto").textContent;
  const feedback = document.getElementById("retorno-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do retorno copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

mostrarAvisoRetorno();

document.getElementById("lembrete-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("lembrete-texto").textContent;
  const feedback = document.getElementById("lembrete-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do lembrete copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

document.getElementById("pgto-enviar-whats").addEventListener("click", () => {
  if (pagamentoDemo.aoEnviarWhats) pagamentoDemo.aoEnviarWhats();
});
document.getElementById("pgto-novo").addEventListener("click", () => {
  document.getElementById("pgto-modal").close();
  if (pagamentoDemo.aoNovoPedido) pagamentoDemo.aoNovoPedido();
});
["pgto-fechar", "pgto-fechar-2"].forEach((id) =>
  document.getElementById(id).addEventListener("click", () =>
    document.getElementById("pgto-modal").close()));
/* Esc fecha o dialog nativamente; ao fechar, o foco volta para quem abriu. */
document.getElementById("pgto-modal").addEventListener("close", () => {
  const anterior = pagamentoDemo.focoAnterior;
  if (anterior && document.contains(anterior)) anterior.focus();
});

/* ---------- Tema claro/escuro ----------
   Sem escolha manual, segue o aparelho (prefers-color-scheme no CSS).
   O botão grava a preferência só neste navegador. */
(() => {
  const botao = document.getElementById("botaoTema");
  const texto = document.getElementById("textoTema");
  const icone = document.getElementById("iconeTema");
  const midia = window.matchMedia("(prefers-color-scheme: dark)");
  function temaAtual() {
    const manual = document.documentElement.dataset.tema;
    if (manual === "claro" || manual === "escuro") return manual;
    return midia.matches ? "escuro" : "claro";
  }
  function refletirTema() {
    const escuro = temaAtual() === "escuro";
    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    texto.textContent = escuro ? "Tema claro" : "Tema escuro";
    icone.textContent = escuro ? "☀" : "☾";
  }
  botao.addEventListener("click", () => {
    const novo = temaAtual() === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem("aurora-demo-tema", novo); } catch { /* vale só nesta visita */ }
    refletirTema();
  });
  if (midia.addEventListener) midia.addEventListener("change", refletirTema);
  refletirTema();
})();

/* ---------- Movimento cinematográfico ----------
   Entrada em camadas, revelação por rolagem, parallax leve,
   contadores do próprio catálogo e microinterações.
   CSS + JS puro, só transform/opacity, respeitando
   quem prefere menos movimento. */
(() => {
  const CONFIG = {
    titulo: "#heroTitulo",
    heroItens: ".hero-selo, .hero-texto, .hero-acoes, .hero-dados",
    fundoHero: ".hero-imagem",
    conteudoHero: ".hero-conteudo",
    proxima: "#servicos",
    cartoes: ".cartao-servico, .cartao-pacote, .cartao-horario",
    grades: ["#gradeServicos", "#gradePacotes"],
    revelarExtra: "",
    grupos: [".grade-pacotes", ".grade-horarios", ".faq"],
    parallaxImagens: ".sobre-painel",
    magneticos: ".botao-primario, .botao-secundario, .servico-agendar, .menu-cta",
    numeros: {
      "num-servicos": SERVICOS.length,
      "num-categorias": new Set(SERVICOS.map((s) => s.categoria)).size,
      "num-pacotes": PACOTES.length
    },
    escalaHero: 1.18, fatorParallax: 0.14, tetoParallax: 60
  };
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  document.body.classList.add("js-anim");

  const hero = document.querySelector(".hero");
  const titulo = document.querySelector(CONFIG.titulo);
  const fundoHero = CONFIG.fundoHero ? document.querySelector(CONFIG.fundoHero) : null;
  const conteudoHero = CONFIG.conteudoHero ? document.querySelector(CONFIG.conteudoHero) : null;
  const topo = document.querySelector(".topo");

  /* Barra de progresso de leitura */
  const barra = document.createElement("div");
  barra.className = "progresso-leitura";
  barra.setAttribute("aria-hidden", "true");
  document.body.appendChild(barra);

  /* Título revelado palavra por palavra, preservando destaques */
  function dividirTitulo(elemento) {
    let indice = 0;
    const andar = (no) => {
      [...no.childNodes].forEach((filho) => {
        if (filho.nodeType === 3) {
          const fragmento = document.createDocumentFragment();
          filho.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) {
              fragmento.appendChild(document.createTextNode(" "));
            } else {
              const mascara = document.createElement("span");
              mascara.className = "palavra";
              const dentro = document.createElement("span");
              dentro.className = "palavra-dentro";
              dentro.textContent = parte;
              dentro.style.setProperty("--i", indice++);
              mascara.appendChild(dentro);
              fragmento.appendChild(mascara);
            }
          });
          no.replaceChild(fragmento, filho);
        } else if (filho.nodeType === 1 && filho.tagName !== "BR") {
          andar(filho);
        }
      });
    };
    andar(elemento);
  }

  if (titulo) {
    if (reduzido) {
      titulo.classList.add("titulo-cine", "pronto");
    } else {
      dividirTitulo(titulo);
      titulo.classList.add("titulo-cine");
      requestAnimationFrame(() => requestAnimationFrame(() => titulo.classList.add("pronto")));
    }
  }

  /* Camadas do hero em sequência + indicador de rolagem */
  if (hero) {
    hero.classList.add("entrada-hero");
    if (conteudoHero) conteudoHero.classList.remove("revelar");
    document.querySelectorAll(CONFIG.heroItens).forEach((el, i) => {
      el.classList.add("hero-item");
      el.style.setProperty("--atraso", (320 + i * 140) + "ms");
    });
    if (CONFIG.proxima && !reduzido) {
      const indicador = document.createElement("a");
      indicador.className = "indicador-rolagem";
      indicador.href = CONFIG.proxima;
      indicador.setAttribute("aria-label", "Rolar para ver mais");
      indicador.innerHTML = "<span></span>";
      hero.appendChild(indicador);
    }
  }

  /* Mais alvos de revelação e escalonamento dentro dos grupos */
  if (CONFIG.revelarExtra) {
    document.querySelectorAll(CONFIG.revelarExtra).forEach((el) => el.classList.add("revelar"));
  }
  CONFIG.grupos.forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((grupo) => {
      [...grupo.children].forEach((filho, i) => {
        filho.style.setProperty("--atraso", Math.min(i, 8) * 90 + "ms");
      });
    });
  });
  const observadorRevelar = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorRevelar.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" })
    : null;
  document.querySelectorAll(".revelar:not(.visivel)").forEach((el) => {
    if (observadorRevelar) observadorRevelar.observe(el);
    else el.classList.add("visivel");
  });

  /* Cartões: entrada escalonada, inclusive após busca/filtro */
  const observadorCartoes = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target;
          el.classList.add("visivel");
          observadorCartoes.unobserve(el);
          const atraso = parseInt(el.style.getPropertyValue("--atraso"), 10) || 0;
          setTimeout(() => el.classList.add("assentado"), 900 + atraso);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
    : null;

  function prepararCartao(el, i) {
    if (el.classList.contains("anim-cartao")) return;
    el.classList.remove("revelar");
    el.classList.add("anim-cartao");
    el.style.setProperty("--atraso", Math.min(i, 8) * 55 + "ms");
    el.querySelectorAll("button").forEach((b) => b.classList.add("brilho"));
    if (observadorCartoes) observadorCartoes.observe(el);
    else el.classList.add("visivel", "assentado");
  }
  document.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
  CONFIG.grades.forEach((seletor) => {
    const grade = document.querySelector(seletor);
    if (!grade || !("MutationObserver" in window)) return;
    new MutationObserver(() => {
      grade.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
    }).observe(grade, { childList: true });
  });

  /* Contadores com números reais do catálogo */
  function animarContador(el, alvo) {
    if (reduzido) { el.textContent = alvo; return; }
    const inicio = performance.now();
    const duracao = 1300;
    const passo = (agora) => {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(alvo * suave);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  Object.entries(CONFIG.numeros).forEach(([id, alvo]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (reduzido || !("IntersectionObserver" in window)) { el.textContent = alvo; return; }
    const observador = new IntersectionObserver((entradas) => {
      if (entradas[0].isIntersecting) {
        animarContador(el, alvo);
        observador.disconnect();
      }
    }, { threshold: 0.4 });
    observador.observe(el);
  });

  /* Botões com brilho e leve magnetismo no mouse */
  document.querySelectorAll(CONFIG.magneticos).forEach((b) => b.classList.add("brilho"));
  if (ponteiroFino && !reduzido) {
    let atual = null;
    let quadroPendente = false;
    let ultimoEvento = null;
    const mover = () => {
      quadroPendente = false;
      const evento = ultimoEvento;
      if (!evento) return;
      const botao = evento.target.closest(CONFIG.magneticos);
      if (botao !== atual) {
        if (atual) atual.style.transform = "";
        atual = botao;
      }
      if (!botao || botao.disabled) return;
      const caixa = botao.getBoundingClientRect();
      const dx = ((evento.clientX - caixa.left) / caixa.width - 0.5) * 9;
      const dy = ((evento.clientY - caixa.top) / caixa.height - 0.5) * 7;
      botao.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
    };
    document.addEventListener("pointermove", (evento) => {
      ultimoEvento = evento;
      if (!quadroPendente) { quadroPendente = true; requestAnimationFrame(mover); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      if (atual) { atual.style.transform = ""; atual = null; }
    });
  }

  /* Rolagem: progresso, topo, parallax do hero e das imagens */
  const imagensParallax = CONFIG.parallaxImagens
    ? [...document.querySelectorAll(CONFIG.parallaxImagens)]
    : [];
  let heroVisivel = true;
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => { heroVisivel = entradas[0].isIntersecting; })
      .observe(hero);
  }

  function aplicarParallax(agora) {
    const y = window.scrollY;
    if (fundoHero && heroVisivel && y < window.innerHeight * 1.3) {
      const deslocamento = Math.min(y * CONFIG.fatorParallax, CONFIG.tetoParallax);
      const zoom = CONFIG.escalaHero + Math.sin(agora / 9000) * 0.02;
      fundoHero.style.transform =
        `translate3d(0, ${deslocamento.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
    if (conteudoHero && heroVisivel && y < window.innerHeight) {
      conteudoHero.style.transform = `translate3d(0, ${(-y * 0.055).toFixed(1)}px, 0)`;
      conteudoHero.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3);
    }
    imagensParallax.forEach((img) => {
      const caixa = img.getBoundingClientRect();
      if (caixa.bottom < 0 || caixa.top > window.innerHeight) return;
      const centro = (caixa.top + caixa.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translate3d(0, ${(centro * -22).toFixed(1)}px, 0) scale(1.09)`;
    });
  }

  let rolagemPendente = false;
  function aoRolar() {
    if (rolagemPendente) return;
    rolagemPendente = true;
    requestAnimationFrame((agora) => {
      rolagemPendente = false;
      const y = window.scrollY;
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = `scaleX(${maximo > 0 ? Math.min(y / maximo, 1) : 0})`;
      document.documentElement.classList.toggle("rolou-pagina", y > 90);
      if (topo) topo.classList.toggle("rolou", y > 24);
      if (!reduzido) aplicarParallax(agora);
    });
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar, { passive: true });
  aoRolar();

  /* Zoom lento contínuo do fundo do hero, só enquanto ele aparece */
  if (!reduzido && fundoHero) {
    const ciclo = (agora) => {
      if (heroVisivel && !document.hidden) aplicarParallax(agora);
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
  }
})();

/* ---------- Comparador antes/depois demonstrativo ----------
   Texturas ilustrativas em CSS, sem foto de cliente e sem representar
   resultado real. O controle é um slider nativo: funciona com setas
   do teclado e anuncia a posição para leitores de tela. */
(() => {
  const controle = document.getElementById("comparadorControle");
  const palco = document.querySelector(".comparador-palco");
  if (!controle || !palco) return;
  const atualizar = () => {
    palco.style.setProperty("--corte", `${controle.value}%`);
    controle.setAttribute("aria-valuetext",
      `${controle.value}% da imagem ilustrativa de antes visível`);
  };
  controle.addEventListener("input", atualizar);
  atualizar();
})();

/* ---------- Quiz rápido: qual cuidado o cabelo pede ----------
   Cruza objetivo, tempo e frequência com itens reais do catálogo
   demonstrativo. Não é diagnóstico médico nem substitui a avaliação. */
function sugestaoQuiz(objetivo, tempo, frequencia) {
  if (frequencia === "pacote") {
    if (objetivo === "cor") return "pacote-cor";
    if (objetivo === "tratar") return "pacote-cronograma";
    return "pacote-brilho";
  }
  if (objetivo === "renovar") {
    if (tempo === "curto") return "escova-modelada";
    if (tempo === "medio") return "corte-feminino";
    return "corte-escova";
  }
  if (objetivo === "cor") {
    // Cor pede análise do fio: com pouco tempo, comece pela avaliação.
    if (tempo === "curto") return AVALIACAO.id;
    if (tempo === "medio") return "coloracao-raiz";
    return frequencia === "mensal" ? "mechas-luzes" : "balayage";
  }
  if (objetivo === "tratar") {
    if (tempo === "curto") return AVALIACAO.id;
    if (tempo === "medio") return "hidratacao-capilar";
    return "reconstrucao-capilar";
  }
  // evento
  if (tempo === "curto") return "maquiagem-leve";
  if (tempo === "longo") return "penteado-maquiagem";
  return "penteado-festa";
}

(() => {
  const form = document.getElementById("formQuiz");
  const resultado = document.getElementById("quizResultado");
  const erro = document.getElementById("quizErro");
  if (!form || !resultado) return;
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const ler = (nome) => {
      const marcado = form.querySelector(`input[name="${nome}"]:checked`);
      return marcado ? marcado.value : "";
    };
    const objetivo = ler("quiz-objetivo");
    const tempo = ler("quiz-tempo");
    const frequencia = ler("quiz-frequencia");
    if (!objetivo || !tempo || !frequencia) {
      erro.textContent = "Responda às três perguntas para ver a sugestão.";
      erro.hidden = false;
      resultado.hidden = true;
      const faltante = !objetivo ? "quiz-objetivo" : !tempo ? "quiz-tempo" : "quiz-frequencia";
      form.querySelector(`input[name="${faltante}"]`).focus();
      return;
    }
    erro.hidden = true;
    const id = sugestaoQuiz(objetivo, tempo, frequencia);
    const item = buscarItem(id);
    if (!item) return;
    const duracao = item.sessoes
      ? `${item.sessoes} sessões incluídas`
      : `${item.detalhe} de atendimento`;
    const motivo = item.gratuita
      ? "Com pouco tempo disponível, o melhor começo é a avaliação gratuita: analisamos o fio, conversamos sobre seu histórico e indicamos o caminho certo, sem compromisso."
      : frequencia === "pacote"
        ? "Você quer constância, então um pacote combina com seu objetivo e já deixa as sessões organizadas."
        : "Pelo seu objetivo e pelo tempo que você tem, este é o serviço do catálogo que melhor se encaixa para começar.";
    resultado.innerHTML = `
      <p>Sugestão para você começar:</p>
      <h3>${item.nome}</h3>
      <p class="quiz-preco">${item.gratuita ? "Gratuita (R$ 0 demonstrativo)" : formatarPreco(item.preco)} · ${duracao}</p>
      <p>${motivo}</p>
      <p>A indicação final é confirmada na avaliação presencial do fio, com teste de mecha quando aplicável. Resultados variam conforme cada cabelo.</p>
      <button type="button" class="botao botao-primario" id="quizAgendar">Pré-selecionar no agendamento</button>`;
    resultado.hidden = false;
    document.getElementById("quizAgendar").addEventListener("click", () => selecionarServico(id));
  });
})();

/* ---------- Atendimento inicial: orçamento por perguntas rápidas ----------
   Soma os preços do catálogo demonstrativo e monta a mensagem pronta
   para o WhatsApp fictício. Nada é enviado sem a cliente tocar no botão. */
(() => {
  const lista = document.getElementById("orcLista");
  const resumo = document.getElementById("orcResumo");
  const whats = document.getElementById("orcWhats");
  const copiar = document.getElementById("orcCopiar");
  const feedback = document.getElementById("orcFeedback");
  const objetivo = document.getElementById("orcObjetivo");
  const prazo = document.getElementById("orcPrazo");
  const nome = document.getElementById("orcNome");
  if (!lista || !resumo || !whats) return;

  const itens = [
    ...SERVICOS.map((s) => ({ id: s.id, nome: s.nome, preco: s.preco, detalhe: s.duracao })),
    ...PACOTES.map((p) => ({ id: p.id, nome: `Pacote ${p.nome}`, preco: p.preco, detalhe: `${p.sessoes} sessões · validade demonstrativa de ${validadeDiasValidos(p.validadeDias)} dias` }))
  ];
  lista.innerHTML = itens.map((item) => `
    <label class="orc-item">
      <span class="orc-item-nome">
        <input type="checkbox" value="${item.id}" data-orc-item>
        <span>${item.nome} <small>(${item.detalhe})</small></span>
      </span>
      <strong>${formatarPreco(item.preco)}</strong>
    </label>`).join("");

  let mensagemAtual = "";
  function atualizarOrcamento() {
    const escolhidos = [...lista.querySelectorAll("[data-orc-item]:checked")]
      .map((caixa) => itens.find((item) => item.id === caixa.value))
      .filter(Boolean);
    feedback.textContent = "";
    if (escolhidos.length === 0) {
      mensagemAtual = "";
      resumo.innerHTML = "<p>Escolha pelo menos um serviço para ver o resumo e o total demonstrativo.</p>";
      whats.href = "#";
      whats.setAttribute("aria-disabled", "true");
      whats.tabIndex = -1;
      copiar.disabled = true;
      return;
    }
    const total = escolhidos.reduce((soma, item) => soma + item.preco, 0);
    resumo.innerHTML = `
      <ul>${escolhidos.map((item) =>
        `<li><span>${item.nome} <small>(${item.detalhe})</small></span><strong>${formatarPreco(item.preco)}</strong></li>`).join("")}
      </ul>
      <p class="orc-total">Total demonstrativo: <strong>${formatarPreco(total)}</strong></p>
      <p>Valor final confirmado na avaliação, sem compromisso.</p>`;
    const linhas = [
      `Olá, Aurora Cabelos! ${nome.value.trim() ? `Sou ${nome.value.trim()} e ` : ""}montei um orçamento pelo site:`,
      ""
    ];
    if (objetivo.value) linhas.push(`Procuro: ${objetivo.value}`);
    linhas.push("Serviços escolhidos:");
    escolhidos.forEach((item) => linhas.push(`• ${item.nome} (${item.detalhe}) — ${formatarPreco(item.preco)}`));
    linhas.push(`Total demonstrativo: ${formatarPreco(total)}`);
    if (prazo.value) linhas.push(`Pretendo começar: ${prazo.value}`);
    linhas.push("", "Podem me orientar sobre os próximos passos? Obrigada!");
    mensagemAtual = linhas.join("\n");
    whats.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemAtual)}`;
    whats.setAttribute("aria-disabled", "false");
    whats.removeAttribute("tabindex");
    copiar.disabled = false;
  }
  lista.addEventListener("change", atualizarOrcamento);
  [objetivo, prazo].forEach((campo) => campo.addEventListener("change", atualizarOrcamento));
  nome.addEventListener("input", atualizarOrcamento);
  copiar.addEventListener("click", async () => {
    if (!mensagemAtual) return;
    try {
      await navigator.clipboard.writeText(mensagemAtual);
      feedback.textContent = "Resumo do orçamento copiado.";
    } catch {
      feedback.textContent = "Não foi possível copiar automaticamente — o botão do WhatsApp já leva a mensagem pronta.";
    }
  });
  atualizarOrcamento();
})();

/* ---------- Internet fraca / offline + cache ----------
   Aviso honesto de conexão e registro protegido do service worker:
   só em http(s) — em file:// nada é registrado e a página segue normal. */
(() => {
  const aviso = document.getElementById("avisoConexao");
  function atualizarAvisoConexao() {
    if (!aviso) return;
    const conexao = navigator.connection || {};
    if (!navigator.onLine) {
      aviso.textContent = "Você está sem conexão. Se esta página já foi aberta neste aparelho, a versão salva continua visível; o agendamento pelo WhatsApp precisa de internet.";
      aviso.hidden = false;
    } else if (conexao.saveData || ["slow-2g", "2g"].includes(conexao.effectiveType)) {
      aviso.textContent = "Sua conexão parece fraca. Guardamos o essencial da página neste aparelho para ela abrir mais rápido das próximas vezes.";
      aviso.hidden = false;
    } else {
      aviso.hidden = true;
    }
  }
  window.addEventListener("online", atualizarAvisoConexao);
  window.addEventListener("offline", atualizarAvisoConexao);
  if (navigator.connection && navigator.connection.addEventListener) {
    navigator.connection.addEventListener("change", atualizarAvisoConexao);
  }
  atualizarAvisoConexao();

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* sem cache desta vez: a página continua funcionando normalmente */
      });
    });
  }
})();

/* ---------- Produtos de manutenção + sacola demonstrativa ----------
   Catálogo fictício, sem venda real e sem promessa de resultado.
   A sacola fica salva só neste navegador, validada contra o catálogo,
   e o fechamento reutiliza a etapa de pagamento demonstrativa. */
const PRODUTOS = [
  { id: "mascara-hidratacao", nome: "Máscara de hidratação demonstrativa", categoria: "Tratamento em casa", preco: 69, volume: "250 g (fictício)",
    descricao: "Para a rotina de hidratação em casa, na frequência orientada para o seu fio. Resultado varia conforme cada cabelo." },
  { id: "oleo-finalizador", nome: "Óleo finalizador demonstrativo", categoria: "Finalização", preco: 49, volume: "60 ml (fictício)",
    descricao: "Poucas gotas no comprimento e nas pontas para finalizar, sem pesar quando usado na medida orientada." },
  { id: "leave-in-termico", nome: "Leave-in com proteção térmica demonstrativo", categoria: "Finalização", preco: 59, volume: "200 ml (fictício)",
    descricao: "Para aplicar antes de secador ou chapinha, conforme a orientação de uso. Não substitui o cuidado com a temperatura." },
  { id: "shampoo-sem-sulfato", nome: "Shampoo sem sulfato demonstrativo", categoria: "Lavagem", preco: 54, volume: "300 ml (fictício)",
    descricao: "Opção de lavagem suave para a rotina de quem fez cor, na frequência combinada na avaliação." },
  { id: "condicionador-cor", nome: "Condicionador para cabelos com cor demonstrativo", categoria: "Lavagem", preco: 54, volume: "300 ml (fictício)",
    descricao: "Para usar após a lavagem no comprimento e nas pontas, ajudando no desembaraço do dia a dia." },
  { id: "spray-brilho", nome: "Spray finalizador de brilho demonstrativo", categoria: "Finalização", preco: 44, volume: "120 ml (fictício)",
    descricao: "Acabamento leve para finalizar escova ou ondas. Brilho e duração variam conforme o fio e o clima." },
  { id: "escova-desembaracante", nome: "Escova desembaraçante demonstrativa", categoria: "Acessório", preco: 39, volume: "1 unidade (fictícia)",
    descricao: "Para desembaraçar com calma, começando pelas pontas, principalmente em fios sensibilizados." },
  { id: "touca-cetim", nome: "Touca de cetim demonstrativa", categoria: "Acessório", preco: 29, volume: "1 unidade (fictícia)",
    descricao: "Para reduzir o atrito do cabelo com o travesseiro durante a noite, como parte da rotina de cuidado." }
];

function sacolaValidada(bruto) {
  const limpa = {};
  if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) return limpa;
  PRODUTOS.forEach((produto) => {
    const qtd = Number(bruto[produto.id]);
    if (Number.isInteger(qtd) && qtd >= 1) limpa[produto.id] = Math.min(qtd, 10);
  });
  return limpa;
}
function sacolaSalva() {
  try { return sacolaValidada(JSON.parse(localStorage.getItem("aurora-demo-sacola") || "{}")); }
  catch { return {}; }
}
function itensSacola(sacola) {
  return PRODUTOS
    .filter((produto) => sacola[produto.id] >= 1)
    .map((produto) => ({ produto, quantidade: sacola[produto.id], subtotal: produto.preco * sacola[produto.id] }));
}
function totalSacola(sacola) {
  return itensSacola(sacola).reduce((soma, item) => soma + item.subtotal, 0);
}
function quantidadeSacola(sacola) {
  return itensSacola(sacola).reduce((soma, item) => soma + item.quantidade, 0);
}

(() => {
  const grade = document.getElementById("gradeProdutos");
  const drawer = document.getElementById("sacolaDrawer");
  const botaoAbrir = document.getElementById("botaoAbrirSacola");
  if (!grade || !drawer || !botaoAbrir) return;
  const itensEl = document.getElementById("sacolaItens");
  const vaziaEl = document.getElementById("sacolaVazia");
  const subtotalEl = document.getElementById("sacolaSubtotal");
  const totalEl = document.getElementById("sacolaTotal");
  const finalizarEl = document.getElementById("sacolaFinalizar");
  const feedbackEl = document.getElementById("produtosFeedback");
  const sacolaFeedbackEl = document.getElementById("sacolaFeedback");
  const resumoEl = document.getElementById("produtosResumo");
  const contagemEl = document.getElementById("sacolaContagem");
  let sacola = sacolaSalva();
  let focoAnteriorSacola = null;

  function salvarSacola() {
    try { localStorage.setItem("aurora-demo-sacola", JSON.stringify(sacola)); } catch { /* vale só nesta visita */ }
  }

  function renderizarProdutos() {
    grade.innerHTML = PRODUTOS.map((produto) => `
      <article class="cartao-produto">
        <span class="produto-categoria">${produto.categoria}</span>
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>
        <div class="produto-rodape">
          <div class="produto-preco">
            <strong>${formatarPreco(produto.preco)}</strong>
            <span>${produto.volume} · preço fictício</span>
          </div>
          <button type="button" class="servico-agendar" data-adicionar-produto="${produto.id}"
            aria-label="Adicionar ${produto.nome} à sacola demonstrativa">Adicionar à sacola</button>
        </div>
      </article>`).join("");
    grade.querySelectorAll("[data-adicionar-produto]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const produto = PRODUTOS.find((item) => item.id === botao.dataset.adicionarProduto);
        if (!produto) return;
        if ((sacola[produto.id] || 0) >= 10) {
          feedbackEl.textContent = `Limite demonstrativo de 10 unidades de ${produto.nome} na sacola.`;
          return;
        }
        sacola[produto.id] = (sacola[produto.id] || 0) + 1;
        salvarSacola();
        renderizarSacola();
        feedbackEl.textContent = `${produto.nome} adicionado à sacola demonstrativa. Total atual: ${formatarPreco(totalSacola(sacola))}.`;
      });
    });
  }

  function renderizarSacola() {
    const itens = itensSacola(sacola);
    const total = totalSacola(sacola);
    const quantidade = quantidadeSacola(sacola);
    contagemEl.textContent = String(quantidade);
    botaoAbrir.setAttribute("aria-label",
      quantidade === 0 ? "Ver sacola demonstrativa, vazia" : `Ver sacola demonstrativa com ${quantidade} ${quantidade === 1 ? "item" : "itens"}, total ${formatarPreco(total)}`);
    resumoEl.textContent = quantidade === 0
      ? "Sacola vazia nesta demonstração."
      : `${quantidade} ${quantidade === 1 ? "item" : "itens"} na sacola demonstrativa · total ${formatarPreco(total)} (salvo só neste navegador).`;
    vaziaEl.hidden = itens.length > 0;
    subtotalEl.textContent = formatarPreco(total);
    totalEl.textContent = formatarPreco(total);
    finalizarEl.disabled = itens.length === 0;
    itensEl.innerHTML = itens.map(({ produto, quantidade: qtd, subtotal }) => `
      <article class="sacola-item">
        <div class="sacola-item-info">
          <strong>${produto.nome}</strong>
          <span>${formatarPreco(produto.preco)} cada · ${produto.volume}</span>
        </div>
        <div class="sacola-item-controles">
          <button type="button" class="contador-botao" data-sacola-menos="${produto.id}"
            aria-label="Diminuir a quantidade de ${produto.nome}">−</button>
          <strong class="sacola-qtd" aria-label="Quantidade de ${produto.nome}: ${qtd}">${qtd}</strong>
          <button type="button" class="contador-botao" data-sacola-mais="${produto.id}"
            aria-label="Aumentar a quantidade de ${produto.nome}">+</button>
          <strong class="sacola-item-subtotal">${formatarPreco(subtotal)}</strong>
          <button type="button" class="sacola-remover" data-sacola-remover="${produto.id}"
            aria-label="Remover ${produto.nome} da sacola">Remover</button>
        </div>
      </article>`).join("");
    itensEl.querySelectorAll("[data-sacola-menos], [data-sacola-mais], [data-sacola-remover]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const id = botao.dataset.sacolaMenos || botao.dataset.sacolaMais || botao.dataset.sacolaRemover;
        const produto = PRODUTOS.find((item) => item.id === id);
        if (!produto) return;
        if (botao.dataset.sacolaRemover) {
          delete sacola[id];
          sacolaFeedbackEl.textContent = `${produto.nome} removido da sacola demonstrativa.`;
        } else if (botao.dataset.sacolaMais) {
          if ((sacola[id] || 0) >= 10) {
            sacolaFeedbackEl.textContent = `Limite demonstrativo de 10 unidades de ${produto.nome}.`;
            return;
          }
          sacola[id] = (sacola[id] || 0) + 1;
          sacolaFeedbackEl.textContent = `${produto.nome}: ${sacola[id]} na sacola. Total ${formatarPreco(totalSacola(sacola))}.`;
        } else {
          sacola[id] = (sacola[id] || 0) - 1;
          if (sacola[id] <= 0) delete sacola[id];
          sacolaFeedbackEl.textContent = sacola[id]
            ? `${produto.nome}: ${sacola[id]} na sacola. Total ${formatarPreco(totalSacola(sacola))}.`
            : `${produto.nome} removido da sacola demonstrativa.`;
        }
        salvarSacola();
        const seletorFoco = botao.dataset.sacolaMais
          ? `[data-sacola-mais="${id}"]`
          : botao.dataset.sacolaMenos && sacola[id]
            ? `[data-sacola-menos="${id}"]`
            : "#sacolaFechar";
        renderizarSacola();
        const alvo = drawer.querySelector(seletorFoco);
        if (alvo && drawer.open) alvo.focus();
      });
    });
  }

  function abrirSacola() {
    focoAnteriorSacola = document.activeElement;
    sacolaFeedbackEl.textContent = "";
    renderizarSacola();
    if (!drawer.open) drawer.showModal();
    document.getElementById("sacolaTitulo").focus();
  }
  function fecharSacola() {
    if (drawer.open) drawer.close();
  }
  botaoAbrir.addEventListener("click", abrirSacola);
  document.getElementById("sacolaFechar").addEventListener("click", fecharSacola);
  document.getElementById("sacolaContinuar").addEventListener("click", fecharSacola);
  drawer.addEventListener("close", () => {
    if (focoAnteriorSacola && document.contains(focoAnteriorSacola)) focoAnteriorSacola.focus();
  });

  finalizarEl.addEventListener("click", () => {
    const itens = itensSacola(sacola);
    if (itens.length === 0) return;
    const total = totalSacola(sacola);
    const linhas = [
      "Olá, Aurora Cabelos! Montei uma sacola de produtos de manutenção pelo site (demonstração):",
      ""
    ];
    itens.forEach(({ produto, quantidade: qtd, subtotal }) => {
      linhas.push(`• ${qtd}x ${produto.nome} — ${formatarPreco(produto.preco)} cada = ${formatarPreco(subtotal)}`);
    });
    linhas.push(`Subtotal demonstrativo: ${formatarPreco(total)}`);
    linhas.push("Retirada ou entrega: a combinar (não incluído nesta simulação).");
    const mensagem = linhas.join("\n");
    fecharSacola();
    abrirPagamentoDemo(total,
      () => {
        const finais = [mensagem];
        if (window.formaPagamentoDemo) finais.push(`Pagamento: ${window.formaPagamentoDemo}`);
        finais.push("", "Podem confirmar a disponibilidade? Obrigada!");
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(finais.join("\n"))}`, "_blank", "noopener");
      },
      () => {
        document.getElementById("produtos").scrollIntoView({ behavior: "smooth" });
        botaoAbrir.focus({ preventScroll: true });
      },
      {
        contexto: "produtos",
        tituloPagamento: "Pagamento dos produtos (demonstração)",
        focoAnterior: botaoAbrir,
        aoConfirmar: () => {
          sacola = {};
          salvarSacola();
          renderizarSacola();
          feedbackEl.textContent = "Compra demonstrativa simulada: a sacola foi esvaziada e nenhuma venda real foi feita.";
        }
      });
  });

  renderizarProdutos();
  renderizarSacola();
})();

/* ---------- Histórico de cor/fórmula (só neste navegador) ----------
   Registro demonstrativo digitado pela cliente: nada sai do aparelho
   por esta página. Entradas são validadas ao ler e o texto é sempre
   escapado antes de aparecer na lista. */
function historicoValidado(bruto) {
  if (!Array.isArray(bruto)) return [];
  const hojeISO = dataLocalISO(new Date());
  return bruto
    .filter((entrada) => entrada && typeof entrada === "object")
    .map((entrada) => ({
      id: typeof entrada.id === "string" && /^[A-Za-z0-9-]{6,80}$/.test(entrada.id) ? entrada.id : "",
      dataISO: isoDataValida(entrada.dataISO) ? entrada.dataISO : "",
      servico: String(entrada.servico || "").trim().slice(0, 80),
      formula: String(entrada.formula || "").trim().slice(0, 300),
      observacoes: String(entrada.observacoes || "").trim().slice(0, 300)
    }))
    .filter((entrada) => entrada.id && entrada.dataISO && entrada.dataISO <= hojeISO
      && entrada.servico && (entrada.formula || entrada.observacoes))
    .sort((a, b) => b.dataISO.localeCompare(a.dataISO))
    .slice(0, 50);
}

(() => {
  const form = document.getElementById("formHistorico");
  if (!form) return;
  const campoDataHist = document.getElementById("histData");
  const campoServicoHist = document.getElementById("histServico");
  const campoFormula = document.getElementById("histFormula");
  const campoObsHist = document.getElementById("histObs");
  const erroEl = document.getElementById("histErro");
  const listaEl = document.getElementById("histLista");
  const vazioEl = document.getElementById("histVazio");
  const contagemEl = document.getElementById("histContagem");
  const feedbackEl = document.getElementById("histFeedback");
  const apagarTudoEl = document.getElementById("histApagarTudo");
  const confirmarEl = document.getElementById("histConfirmarApagar");
  campoDataHist.max = dataLocalISO(new Date());
  campoDataHist.value = dataLocalISO(new Date());

  function lerHistorico() {
    try { return historicoValidado(JSON.parse(localStorage.getItem("aurora-demo-historico-cor") || "[]")); }
    catch { return []; }
  }
  let historico = lerHistorico();

  function salvarHistorico() {
    try {
      localStorage.setItem("aurora-demo-historico-cor", JSON.stringify(historico));
      return true;
    } catch { return false; }
  }

  function renderizarHistorico() {
    contagemEl.textContent = historico.length === 0
      ? "Nenhuma anotação salva ainda."
      : `${historico.length} ${historico.length === 1 ? "anotação salva" : "anotações salvas"} só neste navegador.`;
    vazioEl.hidden = historico.length > 0;
    apagarTudoEl.disabled = historico.length === 0;
    listaEl.innerHTML = historico.map((entrada) => `
      <article class="historico-item">
        <div class="historico-item-info">
          <strong>${escaparHTML(entrada.servico)}</strong>
          <span class="historico-data">${formatarDataCompleta(entrada.dataISO)}</span>
          ${entrada.formula ? `<p><span class="historico-rotulo">Fórmula anotada:</span> ${escaparHTML(entrada.formula)}</p>` : ""}
          ${entrada.observacoes ? `<p><span class="historico-rotulo">Observações:</span> ${escaparHTML(entrada.observacoes)}</p>` : ""}
        </div>
        <button type="button" class="sacola-remover" data-hist-excluir="${entrada.id}"
          aria-label="Excluir anotação de ${escaparHTML(entrada.servico)} de ${formatarDataCompleta(entrada.dataISO)}">Excluir</button>
      </article>`).join("");
    listaEl.querySelectorAll("[data-hist-excluir]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const entrada = historico.find((item) => item.id === botao.dataset.histExcluir);
        historico = historico.filter((item) => item.id !== botao.dataset.histExcluir);
        const salvou = salvarHistorico();
        confirmarEl.hidden = true;
        renderizarHistorico();
        feedbackEl.textContent = entrada
          ? `Anotação de ${entrada.servico} excluída deste navegador.${salvou ? "" : " (Não foi possível atualizar o armazenamento.)"}`
          : "Anotação excluída deste navegador.";
        campoServicoHist.focus();
      });
    });
  }

  function mostrarErroHist(mensagem, campo) {
    erroEl.textContent = mensagem;
    erroEl.hidden = !mensagem;
    if (mensagem && campo) campo.focus();
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const entrada = {
      id: (window.crypto && typeof window.crypto.randomUUID === "function")
        ? window.crypto.randomUUID()
        : `hist-${Date.now()}-${Math.floor(Math.random() * 1000000)}`,
      dataISO: campoDataHist.value,
      servico: campoServicoHist.value.trim().slice(0, 80),
      formula: campoFormula.value.trim().slice(0, 300),
      observacoes: campoObsHist.value.trim().slice(0, 300)
    };
    if (!isoDataValida(entrada.dataISO)) {
      mostrarErroHist("Escolha a data do atendimento.", campoDataHist);
      return;
    }
    if (entrada.dataISO > dataLocalISO(new Date())) {
      mostrarErroHist("A data do atendimento não pode ser no futuro.", campoDataHist);
      return;
    }
    if (!entrada.servico) {
      mostrarErroHist("Conte qual foi o serviço ou a cor (ex.: retoque de raiz demonstrativo).", campoServicoHist);
      return;
    }
    if (!entrada.formula && !entrada.observacoes) {
      mostrarErroHist("Anote a fórmula, uma observação, ou as duas — é isso que você vai querer lembrar depois.", campoFormula);
      return;
    }
    if (historico.length >= 50) {
      mostrarErroHist("Limite demonstrativo de 50 anotações neste navegador. Exclua uma antiga para salvar outra.", campoServicoHist);
      return;
    }
    mostrarErroHist("");
    historico = historicoValidado([entrada, ...historico]);
    const salvou = salvarHistorico();
    renderizarHistorico();
    feedbackEl.textContent = salvou
      ? `Anotação de ${entrada.servico} salva só neste navegador. Nada foi enviado.`
      : "A anotação aparece nesta tela, mas o navegador não permitiu salvar para a próxima visita.";
    campoServicoHist.value = "";
    campoFormula.value = "";
    campoObsHist.value = "";
    campoServicoHist.focus();
  });

  apagarTudoEl.addEventListener("click", () => {
    if (historico.length === 0) return;
    confirmarEl.hidden = false;
    document.getElementById("histCancelarApagar").focus();
  });
  document.getElementById("histCancelarApagar").addEventListener("click", () => {
    confirmarEl.hidden = true;
    apagarTudoEl.focus();
  });
  confirmarEl.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      confirmarEl.hidden = true;
      apagarTudoEl.focus();
    }
  });
  document.getElementById("histConfirmarApagarBotao").addEventListener("click", () => {
    historico = [];
    try { localStorage.removeItem("aurora-demo-historico-cor"); } catch { /* já estava sem armazenamento */ }
    confirmarEl.hidden = true;
    renderizarHistorico();
    feedbackEl.textContent = "Todas as anotações foram apagadas deste navegador.";
    campoServicoHist.focus();
  });

  renderizarHistorico();
})();

/* ---------- Indicação premiada demonstrativa ----------
   Código gerado localmente, sem dado pessoal. Benefícios e regras são
   fictícios e nenhum prêmio real é garantido nesta demonstração. */
const PADRAO_CODIGO_INDICACAO = /^AURORA-[A-HJ-NP-Z2-9]{6}$/;
function gerarCodigoIndicacao() {
  const alfabeto = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let sufixo = "";
  if (window.crypto && typeof window.crypto.getRandomValues === "function") {
    const numeros = new Uint32Array(6);
    window.crypto.getRandomValues(numeros);
    numeros.forEach((numero) => { sufixo += alfabeto[numero % alfabeto.length]; });
  } else {
    for (let i = 0; i < 6; i++) sufixo += alfabeto[Math.floor(Math.random() * alfabeto.length)];
  }
  return `AURORA-${sufixo}`;
}
function linkIndicacao(codigo) {
  const base = window.location.href.split("#")[0].split("?")[0];
  return `${base}?indicacao=${encodeURIComponent(codigo)}#indicacao`;
}
function mensagemIndicacao(codigo) {
  return [
    "Oi! Estou testando a página demonstrativa da Aurora Cabelos e gerei um código de indicação de exemplo:",
    "",
    `Código demonstrativo: ${codigo}`,
    `Link demonstrativo: ${linkIndicacao(codigo)}`,
    "",
    "Nesta demonstração, quem indica ganharia R$ 30 de crédito fictício e quem é indicada, R$ 20 de desconto fictício no primeiro serviço.",
    "É só uma demonstração: nenhum prêmio real é garantido."
  ].join("\n");
}

(() => {
  const gerarEl = document.getElementById("indicacaoGerar");
  if (!gerarEl) return;
  const codigoEl = document.getElementById("indicacaoCodigo");
  const linkEl = document.getElementById("indicacaoLink");
  const mensagemEl = document.getElementById("indicacaoMensagem");
  const whatsEl = document.getElementById("indicacaoWhats");
  const feedbackEl = document.getElementById("indicacaoFeedback");
  const chegouEl = document.getElementById("indicacaoChegou");
  const copiarCodigoEl = document.getElementById("indicacaoCopiarCodigo");
  const copiarLinkEl = document.getElementById("indicacaoCopiarLink");
  const copiarMensagemEl = document.getElementById("indicacaoCopiarMensagem");

  function mostrarCodigo(codigo) {
    const valido = PADRAO_CODIGO_INDICACAO.test(codigo || "");
    codigoEl.value = valido ? codigo : "";
    linkEl.value = valido ? linkIndicacao(codigo) : "";
    mensagemEl.value = valido ? mensagemIndicacao(codigo) : "";
    copiarCodigoEl.disabled = !valido;
    copiarLinkEl.disabled = !valido;
    copiarMensagemEl.disabled = !valido;
    if (valido) {
      whatsEl.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemIndicacao(codigo))}`;
      whatsEl.setAttribute("aria-disabled", "false");
      whatsEl.removeAttribute("tabindex");
      gerarEl.textContent = "Gerar um novo código demonstrativo";
    } else {
      whatsEl.href = "#";
      whatsEl.setAttribute("aria-disabled", "true");
      whatsEl.tabIndex = -1;
    }
    return valido;
  }

  let codigoSalvo = "";
  try { codigoSalvo = localStorage.getItem("aurora-demo-indicacao-codigo") || ""; } catch { /* sem armazenamento */ }
  if (mostrarCodigo(codigoSalvo)) {
    feedbackEl.textContent = "Seu código demonstrativo salvo neste navegador já está pronto para copiar.";
  }

  const codigoDaUrl = new URLSearchParams(window.location.search).get("indicacao") || "";
  if (PADRAO_CODIGO_INDICACAO.test(codigoDaUrl)) {
    chegouEl.textContent = `Você chegou com o código demonstrativo ${codigoDaUrl}. Nesta demonstração, ele representaria R$ 20 de desconto fictício no primeiro serviço — nenhum benefício real é garantido.`;
    chegouEl.hidden = false;
  }

  gerarEl.addEventListener("click", () => {
    const codigo = gerarCodigoIndicacao();
    try { localStorage.setItem("aurora-demo-indicacao-codigo", codigo); } catch { /* vale só nesta visita */ }
    mostrarCodigo(codigo);
    feedbackEl.textContent = `Código demonstrativo ${codigo} gerado neste navegador, sem dado pessoal. Nenhum prêmio real é garantido.`;
    codigoEl.focus();
    codigoEl.select();
  });

  async function copiarTexto(texto, sucesso) {
    if (!texto) return;
    try {
      await navigator.clipboard.writeText(texto);
      feedbackEl.textContent = sucesso;
    } catch {
      feedbackEl.textContent = "Não foi possível copiar automaticamente — selecione o texto no campo e copie manualmente.";
    }
  }
  copiarCodigoEl.addEventListener("click", () => copiarTexto(codigoEl.value, "Código demonstrativo copiado."));
  copiarLinkEl.addEventListener("click", () => copiarTexto(linkEl.value, "Link demonstrativo copiado."));
  copiarMensagemEl.addEventListener("click", () => copiarTexto(mensagemEl.value, "Mensagem de indicação demonstrativa copiada."));
})();

/* ---------- Pagar agora / pagar no dia + área do profissional ----------
   No agendamento, a escolha "pagar agora" abre a etapa Pix/cartão
   demonstrativa existente; "pagar no dia" pula essa etapa e confirma
   direto, com a escolha no resumo, na confirmação e no WhatsApp
   fictício. A área "Meu dia" é demonstrativa: clientes, produtos e
   totais são fictícios, gerados de forma determinística a partir da
   mesma agenda demonstrativa da semana (horários ocupados = clientes
   do dia), sem dado real e sem lembrete automático. */
/* MEU-DIA-LOGICA-INICIO */
const MEU_DIA_CLIENTES = ["Mariana (cliente fictícia)", "Juliana (cliente fictícia)", "Camila (cliente fictícia)", "Fernanda (cliente fictícia)", "Patrícia (cliente fictícia)", "Aline (cliente fictícia)", "Beatriz M. (cliente fictícia)", "Larissa (cliente fictícia)", "Renata S. (cliente fictícia)", "Vanessa (cliente fictícia)"];

function quandoPagarSelecionado() {
  const marcado = document.querySelector('input[name="quandoPagar"]:checked');
  return marcado && marcado.value === "no-dia" ? "no-dia" : "agora";
}
function rotuloQuandoPagar(item) {
  if (!item || item.gratuita) return "";
  return quandoPagarSelecionado() === "no-dia"
    ? `pagar no dia do atendimento (${formatarPreco(item.preco)}), sem pagar agora`
    : "pagar agora no site (Pix ou cartão demonstrativo)";
}
function meuDiaHash(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
function meuDiaIndice(semente, total) {
  return Math.min(total - 1, Math.floor(meuDiaHash(semente) * total));
}
/* Monta o dia fictício do profissional: atendimentos nos horários
   ocupados da agenda demonstrativa, produtos vendidos pelo site e
   totais. Função pura (recebe catálogos e o conjunto de ocupados),
   para poder ser testada isolada. */
function montarMeuDiaDemo(profId, dataISO, grade, ocupados, servicos, produtos, clientes) {
  const atendimentos = grade.map((horario) => {
    if (!ocupados.has(horario)) return { horario, livre: true };
    const semente = `${profId}|${dataISO}|${horario}`;
    const servico = servicos[meuDiaIndice(`${semente}|servico`, servicos.length)];
    return {
      horario,
      livre: false,
      cliente: clientes[meuDiaIndice(`${semente}|cliente`, clientes.length)],
      servico: servico.nome,
      duracao: servico.duracao || "",
      preco: servico.preco,
      pagoAgora: meuDiaHash(`${semente}|pagamento`) < 0.55
    };
  });
  const vendidos = [];
  if (grade.length && produtos.length) {
    const quantidadeItens = 2 + meuDiaIndice(`${profId}|${dataISO}|produtos`, 3); // 2 a 4 itens
    const usados = new Set();
    for (let i = 0; i < quantidadeItens; i++) {
      let indice = meuDiaIndice(`${profId}|${dataISO}|produto|${i}`, produtos.length);
      while (usados.has(indice)) indice = (indice + 1) % produtos.length;
      usados.add(indice);
      const produto = produtos[indice];
      const quantidade = 1 + meuDiaIndice(`${profId}|${dataISO}|qtd|${i}`, 2); // 1 ou 2
      vendidos.push({ nome: produto.nome, quantidade, preco: produto.preco, subtotal: produto.preco * quantidade });
    }
  }
  const totalServicos = atendimentos.reduce((soma, a) => soma + (a.livre ? 0 : a.preco), 0);
  const totalProdutos = vendidos.reduce((soma, p) => soma + p.subtotal, 0);
  const pagoAgora = atendimentos.reduce((soma, a) => soma + (!a.livre && a.pagoAgora ? a.preco : 0), 0);
  return {
    atendimentos,
    produtos: vendidos,
    totalServicos,
    totalProdutos,
    totalDia: totalServicos + totalProdutos,
    pagoAgora,
    aReceberNoDia: totalServicos - pagoAgora,
    ocupados: atendimentos.filter((a) => !a.livre).length,
    livres: atendimentos.filter((a) => a.livre).length
  };
}

/* Controle financeiro demonstrativo: resume uma lista de dias fictícios
   (montados por montarMeuDiaDemo) em faturamento de serviços +
   produtos, já pago (serviços pagos agora no site + produtos vendidos
   pelo site) e a receber no dia. Função pura, testável isolada. */
function resumirFinanceiroDemo(dias) {
  const resumo = { total: 0, servicos: 0, produtos: 0, jaPago: 0, aReceber: 0, atendimentos: 0, itensProdutos: 0 };
  (dias || []).forEach((dia) => {
    if (!dia) return;
    resumo.servicos += dia.totalServicos || 0;
    resumo.produtos += dia.totalProdutos || 0;
    resumo.jaPago += (dia.pagoAgora || 0) + (dia.totalProdutos || 0);
    resumo.aReceber += dia.aReceberNoDia || 0;
    resumo.atendimentos += dia.ocupados || 0;
    resumo.itensProdutos += (dia.produtos || []).reduce((soma, p) => soma + (p.quantidade || 0), 0);
  });
  resumo.total = resumo.servicos + resumo.produtos;
  return resumo;
}
/* Entradas agrupadas por serviço e por produto num conjunto de dias
   fictícios, ordenadas da maior para a menor entrada. */
function entradasPorItemDemo(dias) {
  const servicos = new Map();
  const produtos = new Map();
  (dias || []).forEach((dia) => {
    if (!dia) return;
    (dia.atendimentos || []).forEach((a) => {
      if (a.livre) return;
      const atual = servicos.get(a.servico) || { nome: a.servico, quantidade: 0, total: 0 };
      atual.quantidade += 1;
      atual.total += a.preco || 0;
      servicos.set(a.servico, atual);
    });
    (dia.produtos || []).forEach((p) => {
      const atual = produtos.get(p.nome) || { nome: p.nome, quantidade: 0, total: 0 };
      atual.quantidade += p.quantidade || 0;
      atual.total += p.subtotal || 0;
      produtos.set(p.nome, atual);
    });
  });
  const ordenar = (mapa) => [...mapa.values()].sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome));
  return { servicos: ordenar(servicos), produtos: ordenar(produtos) };
}
/* Estoque demonstrativo: quantidade inicial fictícia por produto (na
   ordem do catálogo, já com itens baixos e acabando para demonstrar o
   aviso), estoque mínimo e estado a partir da quantidade atual. */
const ESTOQUE_MINIMO_DEMO = 5;
const ESTOQUE_INICIAL_DEMO = [16, 3, 10, 2, 20, 6, 12, 1];
function estoqueInicialDemo(produtos) {
  const estoque = {};
  (produtos || []).forEach((produto, indice) => {
    estoque[produto.id] = ESTOQUE_INICIAL_DEMO[indice % ESTOQUE_INICIAL_DEMO.length];
  });
  return estoque;
}
function estadoEstoqueDemo(quantidade, minimo = ESTOQUE_MINIMO_DEMO) {
  const qtd = Number(quantidade);
  if (!Number.isInteger(qtd) || qtd <= 0) return { chave: "sem-estoque", rotulo: "Sem estoque (demonstrativo)" };
  if (qtd <= 2) return { chave: "acabando", rotulo: "Acabando — repor logo (demonstrativo)" };
  if (qtd <= minimo) return { chave: "baixo", rotulo: "Estoque baixo (demonstrativo)" };
  return { chave: "ok", rotulo: "Estoque ok (demonstrativo)" };
}
function estoqueValidadoDemo(bruto, produtos) {
  const inicial = estoqueInicialDemo(produtos);
  if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) return inicial;
  const limpo = {};
  (produtos || []).forEach((produto) => {
    const qtd = Number(bruto[produto.id]);
    limpo[produto.id] = Number.isInteger(qtd) && qtd >= 0 && qtd <= 999 ? qtd : inicial[produto.id];
  });
  return limpo;
}
/* MEU-DIA-LOGICA-FIM */

(() => {
  const selectProf = document.getElementById("meuDiaProfissional");
  const chipsProf = document.getElementById("meuDiaProfissionais");
  const campoDia = document.getElementById("meuDiaData");
  if (!selectProf || !chipsProf || !campoDia) return;
  const resumo = document.getElementById("meuDiaResumo");
  const cartoes = document.getElementById("meuDiaCartoes");
  const lembrete = document.getElementById("meuDiaLembrete");
  const agendaEl = document.getElementById("meuDiaAgenda");
  const produtosEl = document.getElementById("meuDiaProdutos");
  const totaisEl = document.getElementById("meuDiaTotais");
  const profissionais = PROFISSIONAIS.filter((prof) => prof.id !== "sem-preferencia");
  const hojeISO = dataLocalISO(new Date());
  const limiteMinISO = somarDiasAgenda(hojeISO, -7);
  const limiteMaxISO = somarDiasAgenda(hojeISO, 60);

  selectProf.innerHTML = profissionais
    .map((prof) => `<option value="${prof.id}">${prof.nome}</option>`).join("");
  const favorito = typeof lerProfissionalFavorita === "function" ? lerProfissionalFavorita() : "";
  selectProf.value = profissionais.some((prof) => prof.id === favorito) ? favorito : profissionais[0].id;
  campoDia.min = limiteMinISO;
  campoDia.max = limiteMaxISO;
  campoDia.value = hojeISO;

  function nomeCurto(prof) {
    return prof.nome.split(" — ")[0].split(" (")[0];
  }

  const periodosEl = document.getElementById("meuDiaPeriodos");
  const graficoEl = document.getElementById("meuDiaGrafico");
  const graficoResumoEl = document.getElementById("meuDiaGraficoResumo");
  const entradasServicosEl = document.getElementById("meuDiaEntradasServicos");
  const entradasProdutosEl = document.getElementById("meuDiaEntradasProdutos");
  const estoqueResumoEl = document.getElementById("meuDiaEstoqueResumo");
  const estoqueListaEl = document.getElementById("meuDiaEstoqueLista");
  const estoqueFeedbackEl = document.getElementById("meuDiaEstoqueFeedback");
  const CHAVE_ESTOQUE_DEMO = "aurora-demo-estoque";
  function lerEstoqueDemo() {
    try { return estoqueValidadoDemo(JSON.parse(localStorage.getItem(CHAVE_ESTOQUE_DEMO) || "null"), PRODUTOS); }
    catch { return estoqueInicialDemo(PRODUTOS); }
  }
  let estoqueDemo = lerEstoqueDemo();
  function salvarEstoqueDemo() {
    try { localStorage.setItem(CHAVE_ESTOQUE_DEMO, JSON.stringify(estoqueDemo)); } catch { /* vale só nesta visita */ }
  }
  function diaFinanceiroDemo(profId, dataISO) {
    const grade = horariosDoDiaISO(dataISO);
    const ocupados = grade.length ? ocupadosDemonstrativosDoDia(profId, dataISO, new Date()) : new Set();
    return montarMeuDiaDemo(profId, dataISO, grade, ocupados, SERVICOS, PRODUTOS, MEU_DIA_CLIENTES);
  }
  function diasEntreDemo(inicioISO, quantidadeDias) {
    return Array.from({ length: quantidadeDias }, (_, i) => somarDiasAgenda(inicioISO, i));
  }
  function cartaoPeriodoDemo(titulo, periodoTexto, resumoFinanceiro) {
    return `<article class="meu-dia-periodo">
      <h4>${titulo}</h4>
      <p class="meu-dia-periodo-quando">${periodoTexto}</p>
      <strong class="meu-dia-periodo-total">${formatarPreco(resumoFinanceiro.total)}</strong>
      <dl class="meu-dia-totais">
        <div><dt>Serviços</dt><dd>${formatarPreco(resumoFinanceiro.servicos)}</dd></div>
        <div><dt>Produtos pelo site</dt><dd>${formatarPreco(resumoFinanceiro.produtos)}</dd></div>
        <div><dt>Já pago</dt><dd>${formatarPreco(resumoFinanceiro.jaPago)}</dd></div>
        <div><dt>A receber no dia</dt><dd>${formatarPreco(resumoFinanceiro.aReceber)}</dd></div>
        <div><dt>Atendimentos</dt><dd>${resumoFinanceiro.atendimentos}</dd></div>
      </dl>
    </article>`;
  }
  function listaEntradasDemo(itens, unidade) {
    if (!itens.length) return `<li class="meu-dia-vazio">Nenhuma entrada demonstrativa neste mês.</li>`;
    const maior = Math.max(...itens.map((item) => item.total), 1);
    return itens.map((item) => `<li class="meu-dia-entrada">
      <span class="meu-dia-entrada-nome">${item.nome}<small>${item.quantidade} ${unidade}</small></span>
      <span class="meu-dia-entrada-barra" aria-hidden="true"><span style="width:${Math.max(4, Math.round((item.total / maior) * 100))}%"></span></span>
      <strong>${formatarPreco(item.total)}</strong>
    </li>`).join("");
  }
  function renderizarFinanceiroDemo(prof, dataISO, diaSelecionado) {
    if (!periodosEl) return;
    const inicioSemana = segundaFeiraDaSemana(dataISO);
    const datasSemana = diasEntreDemo(inicioSemana, 7);
    const diasSemana = datasSemana.map((iso) => diaFinanceiroDemo(prof.id, iso));
    const [ano, mes] = dataISO.split("-").map(Number);
    const primeiroDoMes = `${ano}-${String(mes).padStart(2, "0")}-01`;
    const diasNoMes = new Date(ano, mes, 0).getDate();
    const diasMes = diasEntreDemo(primeiroDoMes, diasNoMes).map((iso) => diaFinanceiroDemo(prof.id, iso));
    const nomeMes = new Date(ano, mes - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    periodosEl.innerHTML = [
      cartaoPeriodoDemo("Faturamento diário", formatarDataBR(dataISO), resumirFinanceiroDemo([diaSelecionado])),
      cartaoPeriodoDemo("Faturamento semanal", `${formatarDataBR(inicioSemana)} a ${formatarDataBR(somarDiasAgenda(inicioSemana, 6))}`, resumirFinanceiroDemo(diasSemana)),
      cartaoPeriodoDemo("Faturamento mensal", nomeMes, resumirFinanceiroDemo(diasMes))
    ].join("");
    const nomesDias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const totaisSemana = diasSemana.map((dia) => dia.totalDia);
    const maiorDia = Math.max(...totaisSemana, 1);
    graficoEl.innerHTML = datasSemana.map((iso, indice) => {
      const total = totaisSemana[indice];
      const altura = total > 0 ? Math.max(6, Math.round((total / maiorDia) * 100)) : 0;
      return `<div class="meu-dia-barra${iso === dataISO ? " selecionado" : ""}">
        <span class="meu-dia-barra-valor">${total > 0 ? formatarPreco(total) : "fechado"}</span>
        <span class="meu-dia-barra-trilho" aria-hidden="true"><span style="height:${altura}%"></span></span>
        <span class="meu-dia-barra-dia">${nomesDias[indice]}<small>${iso.slice(8, 10)}/${iso.slice(5, 7)}</small></span>
      </div>`;
    }).join("");
    const melhorIndice = totaisSemana.indexOf(Math.max(...totaisSemana));
    graficoResumoEl.textContent = `Semana demonstrativa de ${nomeCurto(prof)}: melhor dia ${nomesDias[melhorIndice]} (${formatarDataBR(datasSemana[melhorIndice])}), com ${formatarPreco(totaisSemana[melhorIndice])} fictícios entre serviços e produtos. Domingo é fechado.`;
    const entradas = entradasPorItemDemo(diasMes);
    entradasServicosEl.innerHTML = listaEntradasDemo(entradas.servicos, "atendimento(s) no mês");
    entradasProdutosEl.innerHTML = listaEntradasDemo(entradas.produtos, "unidade(s) no mês");
  }
  function renderizarEstoqueDemo(diaSelecionado) {
    if (!estoqueListaEl) return;
    const vendidosHoje = new Map((diaSelecionado.produtos || []).map((p) => [p.nome, p.quantidade]));
    const alertas = PRODUTOS.filter((produto) => estadoEstoqueDemo(estoqueDemo[produto.id]).chave !== "ok");
    estoqueResumoEl.textContent = alertas.length
      ? `Aviso demonstrativo: ${alertas.length} produto(s) com estoque baixo, acabando ou sem estoque — ${alertas.map((p) => p.nome).join(", ")}.`
      : "Nenhum aviso de estoque nesta demonstração: todos os produtos estão acima do mínimo fictício.";
    estoqueListaEl.innerHTML = PRODUTOS.map((produto) => {
      const quantidade = estoqueDemo[produto.id];
      const estado = estadoEstoqueDemo(quantidade);
      const vendidos = vendidosHoje.get(produto.nome) || 0;
      return `<li class="meu-dia-estoque-item ${estado.chave}">
        <span class="meu-dia-estoque-nome">${produto.nome}<small>${formatarPreco(produto.preco)} · mínimo demonstrativo: ${ESTOQUE_MINIMO_DEMO} un.${vendidos ? ` · ${vendidos} vendido(s) no dia selecionado (fictício)` : ""}</small></span>
        <span class="meu-dia-estoque-qtd"><strong>${quantidade}</strong> un.<small class="meu-dia-estoque-estado">${estado.rotulo}</small></span>
        <span class="meu-dia-estoque-botoes">
          <button type="button" class="botao botao-secundario botao-compacto" data-estoque-entrada="${produto.id}" aria-label="Registrar entrada demonstrativa de 1 unidade de ${produto.nome}">Entrada +1</button>
          <button type="button" class="botao botao-secundario botao-compacto" data-estoque-saida="${produto.id}" aria-label="Registrar saída demonstrativa de 1 unidade de ${produto.nome}"${quantidade <= 0 ? " disabled" : ""}>Saída −1</button>
        </span>
      </li>`;
    }).join("");
    estoqueListaEl.querySelectorAll("[data-estoque-entrada], [data-estoque-saida]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const id = botao.dataset.estoqueEntrada || botao.dataset.estoqueSaida;
        const produto = PRODUTOS.find((p) => p.id === id);
        if (!produto) return;
        const delta = botao.dataset.estoqueEntrada ? 1 : -1;
        estoqueDemo[id] = Math.max(0, Math.min(999, (estoqueDemo[id] || 0) + delta));
        salvarEstoqueDemo();
        estoqueFeedbackEl.textContent = `${delta > 0 ? "Entrada" : "Saída"} demonstrativa registrada: ${produto.nome} agora tem ${estoqueDemo[id]} unidade(s) fictícias neste navegador.`;
        renderizarEstoqueDemo(diaSelecionado);
      });
    });
  }
  const botaoRestaurarEstoque = document.getElementById("meuDiaEstoqueRestaurar");
  if (botaoRestaurarEstoque) {
    botaoRestaurarEstoque.addEventListener("click", () => {
      estoqueDemo = estoqueInicialDemo(PRODUTOS);
      salvarEstoqueDemo();
      estoqueFeedbackEl.textContent = "Quantidades demonstrativas restauradas neste navegador.";
      renderizarMeuDia();
    });
  }
  function renderizarChips() {
    chipsProf.innerHTML = profissionais.map((prof) =>
      `<button type="button" class="meu-dia-profissional-botao" data-meu-dia-prof="${prof.id}" aria-pressed="${prof.id === selectProf.value}">${nomeCurto(prof)}</button>`
    ).join("");
    chipsProf.querySelectorAll("[data-meu-dia-prof]").forEach((botao) => {
      botao.addEventListener("click", () => {
        selectProf.value = botao.dataset.meuDiaProf;
        renderizarMeuDia();
      });
    });
  }
  function renderizarMeuDia() {
    const prof = profissionais.find((p) => p.id === selectProf.value) || profissionais[0];
    selectProf.value = prof.id;
    if (!campoDia.value || campoDia.value < limiteMinISO) campoDia.value = limiteMinISO;
    if (campoDia.value > limiteMaxISO) campoDia.value = limiteMaxISO;
    const dataISO = campoDia.value;
    const grade = horariosDoDiaISO(dataISO);
    const ocupados = grade.length ? ocupadosDemonstrativosDoDia(prof.id, dataISO, new Date()) : new Set();
    const dia = montarMeuDiaDemo(prof.id, dataISO, grade, ocupados, SERVICOS, PRODUTOS, MEU_DIA_CLIENTES);
    const dataTexto = formatarDataBR(dataISO);
    renderizarChips();
    document.getElementById("meuDiaAnterior").disabled = dataISO <= limiteMinISO;
    document.getElementById("meuDiaProximo").disabled = dataISO >= limiteMaxISO;

    if (!grade.length) {
      resumo.textContent = `${nomeCurto(prof)} — ${dataTexto}: fechado neste dia (demonstrativo).`;
      cartoes.innerHTML = "";
      lembrete.textContent = "Dia de descanso: nenhum atendimento na agenda demonstrativa.";
      agendaEl.innerHTML = `<li class="meu-dia-vazio">Fechado — sem atendimentos demonstrativos neste dia.</li>`;
      produtosEl.innerHTML = `<li class="meu-dia-vazio">Nenhum produto vendido pelo site neste dia (fictício).</li>`;
      totaisEl.innerHTML = `<div><dt>Total do dia (demonstrativo)</dt><dd>${formatarPreco(0)}</dd></div>`;
      renderizarFinanceiroDemo(prof, dataISO, dia);
      renderizarEstoqueDemo(dia);
      return;
    }

    const agora = new Date();
    const ehHoje = dataISO === hojeISO;
    const proximo = dia.atendimentos.find((a) => !a.livre && (!ehHoje || (() => {
      const [hh, mm] = a.horario.split(":").map(Number);
      return hh > agora.getHours() || (hh === agora.getHours() && mm > agora.getMinutes());
    })()));
    resumo.textContent = `${nomeCurto(prof)} — ${dataTexto}: ${dia.ocupados} atendimento(s) demonstrativo(s) e ${dia.livres} horário(s) livre(s).`;
    cartoes.innerHTML = [
      [String(dia.ocupados), "atendimentos no dia (fictícios)"],
      [String(dia.livres), "horários livres"],
      [formatarPreco(dia.totalServicos), "em serviços (demonstrativo)"],
      [formatarPreco(dia.totalProdutos), "em produtos pelo site (fictício)"],
      [formatarPreco(dia.totalDia), "total do dia (demonstrativo)"]
    ].map(([valor, rotulo]) => `<div class="meu-dia-cartao"><strong>${valor}</strong><span>${rotulo}</span></div>`).join("");
    lembrete.innerHTML = proximo
      ? `<strong>Lembrete do próximo atendimento (demonstrativo):</strong> ${proximo.horario.replace(":", "h")} — ${proximo.cliente}, ${proximo.servico} (${proximo.duracao}), ${proximo.pagoAgora ? "já pago agora no site" : "pagar no dia"}. Nada é enviado automaticamente nesta demonstração.`
      : ehHoje
        ? "<strong>Lembrete (demonstrativo):</strong> nenhum atendimento restante hoje nesta agenda fictícia."
        : "<strong>Lembrete (demonstrativo):</strong> nenhum atendimento neste dia na agenda fictícia.";

    agendaEl.innerHTML = dia.atendimentos.map((a) => a.livre
      ? `<li class="meu-dia-atendimento livre"><span class="meu-dia-hora">${a.horario.replace(":", "h")}</span><span class="meu-dia-detalhe"><strong>Horário livre</strong><small>pode receber agendamento pelo site</small></span></li>`
      : `<li class="meu-dia-atendimento${proximo && a.horario === proximo.horario ? " proximo" : ""}"><span class="meu-dia-hora">${a.horario.replace(":", "h")}</span><span class="meu-dia-detalhe"><strong>${a.cliente}</strong><small>${a.servico} · ${a.duracao} · ${formatarPreco(a.preco)}</small><small class="${a.pagoAgora ? "meu-dia-selo-pago" : "meu-dia-selo-dia"}">${a.pagoAgora ? "Pago agora no site (demonstrativo)" : "Pagar no dia (demonstrativo)"}</small></span></li>`
    ).join("");
    produtosEl.innerHTML = dia.produtos.length
      ? dia.produtos.map((p) => `<li class="meu-dia-produto"><span>${p.quantidade}× ${p.nome}</span><strong>${formatarPreco(p.subtotal)}</strong></li>`).join("")
      : `<li class="meu-dia-vazio">Nenhum produto vendido pelo site neste dia (fictício).</li>`;
    totaisEl.innerHTML = `
      <div><dt>Serviços do dia</dt><dd>${formatarPreco(dia.totalServicos)}</dd></div>
      <div><dt>Já pago agora no site</dt><dd>${formatarPreco(dia.pagoAgora)}</dd></div>
      <div><dt>A receber no dia</dt><dd>${formatarPreco(dia.aReceberNoDia)}</dd></div>
      <div><dt>Produtos vendidos pelo site</dt><dd>${formatarPreco(dia.totalProdutos)}</dd></div>
      <div><dt>Total do dia (demonstrativo)</dt><dd>${formatarPreco(dia.totalDia)}</dd></div>`;
    renderizarFinanceiroDemo(prof, dataISO, dia);
    renderizarEstoqueDemo(dia);
  }

  selectProf.addEventListener("change", renderizarMeuDia);
  campoDia.addEventListener("change", renderizarMeuDia);
  document.getElementById("meuDiaAnterior").addEventListener("click", () => {
    campoDia.value = somarDiasAgenda(campoDia.value || hojeISO, -1);
    renderizarMeuDia();
  });
  document.getElementById("meuDiaProximo").addEventListener("click", () => {
    campoDia.value = somarDiasAgenda(campoDia.value || hojeISO, 1);
    renderizarMeuDia();
  });
  document.getElementById("meuDiaHoje").addEventListener("click", () => {
    campoDia.value = hojeISO;
    renderizarMeuDia();
  });
  renderizarMeuDia();
})();
