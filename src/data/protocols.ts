
export type FlowId =
  | 'dor-abdominal'
  | 'sangramento-vaginal'
  | 'cefaleia-tontura'
  | 'falta-de-ar'

export type PriorityColor =
  | 'vermelho'
  | 'laranja'
  | 'amarelo'
  | 'verde'
  | 'azul'

export interface FlowAnswers {
  // Confirmação de completude da avaliação demonstrativa
  assessmentConfirmed?: boolean
  hasContractions?: boolean

  // Avaliação geral
  unresponsive?: boolean
  shockSigns?: boolean
  alteredConsciousness?: boolean
  ineffectiveBreathing?: boolean
  apnea?: boolean
  hypertensionSymptoms?: boolean

  // Sinais vitais
  spo2?: number
  systolicBP?: number
  diastolicBP?: number
  heartRate?: number
  temperature?: number

  // Condições clínicas
  painScore?: number
  suddenOrProgressiveSeverePain?: boolean
  severeBalanceDisorder?: boolean
  tinnitus?: boolean
  visionLoss?: boolean
  meningism?: boolean
  sickleCellDisease?: boolean
  hiv?: boolean
  fever?: boolean

  // Obstetrícia
  expulsiveLabor?: boolean
  cordProlapse?: boolean
  fetalPartsVisible?: boolean
  uterineHypertonia?: boolean
  contractionsIntervalMinutes?: number
  thickGreenFluid?: boolean
  fluidLossSmallAmount?: boolean
  fluidLossLargeAmount?: boolean
  absentFetalMovement?: boolean
  gestationalAgeWeeks?: number
  immediatePostpartum?: boolean
  physicalOrSexualViolence?: boolean

  // Sangramento vaginal
  exsanguinatingHemorrhage?: boolean
  intenseBleeding?: boolean
  moderateBleeding?: boolean
  lightBleeding?: boolean
  bleedingVolumeMl?: number
  bleedingDurationMinutes?: number
  nocturnalPadsCount?: number

  // Respiratório
  stridor?: boolean
  acuteOnsetAfterTrauma?: boolean
  moderateDyspnea?: boolean
  unilateralLegEdema?: boolean
  calfPain?: boolean
  moderateChestPain?: boolean
  soreThroatWithPlaques?: boolean
  nasalObstruction?: boolean
  yellowNasalSecretion?: boolean
  persistentProductiveCough?: boolean
  soreThroatWithoutOtherChanges?: boolean

  // Outros
  acuteOrPersistentNauseaVomiting?: boolean
  nauseaVomiting?: boolean
  acuteVomiting?: boolean
  dehydrationSigns?: boolean
  hemodynamicImpact?: boolean
  referralNotUrgent?: boolean
}

export interface Criterion {
  id: string
  description: string
  color: PriorityColor
  source: string
  evaluate: (answers: FlowAnswers) => boolean
}

export interface ProtocolFlow {
  id: FlowId
  title: string
  subtitle: string
  manualFlowNumber: number
  manualPages: string
  criteria: Criterion[]
}

const hasPain = (a: FlowAnswers, min: number, max: number) =>
  a.painScore !== undefined &&
  a.painScore >= min &&
  a.painScore <= max

const severeHypertension = (a: FlowAnswers) =>
  (a.systolicBP !== undefined && a.systolicBP >= 160) ||
  (a.diastolicBP !== undefined && a.diastolicBP >= 110)

const hypertensionWithSymptoms = (a: FlowAnswers) =>
  ((a.systolicBP !== undefined && a.systolicBP >= 140) ||
    (a.diastolicBP !== undefined && a.diastolicBP >= 90)) &&
  Boolean(a.hypertensionSymptoms)

const moderateHypertension = (a: FlowAnswers) =>
  ((a.systolicBP !== undefined &&
    a.systolicBP >= 140 &&
    a.systolicBP <= 159) ||
    (a.diastolicBP !== undefined &&
      a.diastolicBP >= 90 &&
      a.diastolicBP <= 109))

const feverBetween = (
  a: FlowAnswers,
  min: number,
  max: number
) =>
  a.temperature !== undefined &&
  a.temperature >= min &&
  a.temperature <= max

