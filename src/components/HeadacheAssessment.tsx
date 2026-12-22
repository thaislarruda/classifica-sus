
import { useState, type FormEvent } from 'react'
import {
  classifyPatient,
  validateAnswers,
  type ClassificationResult,
} from '../utils/classification'
import type { FlowAnswers } from '../data/protocols'

export default function HeadacheAssessment({
  onBack,
  onIntegration,
}: {
  onBack: () => void
  onIntegration: (result: ClassificationResult) => void
}) {
  const [result, setResult] = useState<ClassificationResult | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [painScoreInput, setPainScoreInput] = useState<number | ''>('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)

    const number = (name: string): number | undefined => {
      const value = form.get(name)
      return value === null || value === '' ? undefined : Number(value)
    }

    const checked = (name: string) => form.get(name) === 'on'
    const suddenOrProgressiveAnswer = form.get('suddenOrProgressiveSeverePain')

    const answers: FlowAnswers = {
      assessmentConfirmed: checked('assessmentConfirmed'),
      apnea: checked('apnea'),
      ineffectiveBreathing: checked('ineffectiveBreathing'),
      shockSigns: checked('shockSigns'),
      alteredConsciousness: checked('alteredConsciousness'),

      systolicBP: number('systolicBP'),
      diastolicBP: number('diastolicBP'),
      temperature: number('temperature'),
      painScore: number('painScore'),

      hypertensionSymptoms: checked('hypertensionSymptoms'),
      suddenOrProgressiveSeverePain:
        suddenOrProgressiveAnswer === null
          ? undefined
          : suddenOrProgressiveAnswer === 'true',

      severeBalanceDisorder: checked('severeBalanceDisorder'),
      tinnitus: checked('tinnitus'),
      visionLoss: checked('visionLoss'),
      meningism: checked('meningism'),

      acuteOrPersistentNauseaVomiting: checked(
        'acuteOrPersistentNauseaVomiting'
      ),
      nauseaVomiting: checked('nauseaVomiting'),
    }

    const validationErrors = validateAnswers('cefaleia-tontura', answers)

    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    setErrors([])
    setResult(classifyPatient('cefaleia-tontura', answers))
  }

  return (
    <section className="selected-flow">
      <button className="back-link" type="button" onClick={onBack}>
        ← Voltar aos fluxogramas
      </button>

      <div className="selected-flow-card">
        <span className="welcome-label">FLUXOGRAMA 03</span>

        <h2>Dor de cabeça, tontura e vertigem</h2>

        <p>
          Preencha os dados da avaliação e assinale os sinais e sintomas
          identificados durante o atendimento.
        </p>

        <div className="flow-reference">
          Referência: Manual de Acolhimento e Classificação de Risco em
          Obstetrícia, Ministério da Saúde, 2018 — página 40.
        </div>

        <form className="assessment-form" onSubmit={handleSubmit}>
          <h3>1. Avaliação inicial</h3>

          <div className="assessment-fields">
            <label>
              Intensidade da dor (0 a 10)
              <input
                type="number"
                name="painScore"
                min="0"
                max="10"
                step="1"
                placeholder="Ex.: 8"
                value={painScoreInput}
                onChange={event => {
                  const value = event.target.value
                  setPainScoreInput(value === '' ? '' : Number(value))
                }}
              />
            </label>

            <label>
              Pressão arterial sistólica (mmHg)
              <input
                type="number"
                name="systolicBP"
                min="1"
                placeholder="Ex.: 120"
              />
            </label>

            <label>
              Pressão arterial diastólica (mmHg)
              <input
                type="number"
                name="diastolicBP"
                min="1"
                placeholder="Ex.: 80"
              />
            </label>

            <label>
              Temperatura (°C)
              <input
                type="number"
                name="temperature"
                min="25"
                max="45"
                step="0.1"
                placeholder="Ex.: 36.5"
              />
            </label>
          </div>

          <h3>2. Sinais de emergência</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="apnea" />
              Apneia
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="ineffectiveBreathing" />
              Padrão respiratório ineficaz
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="shockSigns" />
              Sinais de choque
            </label>
          </div>

          <h3>3. Sinais de alerta</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="alteredConsciousness" />
              Alteração de consciência ou estado mental
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="hypertensionSymptoms" />
              Pressão arterial elevada associada a dor de cabeça, dor de estômago ou alterações visuais
            </label>


            <label className="assessment-check">
              <input type="checkbox" name="severeBalanceDisorder" />
              Distúrbios de equilíbrio
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="tinnitus" />
              Zumbidos
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="visionLoss" />
              Perda da visão
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="meningism" />
              Sinais de meningismo
            </label>
          </div>

          {painScoreInput !== '' && painScoreInput >= 7 && (
            <div className="assessment-question" role="group" aria-labelledby="severe-pain-question">
              <h3 id="severe-pain-question">
                A dor intensa teve início abrupto ou apresenta evolução progressiva?
              </h3>
              <p>Esta informação é necessária para avaliar o descritor de dor intensa do protocolo.</p>
              <div className="assessment-checks">
                <label className="assessment-check">
                  <input
                    type="radio"
                    name="suddenOrProgressiveSeverePain"
                    value="true"
                  />
                  Sim
                </label>
                <label className="assessment-check">
                  <input
                    type="radio"
                    name="suddenOrProgressiveSeverePain"
                    value="false"
                  />
                  Não
                </label>
              </div>
            </div>
          )}

          <h3>4. Outros sintomas associados</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input
                type="checkbox"
                name="acuteOrPersistentNauseaVomiting"
              />
              Náuseas e vômitos de início agudo ou persistentes
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="nauseaVomiting" />
              Relato de náuseas e vômitos
            </label>
          </div>

          <div className="assessment-confirmation">
            <label className="assessment-check">
              <input type="checkbox" name="assessmentConfirmed" required />
              Confirmo que avaliei todos os sinais e sintomas apresentados neste
              formulário. Os itens não assinalados foram avaliados e estão ausentes.
            </label>
          </div>

          {errors.length > 0 && (
            <div className="assessment-errors" role="alert">
              <strong>Verifique os dados informados:</strong>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <button className="access-button assessment-submit" type="submit">
            Avaliar critérios <span>→</span>
          </button>
        </form>

        {result && (
          <div
            className={`assessment-result result-${result.color}`}
            aria-live="polite"
          >
            <span className="welcome-label">RESULTADO</span>

            <h3>Prioridade: {result.label}</h3>

            <strong>{result.waitTime}</strong>

            <p>{result.description}</p>

            {result.criteriaIdentified.length > 0 ? (
              <>
                <strong>Critérios identificados:</strong>
                <ul>
                  {result.criteriaIdentified.map(criterion => (
                    <li key={criterion.id}>{criterion.description}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>
                Nenhum descritor de prioridade foi identificado pelas
                respostas. O resultado azul não representa autorização de
                alta ou dispensa de avaliação profissional.
              </p>
            )}

            <p className="assessment-disclaimer">
              
            </p>
            <div className="result-actions">
              <button
                className="access-button"
                type="button"
                onClick={() => onIntegration(result)}
              >
                Cadastrar paciente no sistema <span>→</span>
              </button>
              <button
                className="outline-button result-new-button"
                type="button"
                onClick={onBack}
              >
                Nova classificação
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
