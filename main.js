/* =========================================================================
   main.js — Portfólio BI & Engenharia de Planilhas
   1. Dados do dashboard (Desafio 12 Meses — 2027)
   2. Formatação monetária
   3. Gráficos (Chart.js)
   4. Atualização do dashboard por período
   5. Seletoreas de mês
   6. Abas da arquitetura
   7. Tabela mensal
   8. Modal de contato (envio tratado pelo Web3Forms no HTML)
   9. Inicialização
   ========================================================================= */

// =========================================================================
// 1. DADOS (valores ilustrativos que fecham com os totais do case)
//    Receitas 80.500 | Despesas 52.785 | Saldo do ano 27.715 | Saldo final 30.215
// =========================================================================
const INITIAL_BALANCE = 2500;
const SAVINGS_GOAL_MONTHLY = 1000;

const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const monthShort = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const receitas = [6500, 6500, 6600, 6500, 6600, 6500, 6700, 6600, 6700, 6600, 7200, 7500];
const despesas = [4200, 4150, 4300, 4250, 4100, 4350, 4200, 4300, 4150, 4942, 4794, 5049];

const monthlyData = (() => {
  let acumulado = INITIAL_BALANCE;
  return monthNames.map((name, i) => {
    const saldoMes = receitas[i] - despesas[i];
    acumulado += saldoMes;
    return {
      index: i,
      name,
      short: monthShort[i],
      receita: receitas[i],
      despesa: despesas[i],
      saldoMes,
      saldoAcum: acumulado
    };
  });
})();

const categoryRatios = [
  { name: 'Moradia',      share: 0.30, color: '#2EE46B' },
  { name: 'Alimentação',  share: 0.22, color: '#2D9CFF' },
  { name: 'Transporte',   share: 0.13, color: '#FFC93C' },
  { name: 'Outros',       share: 0.11, color: '#5E8A72' },
  { name: 'Saúde',        share: 0.09, color: '#18C7B0' },
  { name: 'Lazer',        share: 0.08, color: '#9B7BFF' },
  { name: 'Educação',     share: 0.07, color: '#FF7A59' }
];

// Top 6 categorias (ranking decrescente)
const top6Ratios = [...categoryRatios].sort((a, b) => b.share - a.share).slice(0, 6);

const architectureTabs = {
  dashboard: {
    badge: 'ABA 1 • CAMADA VISUAL',
    title: 'DASHBOARD — Visão Executiva',
    description: 'Camada de apresentação: KPIs, gráficos e filtros de período no estilo Power BI, sem linhas de grade e com cartões elevados.',
    highlights: [
      '4 KPIs executivos: receitas, despesas, saldo acumulado e faturas planejadas',
      'Filtro por Mês Inicial e Mês Final com recálculo instantâneo',
      'Gráficos de colunas, rosca, ranking Top 6 e área de saldo'
    ],
    formulaLabel: 'Exemplo de fórmula',
    formulaPreview: '=SOMASES(CÁLCULOS!$C:$C;<br>CÁLCULOS!$A:$A;"&gt;="&amp;Inicio;<br>CÁLCULOS!$A:$A;"&lt;="&amp;Fim)'
  },
  lancamentos: {
    badge: 'ABA 2 • CAMADA DE DADOS',
    title: 'LANÇAMENTOS — Entrada Transacional',
    description: 'Tabela estruturada onde cada receita e despesa é registrada com data, categoria, descrição e valor.',
    highlights: [
      'Tabela do Excel com expansão automática',
      'Validação de dados nas colunas de categoria e tipo',
      'Base única que alimenta todo o motor de cálculo'
    ],
    formulaLabel: 'Exemplo de fórmula',
    formulaPreview: '=SE([@Tipo]="Receita";[@Valor];0)'
  },
  faturas: {
    badge: 'ABA 3 • CAMADA DE DADOS',
    title: 'FATURAS PLANEJADAS — Contas Futuras',
    description: 'Controle de vencimentos com status automático (planejada, paga ou atrasada) e total em aberto no dashboard.',
    highlights: [
      'Status calculado pela data de vencimento',
      'Contagem de faturas atrasadas em tempo real',
      'Integração com o KPI de Faturas Planejadas'
    ],
    formulaLabel: 'Exemplo de fórmula',
    formulaPreview: '=SE([@Pago]="Sim";"Paga";<br>SE([@Vencimento]&lt;HOJE();"Atrasada";"Planejada"))'
  },
  desafio: {
    badge: 'ABA 4 • ANÁLISE',
    title: 'DESAFIO 12 MESES — Meta de Economia',
    description: 'Compara a renda prevista e a meta de economia mensal com o resultado realizado, mês a mês.',
    highlights: [
      'Meta de economia de R$ 1.000 por mês',
      'Percentual de superação da meta calculado automaticamente',
      'Fechamento anual com saldo acumulado'
    ],
    formulaLabel: 'Exemplo de fórmula',
    formulaPreview: '=(Receita_Mes - Despesa_Mes) / Meta_Economia'
  },
  configuracoes: {
    badge: 'ABA 5 • PARÂMETROS',
    title: 'CONFIGURAÇÕES — Parâmetros do Modelo',
    description: 'Centraliza saldo inicial, ano base, meta de economia e listas de categorias usadas nas validações.',
    highlights: [
      'Saldo inicial configurável (R$ 2.500,00)',
      'Listas de categorias com intervalos nomeados',
      'Troca de ano sem reescrever fórmulas'
    ],
    formulaLabel: 'Exemplo de fórmula',
    formulaPreview: 'Saldo_Inicial = CONFIGURAÇÕES!$B$3'
  },
  calculos: {
    badge: 'ABA 6 • MOTOR ANALÍTICO',
    title: 'CÁLCULOS — Motor de Desempate e Flags',
    description: 'Aba de apoio com flags booleanas de período e ranking com chave de desempate, alimentando o dashboard.',
    highlights: [
      'Flags de período (mês dentro do intervalo filtrado)',
      'Desempate numérico por fração da linha',
      'Zero erros #N/D ou repetições no Top 6'
    ],
    formulaLabel: 'Fórmula de desempate',
    formulaPreview: '=Valor - LIN()/1000000'
  }
};