const redGeneral = (a: FlowAnswers) =>
  Boolean(a.shockSigns)

const abdominalFlow: ProtocolFlow = {
  id: 'dor-abdominal',
  title: 'Dor abdominal',
  subtitle: 'Dor lombar e contrações uterinas',
  manualFlowNumber: 2,
  manualPages: '39',
  criteria: [
    {
      id: 'abdominal-red-expulsive',
      color: 'vermelho',
      description: 'Trabalho de parto em período expulsivo',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.expulsiveLabor),
    },
    {
      id: 'abdominal-red-cord',
      color: 'vermelho',
      description: 'Prolapso de cordão umbilical',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.cordProlapse),
    },
    {
      id: 'abdominal-red-fetal-parts',
      color: 'vermelho',
      description: 'Exteriorização de partes fetais',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.fetalPartsVisible),
    },
    {
      id: 'abdominal-red-shock',
      color: 'vermelho',
      description: 'Sinais de choque',
      source: 'Fluxograma 2, página 39',
      evaluate: redGeneral,
    },
    {
      id: 'abdominal-orange-pain',
      color: 'laranja',
      description: 'Dor intensa, de 7 a 10 na escala de dor',
      source: 'Fluxograma 2, página 39',
      evaluate: a => hasPain(a, 7, 10),
    },
    {
      id: 'abdominal-orange-contractions',
      color: 'laranja',
      description: 'Contrações intensas a cada 2 minutos',
      source: 'Fluxograma 2, página 39',
      evaluate: a =>
        a.contractionsIntervalMinutes !== undefined &&
        a.contractionsIntervalMinutes <= 2,
    },
    {
      id: 'abdominal-orange-hypertonia',
      color: 'laranja',
      description: 'Hipertonia uterina',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.uterineHypertonia),
    },
    {
      id: 'abdominal-orange-bleeding',
      color: 'laranja',
      description: 'Sangramento genital intenso',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.intenseBleeding),
    },
    {
      id: 'abdominal-orange-pressure',
      color: 'laranja',
      description: 'Pressão arterial em faixa de gravidade ou hipertensão com sintomas',
      source: 'Fluxograma 2, página 39',
      evaluate: a =>
        severeHypertension(a) || hypertensionWithSymptoms(a),
    },
    {
      id: 'abdominal-orange-fluid',
      color: 'laranja',
      description: 'Perda de líquido espesso esverdeado',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.thickGreenFluid),
    },
    {
      id: 'abdominal-orange-sickle',
      color: 'laranja',
      description: 'Doença falciforme',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.sickleCellDisease),
    },
    {
      id: 'abdominal-orange-hiv',
      color: 'laranja',
      description: 'HIV durante o trabalho de parto',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.hiv),
    },
    {
      id: 'abdominal-orange-postpartum',
      color: 'laranja',
      description: 'Pós-parto imediato',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.immediatePostpartum),
    },
    {
      id: 'abdominal-yellow-pain',
      color: 'amarelo',
      description: 'Dor moderada, de 4 a 6 na escala de dor',
      source: 'Fluxograma 2, página 39',
      evaluate: a => hasPain(a, 4, 6),
    },
    {
      id: 'abdominal-yellow-contractions',
      color: 'amarelo',
      description: 'Contrações com intervalos de 3 a 5 minutos',
      source: 'Fluxograma 2, página 39',
      evaluate: a =>
        a.contractionsIntervalMinutes !== undefined &&
        a.contractionsIntervalMinutes >= 3 &&
        a.contractionsIntervalMinutes <= 5,
    },
    {
      id: 'abdominal-yellow-bleeding',
      color: 'amarelo',
      description: 'Sangramento moderado',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.moderateBleeding),
    },
    {
      id: 'abdominal-yellow-pressure',
      color: 'amarelo',
      description: 'Pressão arterial entre 140–159 mmHg sistólica ou 90–109 mmHg diastólica, sem sintomas',
      source: 'Fluxograma 2, página 39',
      evaluate: moderateHypertension,
    },
    {
      id: 'abdominal-yellow-fetal',
      color: 'amarelo',
      description: 'Ausência de movimentos fetais em gestação a partir de 22 semanas',
      source: 'Fluxograma 2, página 39',
      evaluate: a =>
        Boolean(a.absentFetalMovement) &&
        (a.gestationalAgeWeeks ?? 0) >= 22,
    },
    {
      id: 'abdominal-yellow-violence',
      color: 'amarelo',
      description: 'Vítima de violência física ou sexual',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.physicalOrSexualViolence),
    },
    {
      id: 'abdominal-green-pain',
      color: 'verde',
      description: 'Dor leve, de 1 a 3 na escala de dor',
      source: 'Fluxograma 2, página 39',
      evaluate: a => hasPain(a, 1, 3),
    },
    {
      id: 'abdominal-green-fever',
      color: 'verde',
      description: 'Temperatura até 37,9 °C',
      source: 'Fluxograma 2, página 39',
      evaluate: a => feverBetween(a, 0, 37.9),
    },
    {
      id: 'abdominal-green-fluid',
      color: 'verde',
      description: 'Perda de líquido em pequena quantidade',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.fluidLossSmallAmount),
    },
    {
      id: 'abdominal-green-referral',
      color: 'verde',
      description: 'Encaminhamento de outra unidade sem situação de urgência identificada',
      source: 'Fluxograma 2, página 39',
      evaluate: a => Boolean(a.referralNotUrgent),
    },
  ],
}

