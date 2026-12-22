
import { useState, type FormEvent } from 'react'
import {
  classifyPatient,
  validateAnswers,
  type ClassificationResult,
} from '../utils/classification'
import type { FlowAnswers } from '../data/protocols'

export default function RespiratoryAssessment({
  onBack,
  onIntegration,
}: {
  onBack: () => void
  onIntegration: (result: ClassificationResult) => void
}) {
  const [result, setResult] = useState<ClassificationResult | null>(null)
  const [errors, setErrors] = useState<string[]>([])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)

    const number = (name: string): number | undefined => {
      const value = form.get(name)
      return value === null || value === '' ? undefined : Number(value)
    }

    const checked = (name: string) => form.get(name) === 'on'

    const answers: FlowAnswers = {
      assessmentConfirmed: checked('assessmentConfirmed'),
      spo2: number('spo2'),
      systolicBP: number('systolicBP'),
      diastolicBP: number('diastolicBP'),
      temperature: number('temperature'),

      shockSigns: checked('shockSigns'),
      stridor: checked('stridor'),
      ineffectiveBreathing: checked('ineffectiveBreathing'),
      hypertensionSymptoms: checked('hypertensionSymptoms'),
      acuteOnsetAfterTrauma: checked('acuteOnsetAfterTrauma'),
      sickleCellDisease: checked('sickleCellDisease'),

      moderateDyspnea: checked('moderateDyspnea'),
      unilateralLegEdema: checked('unilateralLegEdema'),
      calfPain: checked('calfPain'),
      moderateChestPain: checked('moderateChestPain'),
      soreThroatWithPlaques: checked('soreThroatWithPlaques'),

      nasalObstruction: checked('nasalObstruction'),
      yellowNasalSecretion: checked('yellowNasalSecretion'),
      soreThroatWithoutOtherChanges: checked(
        'soreThroatWithoutOtherChanges'
      ),
      persistentProductiveCough: checked('persistentProductiveCough'),
    }

    const validationErrors = validateAnswers('falta-de-ar', answers)

    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    setErrors([])
    setResult(classifyPatient('falta-de-ar', answers))
  }

  return (
    <section className="selected-flow">
      <button className="back-link" type="button" onClick={onBack}>
        ← Voltar aos fluxogramas
      </button>

      <div className="selected-flow-card">
        <span className="welcome-label">FLUXOGRAMA 04</span>

        <h2>Falta de ar e sintomas respiratórios</h2>

        <p>
          Preencha os dados da avaliação e assinale os sinais e sintomas
          identificados durante o atendimento.
        </p>

        <div className="flow-reference">
          Referência: Manual de Acolhimento e Classificação de Risco em
          Obstetrícia, Ministério da Saúde, 2018 — página 41.
        </div>

        <form className="assessment-form" onSubmit={handleSubmit}>
          <h3>1. Sinais vitais</h3>

          <div className="assessment-fields">
            <label>
              Saturação de oxigênio (SpO₂ %)
              <input
                type="number"
                name="spo2"
                min="0"
                max="100"
                step="1"
                placeholder="Ex.: 98"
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
              <input type="checkbox" name="shockSigns" />
              Sinais de choque
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="stridor" />
              Estridor laríngeo
            </label>
          </div>

          <h3>3. Sinais de alerta</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="ineffectiveBreathing" />
              Padrão respiratório ineficaz
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="hypertensionSymptoms" />
              Pressão arterial elevada associada a dor de cabeça, dor de estômago ou alterações visuais
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="acuteOnsetAfterTrauma" />
              Início agudo após trauma
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="sickleCellDisease" />
              Doença falciforme
            </label>
          </div>

          <h3>4. Condições associadas</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="moderateDyspnea" />
              Dispneia moderada, conseguindo falar frases mais longas
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="unilateralLegEdema" />
              Edema unilateral de membros inferiores
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="calfPain" />
              Dor em panturrilha
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="moderateChestPain" />
              Dor torácica moderada
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="soreThroatWithPlaques" />
              Dor de garganta com placas
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="nasalObstruction" />
              Obstrução nasal
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="yellowNasalSecretion" />
              Secreção nasal amarelada
            </label>

            <label className="assessment-check">
              <input
                type="checkbox"
                name="soreThroatWithoutOtherChanges"
              />
              Dor de garganta sem outras alterações
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="persistentProductiveCough" />
              Tosse produtiva e persistente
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
