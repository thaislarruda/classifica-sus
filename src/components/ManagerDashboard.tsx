import { useState } from 'react'

type ManagerSection = 'home' | 'training' | 'protocols' | 'indicators'

const hourly = [
  { label: '00–02', value: 8 }, { label: '02–04', value: 5 },
  { label: '04–06', value: 7 }, { label: '06–08', value: 14 },
  { label: '08–10', value: 24 }, { label: '10–12', value: 31 },
  { label: '12–14', value: 27 }, { label: '14–16', value: 35 },
  { label: '16–18', value: 32 }, { label: '18–20', value: 28 },
  { label: '20–22', value: 18 }, { label: '22–00', value: 11 },
]

const protocols = [
  { title: 'Acolhimento e classificação de risco em obstetrícia', detail: 'Manual de referência do Ministério da Saúde (2018). Consulta aos fluxogramas, sinais de alerta, critérios de prioridade e tempos de atendimento previstos.' },
  { title: 'Protocolo institucional de classificação de risco', detail: 'Área demonstrativa para reunir versão aprovada, responsáveis técnicos, data de revisão, critérios locais e orientações operacionais da instituição.' },
  { title: 'Fluxos de encaminhamento e escalonamento', detail: 'Orientações para comunicação entre acolhimento, equipe assistencial, emergência obstétrica, regulação interna e demais pontos de atenção.' },
  { title: 'Segurança do paciente e registro assistencial', detail: 'Consulta a orientações institucionais sobre identificação, registro da avaliação, comunicação de risco e continuidade do cuidado.' },
]

