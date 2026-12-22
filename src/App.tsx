
import { useState } from 'react'
import './App.css'
import type { ClassificationResult } from './utils/classification'

import AbdominalAssessment from './components/AbdominalAssessment'
import BleedingAssessment from './components/BleedingAssessment'
import HeadacheAssessment from './components/HeadacheAssessment'
import RespiratoryAssessment from './components/RespiratoryAssessment'
import ManagerDashboard from './components/ManagerDashboard'

type Profile = 'gestor' | 'enfermeiro'

type Complaint = {
  id: string
  number: string
  title: string
  description: string
  detail: string
  symbol: string
}

const complaints: Complaint[] = [
  {
    id: 'dor-abdominal',
    number: '01',
    title: 'Dor abdominal',
    description: 'Dor lombar e contrações uterinas',
    detail:
      'Fluxograma 2 do Manual de Acolhimento e Classificação de Risco em Obstetrícia.',
    symbol: '＋',
  },
  {
    id: 'sangramento',
    number: '02',
    title: 'Sangramento vaginal',
    description: 'Perda de sangue via vaginal',
    detail:
      'Fluxograma 8 do Manual de Acolhimento e Classificação de Risco em Obstetrícia.',
    symbol: '◉',
  },
  {
    id: 'dor-cabeca',
    number: '03',
    title: 'Dor de cabeça',
    description: 'Dor de cabeça, tontura e vertigem',
    detail:
      'Fluxograma 3 do Manual de Acolhimento e Classificação de Risco em Obstetrícia.',
    symbol: '✳',
  },
  {
    id: 'falta-ar',
    number: '04',
    title: 'Falta de ar',
    description: 'Falta de ar e sintomas respiratórios',
    detail:
      'Fluxograma 4 do Manual de Acolhimento e Classificação de Risco em Obstetrícia.',
    symbol: '⌁',
  },
]