const bleedingFlow: ProtocolFlow = {
  id: 'sangramento-vaginal',
  title: 'Perda de sangue via vaginal',
  subtitle: 'Avaliação da intensidade do sangramento',
  manualFlowNumber: 8,
  manualPages: '45',
  criteria: [
    {
      id: 'bleeding-red-unresponsive',
      color: 'vermelho',
      description: 'Paciente não responsiva',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.unresponsive),
    },
    {
      id: 'bleeding-red-shock',
      color: 'vermelho',
      description: 'Sinais de choque',
      source: 'Fluxograma 8, página 45',
      evaluate: redGeneral,
    },
    {
      id: 'bleeding-red-exsanguinating',
      color: 'vermelho',
      description: 'Hemorragia exsanguinante',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.exsanguinatingHemorrhage),
    },
    {
      id: 'bleeding-red-expulsive',
      color: 'vermelho',
      description: 'Trabalho de parto em período expulsivo',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.expulsiveLabor),
    },
    {
      id: 'bleeding-red-fetal-parts',
      color: 'vermelho',
      description: 'Exteriorização de partes fetais',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.fetalPartsVisible),
    },
    {
      id: 'bleeding-orange-consciousness',
      color: 'laranja',
      description: 'Confusão ou letargia',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.alteredConsciousness),
    },
    {
      id: 'bleeding-orange-intense',
      color: 'laranja',
      description: 'Sangramento intenso',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.intenseBleeding),
    },
    {
      id: 'bleeding-orange-pressure',
      color: 'laranja',
      description: 'Pressão arterial em faixa de gravidade ou hipertensão com sintomas',
      source: 'Fluxograma 8, página 45',
      evaluate: a =>
        severeHypertension(a) || hypertensionWithSymptoms(a),
    },
    {
      id: 'bleeding-orange-pain',
      color: 'laranja',
      description: 'Dor intensa, de 7 a 10 na escala de dor',
      source: 'Fluxograma 8, página 45',
      evaluate: a => hasPain(a, 7, 10),
    },
    {
      id: 'bleeding-orange-contractions',
      color: 'laranja',
      description: 'Trabalho de parto com contrações a cada 2 minutos',
      source: 'Fluxograma 8, página 45',
      evaluate: a =>
        a.contractionsIntervalMinutes !== undefined &&
        a.contractionsIntervalMinutes <= 2,
    },
    {
      id: 'bleeding-orange-hypertonia',
      color: 'laranja',
      description: 'Hipertonia uterina',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.uterineHypertonia),
    },
    {
      id: 'bleeding-orange-sickle',
      color: 'laranja',
      description: 'Doença falciforme',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.sickleCellDisease),
    },
    {
      id: 'bleeding-orange-fever',
      color: 'laranja',
      description: 'Hipertermia igual ou superior a 40 °C',
      source: 'Fluxograma 8, página 45',
      evaluate: a => feverBetween(a, 40, 100),
    },
    {
      id: 'bleeding-yellow-moderate',
      color: 'amarelo',
      description: 'Sangramento moderado',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.moderateBleeding),
    },
    {
      id: 'bleeding-yellow-pain',
      color: 'amarelo',
      description: 'Dor moderada, de 4 a 6 na escala de dor',
      source: 'Fluxograma 8, página 45',
      evaluate: a => hasPain(a, 4, 6),
    },
    {
      id: 'bleeding-yellow-contractions',
      color: 'amarelo',
      description: 'Contrações com intervalos de 3 a 5 minutos',
      source: 'Fluxograma 8, página 45',
      evaluate: a =>
        a.contractionsIntervalMinutes !== undefined &&
        a.contractionsIntervalMinutes >= 3 &&
        a.contractionsIntervalMinutes <= 5,
    },
    {
      id: 'bleeding-yellow-fetal',
      color: 'amarelo',
      description: 'Ausência de percepção de movimentos fetais em gestação a partir de 22 semanas',
      source: 'Fluxograma 8, página 45',
      evaluate: a =>
        Boolean(a.absentFetalMovement) &&
        (a.gestationalAgeWeeks ?? 0) >= 22,
    },
    {
      id: 'bleeding-yellow-fever',
      color: 'amarelo',
      description: 'Temperatura entre 38 °C e 39,9 °C',
      source: 'Fluxograma 8, página 45',
      evaluate: a => feverBetween(a, 38, 39.9),
    },
    {
      id: 'bleeding-yellow-violence',
      color: 'amarelo',
      description: 'Vítima de violência',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.physicalOrSexualViolence),
    },
    {
      id: 'bleeding-green-light',
      color: 'verde',
      description: 'Sangramento leve',
      source: 'Fluxograma 8, página 45',
      evaluate: a => Boolean(a.lightBleeding),
    },
    {
      id: 'bleeding-green-pain',
      color: 'verde',
      description: 'Dor leve, de 1 a 3 na escala de dor',
      source: 'Fluxograma 8, página 45',
      evaluate: a => hasPain(a, 1, 3),
    },
  ],
}

