import type {
  FlowAnswers,
  FlowId,
  PriorityColor,
  Criterion,
} from '../data/protocols'

import {
  priorityOrder,
  priorityDetails,
  protocols,
} from '../data/protocols'

export interface ClassificationResult {
  flowId: FlowId
  flowTitle: string
  color: PriorityColor
  label: string
  waitTime: string
  description: string
  criteriaIdentified: Criterion[]
  evaluatedAt: string
  manualReference: string
  hasCriteria: boolean
  isDemonstration: true
}

const fieldLabels: Partial<Record<keyof FlowAnswers, string>> = {
  painScore: 'intensidade da dor',
  systolicBP: 'pressão arterial sistólica',
  diastolicBP: 'pressão arterial diastólica',
  temperature: 'temperatura',
  heartRate: 'frequência cardíaca',
  spo2: 'saturação de oxigênio',
}

function isMissing(value: unknown): boolean {
  return value === undefined || value === null || value === ''
}

export function classifyPatient(
  flowId: FlowId,
  answers: FlowAnswers
): ClassificationResult {
  const protocol = protocols[flowId]

  if (!protocol) {
    throw new Error(`Fluxograma não encontrado: ${flowId}`)
  }

  const validationErrors = validateAnswers(flowId, answers)
  if (validationErrors.length > 0) {
    throw new Error(
      `Avaliação incompleta: ${validationErrors.join(' ')}`
    )
  }

  const matchedCriteria = protocol.criteria.filter(
    criterion => criterion.evaluate(answers)
  )

  // Azul só pode ser atribuído após a validação de completude.
  let selectedColor: PriorityColor = 'azul'

  for (const color of priorityOrder) {
    if (matchedCriteria.some(item => item.color === color)) {
      selectedColor = color
      break
    }
  }

  // Exibe todos os descritores identificados na maior prioridade encontrada.
  const criteriaIdentified = matchedCriteria.filter(
    criterion => criterion.color === selectedColor
  )

  const details = priorityDetails[selectedColor]

  return {
    flowId,
    flowTitle: protocol.title,
    color: selectedColor,
    label: details.label,
    waitTime: details.waitTime,
    description: details.description,
    criteriaIdentified,
    evaluatedAt: new Date().toISOString(),
    manualReference:
      `Manual de Acolhimento e Classificação de Risco em Obstetrícia, Ministério da Saúde, 2018. Fluxograma ${protocol.manualFlowNumber}, página ${protocol.manualPages}.`,
    hasCriteria: criteriaIdentified.length > 0,
    isDemonstration: true,
  }
}

export function evaluateAllCriteria(
  flowId: FlowId,
  answers: FlowAnswers
): Criterion[] {
  const protocol = protocols[flowId]

  if (!protocol) {
    throw new Error(`Fluxograma não encontrado: ${flowId}`)
  }

  return protocol.criteria.filter(
    criterion => criterion.evaluate(answers)
  )
}

/**
 * Valida os dados antes da classificação.
 * Use validateAnswers(flowId, answers) nos quatro componentes.
 */
export function validateAnswers(
  flowId: FlowId,
  answers: FlowAnswers
): string[] {
  const errors: string[] = []

  if (answers.assessmentConfirmed !== true) {
    errors.push(
      'Confirme que todos os sinais e sintomas do fluxograma foram avaliados, inclusive os não assinalados.'
    )
  }

  const protocol = protocols[flowId]
  const matched = protocol.criteria.filter(criterion => criterion.evaluate(answers))
  const hasRedCriterion = matched.some(criterion => criterion.color === 'vermelho')

  // Um descritor vermelho encerra a busca de prioridade: não bloquear a
  // identificação de emergência por ausência de dados de outras etapas.
  if (!hasRedCriterion) {
    const requiredByFlow: Record<FlowId, Array<keyof FlowAnswers>> = {
      'dor-abdominal': ['painScore', 'systolicBP', 'diastolicBP', 'temperature'],
      'sangramento-vaginal': ['systolicBP', 'diastolicBP', 'temperature', 'painScore'],
      'cefaleia-tontura': ['painScore', 'systolicBP', 'diastolicBP', 'temperature'],
      'falta-de-ar': ['spo2', 'systolicBP', 'diastolicBP', 'temperature'],
    }

    for (const field of requiredByFlow[flowId]) {
      if (isMissing(answers[field])) {
        errors.push(`Informe ${fieldLabels[field] ?? String(field)} para concluir a avaliação.`)
      }
    }

    if (
      flowId === 'cefaleia-tontura' &&
      answers.painScore !== undefined &&
      answers.painScore >= 7 &&
      answers.suddenOrProgressiveSeverePain === undefined
    ) {
      errors.push(
        'Informe se a dor intensa teve início abrupto ou apresenta evolução progressiva.'
      )
    }

    if (
      flowId === 'dor-abdominal' &&
      answers.hasContractions === true &&
      isMissing(answers.contractionsIntervalMinutes)
    ) {
      errors.push('Informe o intervalo entre as contrações uterinas.')
    }

    if (flowId === 'sangramento-vaginal') {
      const intensityOptions = [
        answers.intenseBleeding,
        answers.moderateBleeding,
        answers.lightBleeding,
      ].filter(Boolean).length

      if (intensityOptions !== 1) {
        errors.push(
          'Caracterize o sangramento como intenso, moderado ou leve. A hemorragia exsanguinante é identificada separadamente como critério vermelho.'
        )
      }

      // O fluxograma 8 (p. 45) não apresenta saída azul: se nenhum
      // descritor vermelho/laranja/amarelo/verde for identificado, não
      // atribuir azul automaticamente.
      if (matched.length === 0) {
        errors.push(
          'Nenhum descritor do fluxograma de sangramento foi identificado. O manual não apresenta saída azul para este fluxograma; reavalie os achados e solicite avaliação profissional.'
        )
      }
    }
  }

  if (answers.painScore !== undefined && (answers.painScore < 0 || answers.painScore > 10)) {
    errors.push('A intensidade da dor deve estar entre 0 e 10.')
  }
  if (answers.spo2 !== undefined && (answers.spo2 < 0 || answers.spo2 > 100)) {
    errors.push('A saturação deve estar entre 0 e 100%.')
  }
  if (answers.systolicBP !== undefined && (answers.systolicBP <= 0 || answers.systolicBP > 300)) {
    errors.push('Verifique o valor da pressão arterial sistólica.')
  }
  if (answers.diastolicBP !== undefined && (answers.diastolicBP <= 0 || answers.diastolicBP > 200)) {
    errors.push('Verifique o valor da pressão arterial diastólica.')
  }
  if (answers.temperature !== undefined && (answers.temperature < 25 || answers.temperature > 45)) {
    errors.push('Verifique o valor da temperatura informado.')
  }
  if (answers.heartRate !== undefined && (answers.heartRate <= 0 || answers.heartRate > 300)) {
    errors.push('Verifique o valor da frequência cardíaca informado.')
  }
  if (
    answers.systolicBP !== undefined &&
    answers.diastolicBP !== undefined &&
    answers.systolicBP <= answers.diastolicBP
  ) {
    errors.push('A pressão sistólica deve ser maior que a diastólica.')
  }
  if (answers.contractionsIntervalMinutes !== undefined && answers.contractionsIntervalMinutes < 0) {
    errors.push('O intervalo entre contrações não pode ser negativo.')
  }
  if (answers.gestationalAgeWeeks !== undefined && (answers.gestationalAgeWeeks < 0 || answers.gestationalAgeWeeks > 45)) {
    errors.push('Verifique a idade gestacional informada.')
  }

  return errors
}