function App() {
  const [profile, setProfile] = useState<Profile>('enfermeiro')
  const [entered, setEntered] = useState(false)
  const [selectedComplaint, setSelectedComplaint] =
    useState<Complaint | null>(null)
  const [integrationResult, setIntegrationResult] =
    useState<ClassificationResult | null>(null)
  const [integrationSent, setIntegrationSent] = useState(false)

  const enterDemo = () => {
    setSelectedComplaint(null)
    setIntegrationResult(null)
    setIntegrationSent(false)
    setEntered(true)
  }

  const leaveDemo = () => {
    setEntered(false)
    setSelectedComplaint(null)
    setIntegrationResult(null)
    setIntegrationSent(false)
  }

  if (entered) {
    return (
      <main className="dashboard-page">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">CS</div>
            <div>
              <strong>Classifica SUS</strong>
              <span>Plataforma de apoio à classificação de risco</span>
            </div>
          </div>

          <button className="outline-button" onClick={leaveDemo}>
            Sair
          </button>
        </header>

        {profile === 'gestor' ? (
          <ManagerDashboard />
        ) : (
          <section className="clinical-content">
            <div className="clinical-heading">
              <div>
                <div className="welcome-label">MÓDULO DO ENFERMEIRO</div>
                <h1>Classificação de risco obstétrico</h1>
                <p>
                  Consulte os fluxogramas e siga os critérios clínicos do
                  protocolo para orientar sua avaliação.
                </p>
              </div>

              <div className="protocol-reference">
                <span>PROTOCOLO DE REFERÊNCIA</span>
                <strong>Ministério da Saúde</strong>
                <small>
                  Manual de Acolhimento e Classificação de Risco em Obstetrícia
                  · 2018
                </small>
              </div>
            </div>

            {integrationResult ? (
              <section className="selected-flow">
                <button
                  className="back-link"
                  type="button"
                  onClick={() => {
                    setIntegrationResult(null)
                    setIntegrationSent(false)
                    setSelectedComplaint(null)
                  }}
                >
                  ← Voltar aos fluxogramas
                </button>

                <div className="selected-flow-card integration-card">
                  <span className="welcome-label"></span>
                  <h2>Integração com o sistema hospitalar</h2>
                  <p>Visualização do resultado e dos dados necessários para continuidade do atendimento na instituição.</p>

                  <div className="integration-warning">
                    <strong>Ambiente de demonstração</strong>
                    <span>Esta etapa não realiza conexão, transmissão ou gravação de informações em um sistema hospitalar.</span>
                  </div>

                  <div className="integration-summary">
                    <h3>Resultado da classificação</h3>
                    <div className="integration-data-row">
                      <span>Fluxograma</span>
                      <strong>{integrationResult.flowTitle}</strong>
                    </div>
                    <div className="integration-data-row">
                      <span>Prioridade</span>
                      <strong className={`integration-priority result-${integrationResult.color}`}>
                        {integrationResult.label}
                      </strong>
                    </div>
                    <div className="integration-data-row">
                      <span>Tempo previsto</span>
                      <strong>{integrationResult.waitTime}</strong>
                    </div>
                    <div className="integration-data-row">
                      <span>Data/hora da avaliação</span>
                      <strong>{integrationResult.evaluatedAt}</strong>
                    </div>
                  </div>

                  <div className="integration-summary">
                    <h3>Cadastro paciente</h3>
                    <div className="assessment-fields">
                      <label>
                        Nome do paciente
                        <input value="Paciente Exemplo" readOnly />
                      </label>
                      <label>
                        Identificador de atendimento
                        <input value="ATD-DEMO-000123" readOnly />
                      </label>
                      <label>
                        Unidade de atendimento
                        <input value="Maternidade Vida Plena" readOnly />
                      </label>
                      <label>
                        Sistema de destino
                        <input value="ERP / Prontuário hospitalar" readOnly />
                      </label>
                    </div>
                  </div>

                  {integrationSent ? (
                    <div className="integration-success" role="status">
                      <strong>Etapa demonstrativa concluída.</strong>
                      <span>Nenhum dado foi transmitido ou armazenado.</span>
                    </div>
                  ) : (
                    <button
                      className="access-button assessment-submit"
                      type="button"
                      onClick={() => setIntegrationSent(true)}
                    >
                      Envio ao sistema hospitalar <span>→</span>
                    </button>
                  )}

                  <button
                    className="outline-button result-new-button"
                    type="button"
                    onClick={() => {
                      setIntegrationResult(null)
                      setIntegrationSent(false)
                      setSelectedComplaint(null)
                    }}
                  >
                    Iniciar nova classificação
                  </button>
                </div>
              </section>
            ) : !selectedComplaint ? (
              <>
                <div className="complaint-section-heading">
                  <div>
                    <h2>Qual é a principal queixa apresentada?</h2>
                    <p>
                      Selecione o fluxograma correspondente para iniciar a
                      consulta.
                    </p>
                  </div>

                  <span className="flow-count">
                    04 fluxogramas disponíveis
                  </span>
                </div>

                <div className="complaint-grid">
                  {complaints.map((complaint) => (
                    <button
                      className="complaint-card"
                      key={complaint.id}
                      onClick={() => setSelectedComplaint(complaint)}
                      type="button"
                    >
                      <div className="complaint-card-top">
                        <span className="complaint-symbol">
                          {complaint.symbol}
                        </span>
                        <span className="complaint-number">
                          {complaint.number}
                        </span>
                      </div>

                      <h3>{complaint.title}</h3>
                      <p>{complaint.description}</p>

                      <span className="complaint-link">
                        Consultar critérios <span>→</span>
                      </span>
                    </button>
                  ))}
                </div>

                <div className="offline-notice">
                  <span className="offline-indicator" />
                  <div>
                    <strong>Consulta disponível no dispositivo</strong>
                    <p>
                      A versão está sendo preparada para permitir acesso aos
                      protocolos mesmo sem conexão com a internet.
                    </p>
                  </div>
                </div>
              </>
            ) : selectedComplaint.id === 'dor-abdominal' ? (
              <AbdominalAssessment
                onBack={() => setSelectedComplaint(null)}
                onIntegration={(result) => {
                  setIntegrationResult(result)
                  setIntegrationSent(false)
                }}
              />
            ) : selectedComplaint.id === 'sangramento' ? (
              <BleedingAssessment
                onBack={() => setSelectedComplaint(null)}
                onIntegration={(result) => {
                  setIntegrationResult(result)
                  setIntegrationSent(false)
                }}
              />
            ) : selectedComplaint.id === 'dor-cabeca' ? (
              <HeadacheAssessment
                onBack={() => setSelectedComplaint(null)}
                onIntegration={(result) => {
                  setIntegrationResult(result)
                  setIntegrationSent(false)
                }}
              />
            ) : selectedComplaint.id === 'falta-ar' ? (
              <RespiratoryAssessment
                onBack={() => setSelectedComplaint(null)}
                onIntegration={(result) => {
                  setIntegrationResult(result)
                  setIntegrationSent(false)
                }}
              />
            ) : (
              <section className="selected-flow">
                <button
                  className="back-link"
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                >
                  ← Voltar aos fluxogramas
                </button>

                <div className="selected-flow-card">
                  <span className="welcome-label">
                    FLUXOGRAMA {selectedComplaint.number}
                  </span>

                  <h2>{selectedComplaint.title}</h2>
                  <p>{selectedComplaint.description}</p>

                  <div className="flow-reference">
                    {selectedComplaint.detail}
                  </div>

                  <div className="flow-development">
                    <strong>Fluxo em implementação</strong>
                    <p>
                      Este fluxo será integrado à avaliação guiada na próxima
                      etapa.
                    </p>
                  </div>
                </div>
              </section>
            )}

            <div className="clinical-footer">
              <strong>Classifica SUS</strong>
              <span>
                Ferramenta de apoio à decisão. Não substitui a avaliação
                profissional e o protocolo institucional aprovado.
              </span>
            </div>
          </section>
        )}
      </main>
    )
  }

  return (
    <main className="login-page">
      <section className="hero-panel">
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-message">
            <h1>
              Acolher com cuidado.
              <br />
              Classificar com segurança.
            </h1>

            <h2>A enfermagem no centro do cuidado à gestante.</h2>

            <p>
              Tecnologia e conhecimento clínico a serviço do SUS, apoiando
              decisões seguras e um atendimento oportuno para cada mulher.
            </p>
          </div>
        </div>
      </section>

      <section className="access-panel">
        <div className="access-content">
          <div className="mobile-brand brand">
            <div className="brand-mark">CS</div>
            <div>
              <strong>Classifica SUS</strong>
              <span>ACOLHIMENTO E CLASSIFICAÇÃO DE RISCO</span>
            </div>
          </div>

          <div className="access-heading">
            <span className="welcome-label">ACESSO À PLATAFORMA</span>
            <h2>Bem-vindo ao Classifica SUS</h2>
            <p>Selecione seu perfil para continuar.</p>
          </div>

          <div className="profile-label">COMO VOCÊ VAI ACESSAR?</div>

          <div className="profile-options">
            <button
              className={`profile-option ${
                profile === 'gestor' ? 'selected' : ''
              }`}
              onClick={() => setProfile('gestor')}
              type="button"
            >
              <span className="profile-symbol">G</span>
              <span className="profile-text">
                <strong>Gestor</strong>
                <small>Gestão institucional</small>
              </span>
              <span className="radio-indicator" />
            </button>

            <button
              className={`profile-option ${
                profile === 'enfermeiro' ? 'selected' : ''
              }`}
              onClick={() => setProfile('enfermeiro')}
              type="button"
            >
              <span className="profile-symbol">E</span>
              <span className="profile-text">
                <strong>Enfermeiro</strong>
                <small>Classificação e aprendizagem</small>
              </span>
              <span className="radio-indicator" />
            </button>
          </div>

          <div className="access-divider">
            <span>ACESSO INSTITUCIONAL</span>
          </div>

          <form
            className="access-form"
            onSubmit={(event) => {
              event.preventDefault()
              enterDemo()
            }}
          >
            <label htmlFor="email">E-mail institucional</label>
            <input
              id="email"
              type="email"
              placeholder="seu.email@instituicao.gov.br"
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              placeholder="Digite sua senha"
              required
            />

            <button className="access-button" type="submit">
              Acessar plataforma <span>→</span>
            </button>
          </form>

          <button
            className="demo-button"
            onClick={enterDemo}
            type="button"
          >
            Entrar na demonstração sem cadastro
          </button>

          <p className="access-note">
            
          </p>

          <div className="access-legal">
            <span>Classifica SUS • MVP</span>
            <span>Versão 0.1</span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