const headacheFlow: ProtocolFlow = {
  id: 'cefaleia-tontura',
  title: 'Dor de cabeça, tontura e vertigem',
  subtitle: 'Avaliação neurológica e sinais associados',
  manualFlowNumber: 3,
  manualPages: '40',
  criteria: [
    {
      id: 'headache-red-apnea',
      color: 'vermelho',
      description: 'Apneia',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.apnea),
    },
    {
      id: 'headache-red-breathing',
      color: 'vermelho',
      description: 'Padrão respiratório ineficaz',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.ineffectiveBreathing),
    },
    {
      id: 'headache-red-shock',
      color: 'vermelho',
      description: 'Sinais de choque',
      source: 'Fluxograma 3, página 40',
      evaluate: redGeneral,
    },
    {
      id: 'headache-orange-consciousness',
      color: 'laranja',
      description: 'Alteração de consciência ou estado mental',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.alteredConsciousness),
    },
    {
      id: 'headache-orange-pressure',
      color: 'laranja',
      description: 'Pressão arterial em faixa de gravidade ou hipertensão com sintomas',
      source: 'Fluxograma 3, página 40',
      evaluate: a =>
        severeHypertension(a) || hypertensionWithSymptoms(a),
    },
    {
      id: 'headache-orange-pain',
      color: 'laranja',
      description: 'Dor intensa, de início abrupto ou progressiva',
      source: 'Fluxograma 3, página 40',
      evaluate: a =>
        hasPain(a, 7, 10) &&
        Boolean(a.suddenOrProgressiveSeverePain),
    },
    {
      id: 'headache-orange-balance',
      color: 'laranja',
      description: 'Distúrbios de equilíbrio',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.severeBalanceDisorder),
    },
    {
      id: 'headache-orange-tinnitus',
      color: 'laranja',
      description: 'Zumbidos',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.tinnitus),
    },
    {
      id: 'headache-orange-vision',
      color: 'laranja',
      description: 'Perda da visão',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.visionLoss),
    },
    {
      id: 'headache-orange-meningism',
      color: 'laranja',
      description: 'Sinais de meningismo',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.meningism),
    },
    {
      id: 'headache-orange-fever',
      color: 'laranja',
      description: 'Hipertermia superior a 40 °C',
      source: 'Fluxograma 3, página 40',
      evaluate: a =>
        a.temperature !== undefined && a.temperature > 40,
    },
    {
      id: 'headache-yellow-pressure',
      color: 'amarelo',
      description: 'Pressão arterial entre 140–159 mmHg sistólica ou 90–109 mmHg diastólica, sem sintomas',
      source: 'Fluxograma 3, página 40',
      evaluate: moderateHypertension,
    },
    {
      id: 'headache-yellow-pain',
      color: 'amarelo',
      description: 'Dor moderada, de 4 a 6 na escala de dor',
      source: 'Fluxograma 3, página 40',
      evaluate: a => hasPain(a, 4, 6),
    },
    {
      id: 'headache-yellow-nausea',
      color: 'amarelo',
      description: 'Náuseas e vômitos de início agudo ou persistentes',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.acuteOrPersistentNauseaVomiting),
    },
    {
      id: 'headache-yellow-fever',
      color: 'amarelo',
      description: 'Temperatura entre 38 °C e 39,9 °C',
      source: 'Fluxograma 3, página 40',
      evaluate: a => feverBetween(a, 38, 39.9),
    },
    {
      id: 'headache-green-pain',
      color: 'verde',
      description: 'Dor leve, de 1 a 3 na escala de dor',
      source: 'Fluxograma 3, página 40',
      evaluate: a => hasPain(a, 1, 3),
    },
    {
      id: 'headache-green-nausea',
      color: 'verde',
      description: 'Relato de náuseas e vômitos',
      source: 'Fluxograma 3, página 40',
      evaluate: a => Boolean(a.nauseaVomiting),
    },
    {
      id: 'headache-green-fever',
      color: 'verde',
      description: 'Temperatura entre 37,5 °C e 37,9 °C',
      source: 'Fluxograma 3, página 40',
      evaluate: a => feverBetween(a, 37.5, 37.9),
    },
  ],
}