// =========================================================================
// 2. FORMATAÇÃO MONETÁRIA BRASILEIRA
// =========================================================================
const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const pctFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function formatBRL(value) {
  return brlFormatter.format(value);
}

// =========================================================================
// 3. GRÁFICOS (CHART.JS)
// =========================================================================
let barChart = null;
let donutChart = null;
let top6Chart = null;
let areaChart = null;

const tooltipBase = {
  backgroundColor: '#0C2016',
  borderColor: '#1B4D33',
  borderWidth: 1,
  titleColor: '#F2FBF5',
  bodyColor: '#F2FBF5',
  padding: 12
};

function initCharts() {
  Chart.defaults.color = '#8FB8A0';
  Chart.defaults.font.family = "'Inter', sans-serif";

  // 1. Colunas agrupadas: Receitas x Despesas
  barChart = new Chart(document.getElementById('barReceitasDespesasChart').getContext('2d'), {
    type: 'bar',
    data: {
      labels: [],
      datasets: [
        { label: 'Receitas', data: [], backgroundColor: '#2EE46B', hoverBackgroundColor: '#4df083', borderRadius: 6, barPercentage: 0.72, categoryPercentage: 0.68 },
        { label: 'Despesas', data: [], backgroundColor: '#2D9CFF', hoverBackgroundColor: '#5cb3ff', borderRadius: 6, barPercentage: 0.72, categoryPercentage: 0.68 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: { ...tooltipBase, callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${formatBRL(ctx.parsed.y)}` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#8FB8A0', font: { weight: '600', size: 11 } } },
        y: {
          grid: { color: 'rgba(27, 77, 51, 0.35)' },
          border: { display: false },
          ticks: { color: '#8FB8A0', font: { size: 11 }, callback: (v) => 'R$ ' + (v / 1000).toFixed(1) + 'k' }
        }
      }
    }
  });

  // 2. Rosca: Distribuição das Despesas
  donutChart = new Chart(document.getElementById('donutDespesasChart').getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: categoryRatios.map(c => c.name),
      datasets: [{
        data: [],
        backgroundColor: categoryRatios.map(c => c.color),
        borderColor: '#06110B',
        borderWidth: 3,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '66%',
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipBase,
          callbacks: {
            label: (ctx) => {
              const pct = (categoryRatios[ctx.dataIndex].share * 100).toFixed(1).replace('.', ',');
              return ` ${ctx.label}: ${formatBRL(ctx.parsed)} (${pct}%)`;
            }
          }
        }
      }
    }
  });

  // 3. Barras horizontais: Top 6 categorias
  top6Chart = new Chart(document.getElementById('horizontalTop6Chart').getContext('2d'), {
    type: 'bar',
    data: {
      labels: top6Ratios.map(c => c.name),
      datasets: [{ label: 'Total Gasto', data: [], backgroundColor: top6Ratios.map(c => c.color), borderRadius: 6, barThickness: 20 }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { ...tooltipBase, callbacks: { label: (ctx) => ` Total: ${formatBRL(ctx.parsed.x)}` } }
      },
      scales: {
        x: {
          grid: { color: 'rgba(27, 77, 51, 0.35)' },
          border: { display: false },
          ticks: { color: '#8FB8A0', font: { size: 10 }, callback: (v) => 'R$ ' + (v / 1000).toFixed(1) + 'k' }
        },
        y: { grid: { display: false }, ticks: { color: '#F2FBF5', font: { weight: '600', size: 11 } } }
      }
    }
  });

  // 4. Área: Evolução do Saldo Acumulado
  areaChart = new Chart(document.getElementById('areaSaldoChart').getContext('2d'), {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Saldo Acumulado',
        data: [],
        borderColor: '#2EE46B',
        borderWidth: 3,
        backgroundColor: 'rgba(18, 69, 43, 0.65)',
        fill: true,
        tension: 0.38,
        pointBackgroundColor: '#2EE46B',
        pointBorderColor: '#06110B',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: { ...tooltipBase, borderColor: '#2EE46B', callbacks: { label: (ctx) => ` Saldo Acumulado: ${formatBRL(ctx.parsed.y)}` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#8FB8A0', font: { weight: '600', size: 11 } } },
        y: {
          grid: { color: 'rgba(27, 77, 51, 0.35)' },
          border: { display: false },
          ticks: { color: '#8FB8A0', font: { size: 11 }, callback: (v) => 'R$ ' + (v / 1000).toFixed(0) + 'k' }
        }
      }
    }
  });
}

// =========================================================================
// 4. ATUALIZAÇÃO DINÂMICA DO DASHBOARD POR PERÍODO
// =========================================================================
function updateDashboard(startIdx, endIdx) {
  const slice = monthlyData.slice(startIdx, endIdx + 1);
  const count = slice.length;

  const totalReceitas = slice.reduce((acc, m) => acc + m.receita, 0);
  const totalDespesas = slice.reduce((acc, m) => acc + m.despesa, 0);
  const lastMonth = slice[slice.length - 1];
  const closingBalance = lastMonth.saldoAcum;
  const periodNetGain = slice.reduce((acc, m) => acc + m.saldoMes, 0);

  // Faturas planejadas proporcionais ao período (anual = R$ 24.340,00 / 52 faturas)
  const faturasValor = (24340.00 / 12) * count;
  const faturasQtd = Math.round((52 / 12) * count);

  // Variação do último mês do intervalo vs mês anterior
  let recVarText, despVarText, saldoVarText, compLabel;
  if (lastMonth.index > 0) {
    const prev = monthlyData[lastMonth.index - 1];
    const recDiff = ((lastMonth.receita - prev.receita) / prev.receita) * 100;
    const despDiff = ((lastMonth.despesa - prev.despesa) / prev.despesa) * 100;
    const saldoDiff = ((lastMonth.saldoAcum - prev.saldoAcum) / prev.saldoAcum) * 100;
    recVarText = `${recDiff >= 0 ? '+' : ''}${pctFormatter.format(recDiff)}%`;
    despVarText = `${despDiff >= 0 ? '+' : ''}${pctFormatter.format(despDiff)}%`;
    saldoVarText = `${saldoDiff >= 0 ? '+' : ''}${pctFormatter.format(saldoDiff)}%`;
    compLabel = `${lastMonth.short} vs ${prev.short}`;
  } else {
    const saldoDiffInit = ((lastMonth.saldoAcum - INITIAL_BALANCE) / INITIAL_BALANCE) * 100;
    recVarText = 'Base Jan';
    despVarText = 'Base Jan';
    saldoVarText = `+${pctFormatter.format(saldoDiffInit)}%`;
    compLabel = 'Jan vs Saldo Inicial';
  }

  // KPIs
  document.getElementById('kpiReceitas').textContent = formatBRL(totalReceitas);
  document.getElementById('kpiReceitasBadge').textContent = recVarText;
  document.getElementById('kpiReceitasNote').textContent = `${compLabel} (último mês)`;

  document.getElementById('kpiDespesas').textContent = formatBRL(totalDespesas);
  document.getElementById('kpiDespesasBadge').textContent = despVarText;
  document.getElementById('kpiDespesasNote').textContent = `${compLabel} (último mês)`;

  document.getElementById('kpiSaldo').textContent = formatBRL(closingBalance);
  document.getElementById('kpiSaldoBadge').textContent = saldoVarText;
  document.getElementById('kpiSaldoNote').textContent = `${compLabel} (+${formatBRL(periodNetGain)} no período)`;

  document.getElementById('kpiFaturas').textContent = formatBRL(faturasValor);
  document.getElementById('kpiFaturasBadge').textContent = `${faturasQtd} planejadas`;

  // Subtítulo do período
  const startName = monthlyData[startIdx].name;
  const endName = monthlyData[endIdx].name;
  document.getElementById('periodSubtitle').textContent =
    startIdx === endIdx
      ? `Período filtrado: ${startName} de 2027 (1 mês)`
      : `Período filtrado: ${startName} a ${endName} de 2027 (${count} meses)`;

  // Tag de crescimento do saldo
  const growthOverInit = ((closingBalance - INITIAL_BALANCE) / INITIAL_BALANCE) * 100;
  document.getElementById('saldoGrowthTag').textContent =
    `${growthOverInit >= 0 ? '+' : ''}${pctFormatter.format(growthOverInit)}% sobre Saldo Inicial`;

  // Gráfico 1
  barChart.data.labels = slice.map(m => m.short);
  barChart.data.datasets[0].data = slice.map(m => m.receita);
  barChart.data.datasets[1].data = slice.map(m => m.despesa);
  barChart.update();

  // Gráfico 2 + legenda
  const donutValues = categoryRatios.map(c => Number((totalDespesas * c.share).toFixed(2)));
  donutChart.data.datasets[0].data = donutValues;
  donutChart.update();

  document.getElementById('donutLegendContainer').innerHTML = categoryRatios.map((c, idx) => {
    const pct = (c.share * 100).toFixed(1).replace('.', ',');
    return `
      <div class="flex items-center justify-between gap-2 py-1 border-b border-borderSubtle/40 last:border-none">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${c.color}"></span>
          <span class="text-textPrimary font-medium truncate">${c.name}</span>
        </div>
        <div class="text-right shrink-0">
          <span class="text-textPrimary font-bold">${formatBRL(donutValues[idx])}</span>
          <span class="text-textSecondary ml-1">(${pct}%)</span>
        </div>
      </div>`;
  }).join('');

  // Gráfico 3
  top6Chart.data.datasets[0].data = top6Ratios.map(c => Number((totalDespesas * c.share).toFixed(2)));
  top6Chart.update();

  // Gráfico 4
  areaChart.data.labels = slice.map(m => m.short);
  areaChart.data.datasets[0].data = slice.map(m => m.saldoAcum);
  areaChart.update();
}

// =========================================================================
// 5. SELETORES DE MÊS INICIAL E FINAL
// =========================================================================
function initSelectors() {
  const startSel = document.getElementById('startMonth');
  const endSel = document.getElementById('endMonth');

  monthlyData.forEach((m) => {
    [startSel, endSel].forEach((sel) => {
      const opt = document.createElement('option');
      opt.value = m.index;
      opt.textContent = m.name;
      sel.appendChild(opt);
    });
  });

  startSel.value = '0';
  endSel.value = '11';

  startSel.addEventListener('change', () => {
    const s = parseInt(startSel.value, 10);
    let e = parseInt(endSel.value, 10);
    if (s > e) { endSel.value = String(s); e = s; }
    updateDashboard(s, e);
  });

  endSel.addEventListener('change', () => {
    let s = parseInt(startSel.value, 10);
    const e = parseInt(endSel.value, 10);
    if (e < s) { startSel.value = String(e); s = e; }
    updateDashboard(s, e);
  });

  document.getElementById('resetPeriodBtn').addEventListener('click', () => {
    startSel.value = '0';
    endSel.value = '11';
    updateDashboard(0, 11);
  });
}

// =========================================================================
// 6. ABAS DA ARQUITETURA
// =========================================================================
function selectTab(tabKey) {
  const data = architectureTabs[tabKey];
  if (!data) return;

  document.querySelectorAll('.arch-tab-btn').forEach(btn => {
    btn.className = 'arch-tab-btn px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition-all bg-surface text-textSecondary hover:text-textPrimary border border-borderSubtle flex items-center gap-2 cursor-pointer';
  });
  const activeBtn = document.getElementById(`tab-btn-${tabKey}`);
  if (activeBtn) {
    activeBtn.className = 'arch-tab-btn px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition-all bg-neonEmerald text-obsidian shadow-neon flex items-center gap-2 cursor-pointer';
  }

  document.getElementById('archTabContent').innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-7 space-y-4">
        <span class="inline-block px-3 py-1 rounded-md bg-neonEmerald/15 border border-neonEmerald/30 text-neonEmerald text-xs font-bold tracking-wider">${data.badge}</span>
        <h3 class="font-display font-bold text-xl sm:text-2xl text-textPrimary">${data.title}</h3>
        <p class="text-textSecondary text-sm sm:text-base leading-relaxed">${data.description}</p>
        <ul class="space-y-2.5 pt-2">
          ${data.highlights.map(item => `
            <li class="flex items-start gap-2.5 text-sm text-textPrimary">
              <span class="w-5 h-5 rounded-full bg-neonEmerald/20 text-neonEmerald flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
              <span>${item}</span>
            </li>`).join('')}
        </ul>
      </div>

      <div class="lg:col-span-5">
        <div class="bg-surface border border-borderSubtle rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-electricBlue">${data.formulaLabel}</span>
            <span class="w-2.5 h-2.5 rounded-full bg-neonEmerald"></span>
          </div>
          <div class="p-4 rounded-xl bg-obsidian border border-borderSubtle font-mono text-xs sm:text-sm text-neonEmerald overflow-x-auto leading-relaxed">${data.formulaPreview}</div>
          <div class="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div class="p-3 rounded-xl bg-obsidian/70 border border-borderSubtle/60">
              <span class="text-textSecondary block">Compatibilidade</span>
              <strong class="text-textPrimary">Excel 2016+ / 365</strong>
            </div>
            <div class="p-3 rounded-xl bg-obsidian/70 border border-borderSubtle/60">
              <span class="text-textSecondary block">Dependência VBA</span>
              <strong class="text-neonEmerald">Zero Macros (Nativo)</strong>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

// =========================================================================
// 7. TABELA DO DESAFIO 12 MESES
// =========================================================================
function renderMonthlyTable() {
  document.getElementById('monthlyTableBody').innerHTML = monthlyData.map(m => {
    const goalPct = (m.saldoMes / SAVINGS_GOAL_MONTHLY) * 100;
    return `
      <tr class="hover:bg-elevated/40 transition-colors">
        <td class="py-3.5 px-4 font-semibold text-textPrimary">${m.name}</td>
        <td class="py-3.5 px-4 text-right text-textPrimary">${formatBRL(m.receita)}</td>
        <td class="py-3.5 px-4 text-right text-electricBlue">${formatBRL(m.despesa)}</td>
        <td class="py-3.5 px-4 text-right font-semibold text-neonEmerald">+${formatBRL(m.saldoMes)}</td>
        <td class="py-3.5 px-4 text-right font-bold text-textPrimary">${formatBRL(m.saldoAcum)}</td>
        <td class="py-3.5 px-4 text-center">
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neonEmerald/15 border border-neonEmerald/30 text-neonEmerald text-xs font-bold">${pctFormatter.format(goalPct)}%</span>
        </td>
      </tr>`;
  }).join('');
}

// =========================================================================
// 8. MODAL DE CONTATO
//    O envio do formulário é feito diretamente pelo Web3Forms no HTML.
//    Este arquivo mantém apenas a abertura, o fechamento e a interface do modal.
// =========================================================================
function showToast(text, ms = 4000) {
  const toast = document.getElementById('toastBanner');
  document.getElementById('toastText').textContent = text;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, ms);
}

function showLeadError(text) {
  const el = document.getElementById('leadErrorMsg');
  el.textContent = text;
  el.classList.toggle('hidden', !text);
}

function openContactModal() {
  const btn = document.getElementById('submitLeadBtn');
  document.getElementById('leadForm').classList.remove('hidden');
  document.getElementById('leadSuccessMsg').classList.add('hidden');
  showLeadError('');
  btn.disabled = false;
  document.getElementById('submitLeadBtnText').textContent = 'Enviar Solicitação';

  const modal = document.getElementById('contactModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeContactModal() {
  const modal = document.getElementById('contactModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function copyProjectSummary() {
  const summaryText =
    'Portfólio BI & Excel Avançado — Dashboard Financeiro Inteligente (Desafio 12 Meses - 2027)\n' +
    '• Arquitetura de 6 abas interconectadas (Dashboard, Lançamentos, Faturas Planejadas, Desafio 12 Meses, Configurações e Cálculos)\n' +
    '• Resultados 2027: Receitas R$ 80.500,00 | Despesas R$ 52.785,00 | Saldo Acumulado R$ 30.215,00\n' +
    '• Design Dark Mode inspirado em Power BI sem uso de macros VBA.';

  const done = () => showToast('Resumo copiado para a área de transferência!', 3200);

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summaryText).then(done).catch(() => legacyCopy(summaryText, done));
  } else {
    legacyCopy(summaryText, done);
  }
}

function legacyCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  cb();
}

// =========================================================================
// 9. INICIALIZAÇÃO
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initCharts();
  initSelectors();
  updateDashboard(0, 11);
  selectTab('dashboard');
  renderMonthlyTable();
});