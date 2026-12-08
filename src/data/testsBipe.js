// Prueba Propia BIPE — Motor Psicométrico de Doble Perspectiva (Modelo Inspirado en Birkman)
// 12 reactivos (4 dimensiones x 3 ítems, incluyendo al menos 1 ítem de polaridad invertida por dimensión)

export const BIPE_DIMENSIONS = {
  Estructura_y_Normativa: {
    key: 'Estructura_y_Normativa',
    label: 'Estructura y Normativa',
    shortLabel: 'Estructura',
    description: 'Preferencia por reglas claras, planificación, orden operativo y cumplimiento de estándares.',
    color: '#6366f1'
  },
  Autonomia_e_Iniciativa: {
    key: 'Autonomia_e_Iniciativa',
    label: 'Autonomía e Iniciativa',
    shortLabel: 'Autonomía',
    description: 'Impulso para decidir por cuenta propia, liderar cambios y actuar sin supervisión estrecha.',
    color: '#06b6d4'
  },
  Vinculo_y_Colaboracion: {
    key: 'Vinculo_y_Colaboracion',
    label: 'Vínculo y Colaboración',
    shortLabel: 'Vínculo',
    description: 'Orientación interpersonal, cercanía afectiva, diálogo abierto y cohesión de equipo.',
    color: '#10b981'
  },
  Analisis_y_Riesgo: {
    key: 'Analisis_y_Riesgo',
    label: 'Análisis y Riesgo',
    shortLabel: 'Análisis',
    description: 'Rigor analítico, evaluación preventiva de contingencias y fundamentación objetiva.',
    color: '#f59e0b'
  }
};

export const BIPE_VECTORS = [
  {
    key: 'usual',
    promptKey: 'prompt_usual',
    code: 'U',
    label: 'Estilo Usual',
    helper: '¿Cómo actúas habitualmente en condiciones normales o estables?',
    color: '#6366f1',
    bg: 'rgba(99, 102, 241, 0.12)',
    border: 'rgba(99, 102, 241, 0.35)'
  },
  {
    key: 'needs',
    promptKey: 'prompt_needs',
    code: 'N',
    label: 'Necesidad del Entorno',
    helper: '¿Qué esperas o necesitas recibir de tu equipo, liderazgo o ambiente?',
    color: '#06b6d4',
    bg: 'rgba(6, 182, 212, 0.12)',
    border: 'rgba(6, 182, 212, 0.35)'
  },
  {
    key: 'stress',
    promptKey: 'prompt_stress',
    code: 'E',
    label: 'Reacción bajo Estrés',
    helper: '¿Cómo tiendes a reaccionar cuando esas expectativas no se cumplen?',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.12)',
    border: 'rgba(239, 68, 68, 0.35)'
  },
  {
    key: 'interest',
    promptKey: 'prompt_interest',
    code: 'I',
    label: 'Interés Genuino',
    helper: '¿Qué tanto disfrutas y te motiva intrínsecamente este tipo de actividad?',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.35)'
  }
];

export const BIPE_LIKERT_SCALE = [
  { value: 1, label: '1', text: 'Totalmente en desacuerdo' },
  { value: 2, label: '2', text: 'En desacuerdo' },
  { value: 3, label: '3', text: 'Neutral' },
  { value: 4, label: '4', text: 'De acuerdo' },
  { value: 5, label: '5', text: 'Totalmente de acuerdo' }
];