const respiratoryFlow: ProtocolFlow = {
  id: 'falta-de-ar',
  title: 'Falta de ar',
  subtitle: 'Sintomas respiratórios',
  manualFlowNumber: 4,
  manualPages: '41',
  criteria: [
    {
      id: 'respiratory-red-saturation',
      color: 'vermelho',
      description: 'Saturação de oxigênio igual ou inferior a 89% em ar ambiente',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        a.spo2 !== undefined && a.spo2 <= 89,
    },
    {
      id: 'respiratory-red-stridor',
      color: 'vermelho',
      description: 'Estridor laríngeo',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.stridor),
    },
    {
      id: 'respiratory-red-shock',
      color: 'vermelho',
      description: 'Sinais de choque',
      source: 'Fluxograma 4, página 41',
      evaluate: redGeneral,
    },
    {
      id: 'respiratory-orange-breathing',
      color: 'laranja',
      description: 'Padrão respiratório ineficaz',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.ineffectiveBreathing),
    },
    {
      id: 'respiratory-orange-saturation',
      color: 'laranja',
      description: 'Saturação de oxigênio entre 90% e 94% em ar ambiente',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        a.spo2 !== undefined &&
        a.spo2 >= 90 &&
        a.spo2 <= 94,
    },
    {
      id: 'respiratory-orange-pressure',
      color: 'laranja',
      description: 'Pressão arterial em faixa de gravidade ou hipertensão com sintomas',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        severeHypertension(a) || hypertensionWithSymptoms(a),
    },
    {
      id: 'respiratory-orange-trauma',
      color: 'laranja',
      description: 'Início agudo após trauma',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.acuteOnsetAfterTrauma),
    },
    {
      id: 'respiratory-orange-sickle',
      color: 'laranja',
      description: 'Doença falciforme',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.sickleCellDisease),
    },
    {
      id: 'respiratory-orange-fever',
      color: 'laranja',
      description: 'Hipertermia igual ou superior a 40 °C',
      source: 'Fluxograma 4, página 41',
      evaluate: a => feverBetween(a, 40, 100),
    },
    {
      id: 'respiratory-yellow-dyspnea',
      color: 'amarelo',
      description: 'Dispneia moderada, conseguindo falar frases mais longas',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.moderateDyspnea),
    },
    {
      id: 'respiratory-yellow-saturation',
      color: 'amarelo',
      description: 'Saturação de oxigênio igual ou superior a 95% em ar ambiente',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        a.spo2 !== undefined && a.spo2 >= 95,
    },
    {
      id: 'respiratory-yellow-pressure',
      color: 'amarelo',
      description: 'Pressão arterial entre 140–159 mmHg sistólica ou 90–109 mmHg diastólica, sem sintomas',
      source: 'Fluxograma 4, página 41',
      evaluate: moderateHypertension,
    },
    {
      id: 'respiratory-yellow-leg',
      color: 'amarelo',
      description: 'Edema unilateral de membros inferiores ou dor em panturrilha',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        Boolean(a.unilateralLegEdema || a.calfPain),
    },
    {
      id: 'respiratory-yellow-fever',
      color: 'amarelo',
      description: 'Temperatura entre 38 °C e 39,9 °C',
      source: 'Fluxograma 4, página 41',
      evaluate: a => feverBetween(a, 38, 39.9),
    },
    {
      id: 'respiratory-yellow-throat',
      color: 'amarelo',
      description: 'Dor de garganta com placas',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.soreThroatWithPlaques),
    },
    {
      id: 'respiratory-yellow-chest',
      color: 'amarelo',
      description: 'Dor torácica moderada',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.moderateChestPain),
    },
    {
      id: 'respiratory-green-nasal',
      color: 'verde',
      description: 'Obstrução nasal com secreção amarelada',
      source: 'Fluxograma 4, página 41',
      evaluate: a =>
        Boolean(a.nasalObstruction && a.yellowNasalSecretion),
    },
    {
      id: 'respiratory-green-throat',
      color: 'verde',
      description: 'Dor de garganta sem outras alterações',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.soreThroatWithoutOtherChanges),
    },
    {
      id: 'respiratory-green-cough',
      color: 'verde',
      description: 'Tosse produtiva e persistente',
      source: 'Fluxograma 4, página 41',
      evaluate: a => Boolean(a.persistentProductiveCough),
    },
    {
      id: 'respiratory-green-fever',
      color: 'verde',
      description: 'Temperatura até 37,9 °C',
      source: 'Fluxograma 4, página 41',
      evaluate: a => feverBetween(a, 0, 37.9),
    },
  ],
}