export default function ManagerDashboard() {
  const [section, setSection] = useState<ManagerSection>('home')
  const [expandedProtocol, setExpandedProtocol] = useState(0)

  const goHome = () => setSection('home')
  const titles: Record<ManagerSection, string> = {
    home: 'Gestão institucional', training: 'Treinamentos e capacitações',
    protocols: 'Protocolos institucionais', indicators: 'Indicadores e gestão assistencial',
  }

  return (
    <section className="manager-content">
      <div className="manager-heading-row">
        <div>
          <div className="welcome-label">MATERNIDADE VIDA PLENA · AMBIENTE INSTITUCIONAL</div>
          <h1>{titles[section]}</h1>
          <p className="dashboard-description">Área de apoio à gestão da classificação de risco e à organização do serviço.</p>
        </div>
        {section !== 'home' && <button className="outline-button" onClick={goHome}>← Painel do gestor</button>}
      </div>

      {section === 'home' && <>
        <div className="manager-summary">
          <div><span>Instituição</span><strong>Maternidade Vida Plena</strong></div>
          <div><span>Equipe cadastrada</span><strong>48 profissionais</strong></div>
          <div><span>Capacitações no período</span><strong>6 atividades</strong></div>
        </div>
        <div className="dashboard-grid manager-grid">
          <button className="feature-card manager-feature" onClick={() => setSection('training')}>
            <div className="feature-icon">01</div><h2>Treinamentos e capacitações</h2>
            <p>Organize ações educativas, acompanhe participação e evolução da equipe.</p><span>Acessar módulo →</span>
          </button>
          <button className="feature-card manager-feature" onClick={() => setSection('protocols')}>
            <div className="feature-icon">02</div><h2>Protocolos institucionais</h2>
            <p>Consulte referências, fluxos assistenciais, critérios e orientações locais.</p><span>Acessar módulo →</span>
          </button>
          <button className="feature-card manager-feature" onClick={() => setSection('indicators')}>
            <div className="feature-icon">03</div><h2>Indicadores e gestão assistencial</h2>
            <p>Explore o perfil de atendimentos, horários de pico e informações para planejamento.</p><span>Acessar módulo →</span>
          </button>
        </div>
        <div className="demo-warning">Ambiente demonstrativo: instituição, profissionais e indicadores são fictícios. Os dados não são armazenados nem representam informações assistenciais reais.</div>
      </>}

      {section === 'training' && <>
        <div className="manager-kpis">
          <article><span>Capacitações realizadas</span><strong>06</strong><small>Período demonstrativo</small></article>
          <article><span>Profissionais participantes</span><strong>42</strong><small>De 48 profissionais</small></article>
          <article><span>Adesão da equipe</span><strong>87,5%</strong><small>Participação acumulada</small></article>
        </div>
        <div className="manager-panel">
          <div className="panel-heading"><div><h2>Plano de capacitação</h2><p>Agenda e acompanhamento das atividades educativas.</p></div><span className="demo-tag">DADOS FICTÍCIOS</span></div>
          {[
            ['Acolhimento e classificação de risco obstétrico','Concluída','32 de 36 participantes','100%'],
            ['Identificação de sinais de alerta','Concluída','28 de 30 participantes','100%'],
            ['Registro e comunicação da prioridade','Em andamento','18 de 24 participantes','75%'],
            ['Segurança do paciente na emergência obstétrica','Planejada','—','0%'],
          ].map((item) => <div className="training-row" key={item[0]}><div><strong>{item[0]}</strong><small>{item[2]}</small></div><div className="training-status"><span className={item[1] === 'Concluída' ? 'status-done' : 'status-pending'}>{item[1]}</span><div className="mini-track"><i style={{ width: item[3] }} /></div></div></div>)}
        </div>
        <div className="manager-panel"><h2>Indicadores de aprendizagem</h2><p>O módulo poderá apoiar o acompanhamento de participação, conclusão, avaliação de aprendizagem e necessidades de reciclagem.</p><div className="manager-note">Nesta versão, os registros são ilustrativos. Não há cadastro individual nem emissão de certificados.</div></div>
      </>}

      {section === 'protocols' && <>
        <div className="manager-panel"><div className="panel-heading"><div><h2>Biblioteca de protocolos e referências</h2><p>Área de consulta para apoiar a padronização da assistência.</p></div><span className="demo-tag">CONTEÚDO DEMONSTRATIVO</span></div>
          {protocols.map((protocol, index) => <div className="protocol-item" key={protocol.title}><button onClick={() => setExpandedProtocol(expandedProtocol === index ? -1 : index)}><span><small>REFERÊNCIA {String(index + 1).padStart(2, '0')}</small><strong>{protocol.title}</strong></span><b>{expandedProtocol === index ? '−' : '+'}</b></button>{expandedProtocol === index && <p>{protocol.detail}</p>}</div>)}
        </div>
        <div className="manager-note">A biblioteca representa uma estrutura de consulta. A inclusão, aprovação, versionamento e publicação de documentos institucionais dependeriam de governança e validação dos responsáveis técnicos.</div>
      </>}

      {section === 'indicators' && <>
        <div className="manager-filter-line"><span>Período de referência: últimos 30 dias</span><span className="demo-tag">BASE FICTÍCIA · 284 ATENDIMENTOS</span></div>
        <div className="manager-kpis">
          <article><span>Atendimentos classificados</span><strong>284</strong><small>Volume do período</small></article>
          <article><span>Prioridade alta</span><strong>22%</strong><small>Vermelho e laranja</small></article>
          <article><span>Tempo médio até avaliação</span><strong>18 min</strong><small>Valor ilustrativo</small></article>
          <article><span>Ocupação de leitos obstétricos</span><strong>82%</strong><small>Visão demonstrativa</small></article>
        </div>
        <div className="manager-chart-grid">
          <div className="manager-panel"><h2>Perfil de atendimento</h2><p>Distribuição fictícia por principal queixa.</p>
            {[['Dor abdominal / contrações', 38], ['Sangramento vaginal', 24], ['Dor de cabeça / tontura', 21], ['Sintomas respiratórios', 17]].map(([name, value]) => <div className="horizontal-bar" key={name as string}><div><span>{name}</span><strong>{value}%</strong></div><div className="bar-track"><i style={{ width: `${value}%` }} /></div></div>)}
          </div>
          <div className="manager-panel"><h2>Distribuição por prioridade</h2><p>Classificações por cor no período.</p>
            {[['Vermelho', 8, 'priority-red'], ['Laranja', 14, 'priority-orange'], ['Amarelo', 39, 'priority-yellow'], ['Verde', 31, 'priority-green'], ['Azul', 8, 'priority-blue']].map(([name, value, color]) => <div className="priority-row" key={name as string}><span className={`priority-dot ${color}`} /> <span>{name}</span><strong>{value}%</strong></div>)}
          </div>
        </div>
        <div className="manager-panel"><h2>Chegadas por faixa horária</h2><p>Volume de chegadas ao longo do dia. O padrão ajuda a identificar horários de maior demanda.</p><div className="hour-chart">{hourly.map((item) => <div className="hour-column" key={item.label}><div className="hour-bar-wrap"><i style={{ height: `${item.value / 35 * 100}%` }} /></div><small>{item.label}</small><b>{item.value}</b></div>)}</div><div className="manager-insight"><strong>Ponto de atenção</strong><span>Maior concentração demonstrativa entre 10h e 18h. A análise por turno pode apoiar o planejamento de escala e a distribuição de profissionais.</span></div></div>
        <div className="manager-chart-grid">
          <div className="manager-panel"><h2>Gestão de leitos e interface com o NIR</h2><p>Exemplo de informações que poderiam apoiar a regulação interna.</p><div className="bed-metrics"><div><span>Leitos obstétricos</span><strong>22</strong></div><div><span>Ocupados</span><strong>18</strong></div><div><span>Disponíveis</span><strong>04</strong></div></div><div className="bar-track bed-track"><i style={{ width: '82%' }} /></div><small className="panel-footnote">Taxa de ocupação ilustrativa: 82%.</small></div>
          <div className="manager-panel"><h2>Aplicações gerenciais possíveis</h2><ul className="manager-bullets"><li>Dimensionamento de equipe conforme demanda por horário e turno.</li><li>Monitoramento dos tempos entre chegada, classificação e avaliação.</li><li>Identificação de períodos de maior pressão assistencial.</li><li>Apoio à comunicação com o NIR e ao planejamento de leitos.</li></ul></div>
        </div>
        <div className="manager-note">Os indicadores apresentados são exemplos fictícios. Tempos assistenciais, ocupação e recomendações de dimensionamento só poderão ser calculados com dados reais, critérios institucionais e integração validada com os sistemas hospitalares e o NIR.</div>
      </>}
    </section>
  )
}