export const BIPE_ITEMS = [
  {
    id: 'EST_01',
    dimension: 'Estructura_y_Normativa',
    polarity: 1,
    prompt_usual: 'Organizo mis tareas con criterios claros, secuencias definidas y listas de verificación antes de ejecutar.',
    prompt_needs: 'Necesito que mi entorno o equipo establezca reglas, plazos y expectativas precisas desde el inicio.',
    prompt_stress: 'Cuando trabajo en medio de improvisación constante o reglas ambiguas, me vuelvo rígido o hipercrítico.',
    prompt_interest: 'Disfruto diseñar procedimientos, sistematizar flujos de trabajo y dar orden operativo.',
    weight: 1.0
  },
  {
    id: 'EST_02',
    dimension: 'Estructura_y_Normativa',
    polarity: -1,
    prompt_usual: 'Prefiero improvisar sobre la marcha antes que seguir protocolos establecidos paso a paso.',
    prompt_needs: 'Me siento cómodo cuando no existen reglas fijas y cada quien resuelve según su criterio del momento.',
    prompt_stress: 'Me bloqueo o pierdo paciencia cuando se me exige documentar y seguir cada paso formal de un proceso.',
    prompt_interest: 'Me atraen las actividades abiertas sin manuales ni procedimientos estandarizados.',
    weight: 1.0
  },
  {
    id: 'EST_03',
    dimension: 'Estructura_y_Normativa',
    polarity: 1,
    prompt_usual: 'Verifico que cada entregable cumpla exactamente con los estándares, políticas y formatos acordados.',
    prompt_needs: 'Requiero que los cambios en prioridades o criterios de trabajo se comuniquen con anticipación y claridad.',
    prompt_stress: 'Ante desorden operativo o incumplimiento de acuerdos, tiendo a enfocarme excesivamente en los errores de forma.',
    prompt_interest: 'Me interesa auditar procesos, revisar detalles normativos y asegurar la consistencia documental.',
    weight: 1.0
  },
  {
    id: 'AUT_01',
    dimension: 'Autonomia_e_Iniciativa',
    polarity: 1,
    prompt_usual: 'Tomo decisiones por cuenta propia y pongo en marcha soluciones sin esperar instrucciones detalladas.',
    prompt_needs: 'Necesito margen de libertad para elegir cómo ejecutar mis responsabilidades sin supervisión constante.',
    prompt_stress: 'Cuando limitan mi margen de decisión o microgestionan mi trabajo, me vuelvo desafiante o me desconecto.',
    prompt_interest: 'Disfruto liderar proyectos nuevos, abrir camino en tareas inéditas y asumir responsabilidad directa.',
    weight: 1.0
  },
  {
    id: 'AUT_02',
    dimension: 'Autonomia_e_Iniciativa',
    polarity: -1,
    prompt_usual: 'Prefiero esperar a que alguien con mayor jerarquía defina el rumbo antes de actuar por mi cuenta.',
    prompt_needs: 'Necesito recibir acompañamiento cercano y validación frecuente para sentirme seguro al avanzar.',
    prompt_stress: 'Cuando me dejan resolver solo sin directrices claras, tiendo a postergar decisiones por temor a equivocarme.',
    prompt_interest: 'Me siento más cómodo ejecutando instrucciones bien dirigidas que tomando la iniciativa en escenarios abiertos.',
    weight: 1.0
  },
  {
    id: 'AUT_03',
    dimension: 'Autonomia_e_Iniciativa',
    polarity: 1,
    prompt_usual: 'Propongo mejoras e impulso cambios de manera proactiva cuando detecto un cuello de botella.',
    prompt_needs: 'Espero que mi entorno valore la proactividad y me otorgue autoridad acorde con mis responsabilidades.',
    prompt_stress: 'Si mis propuestas son ignoradas repetidamente sin explicación, actúo de forma unilateral o pierdo compromiso.',
    prompt_interest: 'Me motiva emprender retos complejos donde el resultado dependa directamente de mi determinación.',
    weight: 1.0
  },
  {
    id: 'VIN_01',
    dimension: 'Vinculo_y_Colaboracion',
    polarity: 1,
    prompt_usual: 'Busco generar cercanía, escuchar activamente y mantener un clima cordial en mis interacciones diarias.',
    prompt_needs: 'Necesito un ambiente de trabajo respetuoso, cálido y con reconocimiento explícito al esfuerzo personal.',
    prompt_stress: 'Ante un trato frío, hostil o despersonalizado, me retraigo emocionalmente o evito confrontar el problema.',
    prompt_interest: 'Disfruto colaborar en equipo, facilitar acuerdos entre personas y acompañar el desarrollo de otros.',
    weight: 1.0
  },
  {
    id: 'VIN_02',
    dimension: 'Vinculo_y_Colaboracion',
    polarity: -1,
    prompt_usual: 'Mantengo mis interacciones estrictamente enfocadas en la tarea y evito involucrarme en dinámicas sociales.',
    prompt_needs: 'Prefiero que mi entorno sea directo y objetivo, sin dedicar tiempo a construir cercanía interpersonal.',
    prompt_stress: 'Me agoto o me irrito cuando el grupo prioriza la armonía emocional sobre la eficiencia individual.',
    prompt_interest: 'Prefiero trabajar de forma aislada y autosuficiente antes que coordinarme constantemente con otras personas.',
    weight: 1.0
  },
  {
    id: 'VIN_03',
    dimension: 'Vinculo_y_Colaboracion',
    polarity: 1,
    prompt_usual: 'Integro distintas perspectivas del equipo antes de cerrar una decisión que afecte al grupo.',
    prompt_needs: 'Requiero canales abiertos de diálogo y retroalimentación constructiva para sentir pertenencia en el equipo.',
    prompt_stress: 'Cuando percibo exclusión o falta de cohesión en el grupo, tiendo a sobreinvolucrarme para intentar mediar.',
    prompt_interest: 'Me atraen las actividades de negociación, mediación, servicio y construcción de redes de colaboración.',
    weight: 1.0
  },
  {
    id: 'ANA_01',
    dimension: 'Analisis_y_Riesgo',
    polarity: 1,
    prompt_usual: 'Evalúo escenarios, evidencias y posibles contingencias antes de comprometer recursos o emitir un dictamen.',
    prompt_needs: 'Necesito contar con datos verificables, tiempo de reflexión y argumentos lógicos para tomar decisiones.',
    prompt_stress: 'Cuando me presionan para decidir rápido sin información suficiente, sobreanalizo y retraso la acción.',
    prompt_interest: 'Disfruto investigar problemas complejos, detectar inconsistencias y modelar soluciones basadas en datos.',
    weight: 1.0
  },
  {
    id: 'ANA_02',
    dimension: 'Analisis_y_Riesgo',
    polarity: -1,
    prompt_usual: 'Decido guiándome principalmente por mi intuición inmediata sin detenerme a revisar datos o antecedentes.',
    prompt_needs: 'Necesito que mi entorno actúe con rapidez y pragmatismo sin pedirme justificantes técnicos detallados.',
    prompt_stress: 'Me desespero y pierdo foco cuando me exigen analizar múltiples variables o escenarios hipotéticos.',
    prompt_interest: 'Me atraen las tareas de reacción rápida donde no sea necesario investigar ni evaluar riesgos a profundidad.',
    weight: 1.0
  },
  {
    id: 'ANA_03',
    dimension: 'Analisis_y_Riesgo',
    polarity: 1,
    prompt_usual: 'Cuestiono los supuestos iniciales y busco la causa raíz de los problemas antes de aplicar una solución.',
    prompt_needs: 'Espero que las decisiones de mi entorno se fundamenten en criterios objetivos y análisis riguroso.',
    prompt_stress: 'Ante decisiones impulsivas de terceros, me vuelvo escéptico, distante o excesivamente crítico.',
    prompt_interest: 'Me interesa la estrategia, el diagnóstico técnico y la evaluación preventiva de riesgos.',
    weight: 1.0
  }
];