export const protocols: Record<FlowId, ProtocolFlow> = {
  'dor-abdominal': abdominalFlow,
  'sangramento-vaginal': bleedingFlow,
  'cefaleia-tontura': headacheFlow,
  'falta-de-ar': respiratoryFlow,
}

export const priorityOrder: PriorityColor[] = [
  'vermelho',
  'laranja',
  'amarelo',
  'verde',
  'azul',
]

export const priorityDetails: Record<
  PriorityColor,
  { label: string; waitTime: string; description: string }
> = {
  vermelho: {
    label: 'Vermelho',
    waitTime: 'Atendimento imediato',
    description: 'Emergência: atendimento imediato.',
  },
  laranja: {
    label: 'Laranja',
    waitTime: 'Até 15 minutos',
    description: 'Muito urgente: atendimento prioritário.',
  },
  amarelo: {
    label: 'Amarelo',
    waitTime: 'Até 30 minutos',
    description: 'Urgente: atendimento prioritário.',
  },
  verde: {
    label: 'Verde',
    waitTime: 'Até 120 minutos',
    description: 'Pouco urgente: atendimento conforme organização do serviço.',
  },
  azul: {
    label: 'Azul',
    waitTime: 'Conforme pactuação da rede',
    description: 'Não prioritário: avaliar encaminhamento conforme pactuação institucional.',
  },
}
