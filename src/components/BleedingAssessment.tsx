
import { useState, type FormEvent } from 'react'
import {
  classifyPatient,
  validateAnswers,
  type ClassificationResult,
} from '../utils/classification'
import type { FlowAnswers } from '../data/protocols'

type BleedingLevel =
  | ''
  | 'exsanguinante'
  | 'intenso'
  | 'moderado'
  | 'leve'

export default function BleedingAssessment({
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
    const bleedingLevel = form.get('bleedingLevel') as BleedingLevel

    const answers: FlowAnswers = {
      assessmentConfirmed: checked('assessmentConfirmed'),
      unresponsive: checked('unresponsive'),
      shockSigns: checked('shockSigns'),
      exsanguinatingHemorrhage: bleedingLevel === 'exsanguinante',
      intenseBleeding: bleedingLevel === 'intenso',
      moderateBleeding: bleedingLevel === 'moderado',
      lightBleeding: bleedingLevel === 'leve',

      expulsiveLabor: checked('expulsiveLabor'),
      fetalPartsVisible: checked('fetalPartsVisible'),
      alteredConsciousness: checked('alteredConsciousness'),
      hypertensionSymptoms: checked('hypertensionSymptoms'),
      uterineHypertonia: checked('uterineHypertonia'),
      sickleCellDisease: checked('sickleCellDisease'),

      systolicBP: number('systolicBP'),
      diastolicBP: number('diastolicBP'),
      heartRate: number('heartRate'),
      temperature: number('temperature'),
      painScore: number('painScore'),
      contractionsIntervalMinutes: number('contractionsIntervalMinutes'),
      gestationalAgeWeeks: number('gestationalAgeWeeks'),

      absentFetalMovement: checked('absentFetalMovement'),
      physicalOrSexualViolence: checked('physicalOrSexualViolence'),
    }

    const validationErrors = validateAnswers('sangramento-vaginal', answers)

    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      return
    }

    setErrors([])
    setResult(classifyPatient('sangramento-vaginal', answers))
  }

  return (
    <section className="selected-flow">
      <button className="back-link" type="button" onClick={onBack}>
        ← Voltar aos fluxogramas
      </button>

      <div className="selected-flow-card">
        <span className="welcome-label">FLUXOGRAMA 08</span>

        <h2>Perda de sangue via vaginal</h2>

        <p>
          Avalie a intensidade do sangramento, os sinais clínicos associados
          e os demais critérios descritos no protocolo.
        </p>

        <div className="flow-reference">
          Referência: Manual de Acolhimento e Classificação de Risco em
          Obstetrícia, Ministério da Saúde, 2018 — página 45.
        </div>

        <form className="assessment-form" onSubmit={handleSubmit}>
          <h3>1. Avaliação do sangramento</h3>

          <label>
            Intensidade da perda sanguínea
            <select name="bleedingLevel" defaultValue="">
              <option value="" disabled>
                Selecione a intensidade
              </option>
              <option value="exsanguinante">
                Exsanguinante — perda igual ou superior a 1.500 ml
              </option>
              <option value="intenso">
                Intenso — perda brusca igual ou superior a 150 ml em 20 minutos
              </option>
              <option value="moderado">
                Moderado — aproximadamente 60 a 150 ml em 20 minutos
              </option>
              <option value="leve">
                Leve — inferior a 60 ml em 6 horas
              </option>
            </select>
          </label>

          <p className="assessment-help">
            Utilize a avaliação clínica e os descritores do manual para
            selecionar a categoria correspondente. As estimativas de volume
            são referências do protocolo.
          </p>

          <h3>2. Avaliação inicial e sinais de gravidade</h3>

          <div className="assessment-fields">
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
              Frequência cardíaca (bpm)
              <input
                type="number"
                name="heartRate"
                min="1"
                placeholder="Ex.: 90"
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

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="unresponsive" />
              Paciente não responsiva
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="shockSigns" />
              Sinais de choque
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="alteredConsciousness" />
              Confusão ou letargia
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="expulsiveLabor" />
              Trabalho de parto em período expulsivo
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="fetalPartsVisible" />
              Exteriorização de partes fetais
            </label>
          </div>

          <h3>3. Dor e contrações</h3>

          <div className="assessment-fields">
            <label>
              Intensidade da dor (0 a 10)
              <input
                type="number"
                name="painScore"
                min="0"
                max="10"
                step="1"
                placeholder="Ex.: 5"
              />
            </label>

            <label>
              Intervalo entre contrações (minutos)
              <input
                type="number"
                name="contractionsIntervalMinutes"
                min="0"
                step="0.5"
                placeholder="Ex.: 3"
              />
            </label>
          </div>

          <label className="assessment-check">
            <input type="checkbox" name="uterineHypertonia" />
            Hipertonia uterina
          </label>

          <h3>4. Condições associadas</h3>

          <div className="assessment-fields">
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

          <div className="assessment-checks">
            <label className="assessment-check">
              <input type="checkbox" name="absentFetalMovement" />
              Ausência de percepção de movimentos fetais
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="physicalOrSexualViolence" />
              Vítima de violência
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="hypertensionSymptoms" />
              PA elevada associada a dor de cabeça, dor de estômago ou alterações visuais
            </label>

            <label className="assessment-check">
              <input type="checkbox" name="sickleCellDisease" />
              Doença falciforme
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
                Nenhum descritor de prioridade superior foi identificado
                pelas respostas informadas. Consulte a mensagem de validação:
                este fluxograma não possui descritor azul no manual.
              </p>
            )}

            <p className="assessment-disclaimer">
              A classificação deve ser interpretada pelo profissional de saúde, conforme avaliação clínica e protocolo institucional aprovado.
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
