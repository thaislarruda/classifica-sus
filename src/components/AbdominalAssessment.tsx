
import { useState, type FormEvent } from 'react'
import {
  classifyPatient,
  validateAnswers,
  type ClassificationResult,
} from '../utils/classification'
import type { FlowAnswers } from '../data/protocols'

export default function AbdominalAssessment({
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
      painScore: number('painScore'),
      systolicBP: number('systolicBP'),
      diastolicBP: number('diastolicBP'),
      temperature: number('temperature'),
      gestationalAgeWeeks: number('gestationalAgeWeeks'),
      hasContractions: checked('hasContractions'),

      contractionsIntervalMinutes: checked('hasContractions')
        ? number('contractionsIntervalMinutes')
        : undefined,

      expulsiveLabor: checked('expulsiveLabor'),
      cordProlapse: checked('cordProlapse'),
      fetalPartsVisible: checked('fetalPartsVisible'),
      shockSigns: checked('shockSigns'),

      uterineHypertonia: checked('uterineHypertonia'),
      intenseBleeding: checked('intenseBleeding'),
      moderateBleeding: checked('moderateBleeding'),
      thickGreenFluid: checked('thickGreenFluid'),
      fluidLossSmallAmount: checked('fluidLossSmallAmount'),

      sickleCellDisease: checked('sickleCellDisease'),
      hiv: checked('hiv'),
      immediatePostpartum: checked('immediatePostpartum'),

      absentFetalMovement: checked('absentFetalMovement'),
      physicalOrSexualViolence: checked('physicalOrSexualViolence'),
      referralNotUrgent: checked('referralNotUrgent'),

      hypertensionSymptoms: checked('hypertensionSymptoms'),
    }

    const validationErrors = validateAnswers('dor-abdominal', answers)

    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    setErrors([])
    setResult(classifyPatient('dor-abdominal', answers))
  }

  const colorClass = result ? `result-${result.color}` : ''

  return (
    <section className="selected-flow">
      <button className="back-link" type="button" onClick={onBack}>
        ← Voltar aos fluxogramas
      </button>

      <div className="selected-flow-card">
        <span className="welcome-label">FLUXOGRAMA 02</span>
        <h2>Dor abdominal, lombar e contrações uterinas</h2>

        <p>
          Preencha os dados da avaliação e assinale os critérios identificados.
          Os campos devem ser respondidos conforme avaliação profissional.
        </p>

        <div className="flow-reference">
          Referência: Manual de Acolhimento e Classificação de Risco em
          Obstetrícia, Ministério da Saúde, 2018 — página 39.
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

                defaultValue=""
                placeholder="Ex.: 8"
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

            <label>
              Idade gestacional (semanas)
              <input
                type="number"
                name="gestationalAgeWeeks"
                min="0"
                max="45"
                placeholder="Ex.: 32"
              />
            </label>
          </div>

          <h3>2. Contrações uterinas</h3>

          <label className="assessment-check">
            <input type="checkbox" name="hasContractions" />
            A gestante apresenta contrações uterinas?
          </label>

          <label>
            Intervalo entre as contrações (minutos)
            <input
              type="number"
              name="contractionsIntervalMinutes"
              min="0"
              step="0.5"
              placeholder="Preencha se houver contrações"
            />
          </label>

          <h3>3. Sinais de alerta</h3>

          <p className="assessment-help">
            Assinale somente os achados identificados durante a avaliação.
          </p>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="expulsiveLabor" />
              Trabalho de parto em período expulsivo
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="cordProlapse" />
              Prolapso de cordão umbilical
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="fetalPartsVisible" />
              Exteriorização de partes fetais
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="shockSigns" />
              Sinais de choque identificados na avaliação
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="uterineHypertonia" />
              Hipertonia uterina
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="intenseBleeding" />
              Sangramento genital intenso
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="moderateBleeding" />
              Sangramento moderado
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="thickGreenFluid" />
              Perda de líquido espesso esverdeado
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="fluidLossSmallAmount" />
              Perda de líquido em pequena quantidade
            </label>
          </div>

          <h3>4. Fatores associados</h3>

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="sickleCellDisease" />
              Doença falciforme
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="hiv" />
              HIV durante o trabalho de parto
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="immediatePostpartum" />
              Pós-parto imediato
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="absentFetalMovement" />
              Ausência de movimentos fetais
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="physicalOrSexualViolence" />
              Situação de violência física ou sexual
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="referralNotUrgent" />
              Encaminhamento de outra unidade sem situação de urgência identificada
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="hypertensionSymptoms" />
              PA elevada associada a dor de cabeça, dor de estômago ou alterações visuais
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
          <div className={`assessment-result ${colorClass}`} aria-live="polite">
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
                Nenhum descritor de prioridade superior foi assinalado nas
                respostas. A classificação azul não representa autorização de alta
                ou dispensa de avaliação profissional.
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
