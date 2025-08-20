document.addEventListener("DOMContentLoaded", () => {
    const areasMedicas = {
        // Especialidades del Hospital María (originales)
        "medicina general": {
            descripcion: "Atención médica básica, diagnósticos comunes y prevención.",
            servicios: ["Consulta médica", "Chequeo general", "Control de presión"],
            examenes: ["Presión arterial", "Glicemia", "Peso y talla"]
        },
        "pediatria general": { // Hospital María - CORREGIDO: ahora es "pediatria general"
            descripcion: "Cuidado integral a niños desde el nacimiento hasta la adolescencia, enfocada en el crecimiento, desarrollo y prevención de enfermedades comunes y especializadas. Incluye atención a recién nacidos y seguimiento del neurodesarrollo.",
            servicios: ["Controles de crecimiento y desarrollo (niño sano)", "Vacunas del esquema ampliado", "Tratamiento de infecciones respiratorias y gastrointestinales comunes", "Evaluación y manejo de enfermedades crónicas infantiles"],
            examenes: ["Peso y talla", "Vacunación", "Examen físico completo", "Detección temprana de problemas de desarrollo"]
        },
        "ginecologia": {
            descripcion: "Salud reproductiva de la mujer, control prenatal y atención del parto.",
            servicios: ["Papanicolaou", "Ultrasonido", "Controles prenatales"],
            examenes: ["Exámenes ginecológicos", "Ultrasonido", "Exámenes hormonales"]
        },
        "cardiología pediátrica": {
            descripcion: "Diagnóstico y tratamiento de enfermedades cardíacas en niños.",
            servicios: ["Ecocardograma pediátrico", "Electrocardiograma", "Monitoreo Holter"],
            examenes: ["Análisis de sangre cardíacos", "Prueba de esfuerzo"]
        },
        "cardiología intervencionista pediátrica": {
            descripcion: "Procedimientos mínimamente invasivos para el corazón infantil.",
            servicios: ["Cateterismo cardíaco", "Angioplastia", "Cierre de defectos cardíacos"],
            examenes: ["Estudios hemodinámicos"]
        },
        "cirugía cardiovascular pediátrica": {
            descripcion: "Intervenciones quirúrgicas complejas para el corazón de los niños.",
            servicios: ["Cirugía de corrección de defectos congénitos", "Reparación de válvulas", "Trasplante cardíaco (si aplica)"],
            examenes: ["Estudios pre-quirúrgicos completos"]
        },
        "cirugía pediátrica y urológica": {
            descripcion: "Procedimientos quirúrgicos generales y del sistema urinario en niños.",
            servicios: ["Cirugía abdominal pediátrica", "Cirugía urológica pediátrica", "Circuncisión"],
            examenes: ["Análisis de orina", "Estudios de imagen"]
        },
        "cirugía plástica reconstructiva": {
            descripcion: "Corrección de malformaciones y lesiones en niños.",
            servicios: ["Reparación de labio leporino y paladar hendido", "Cirugía de quemaduras", "Corrección de anomalías congénitas"],
            examenes: ["Evaluación pre-quirúrgica"]
        },
        "dermatología pediátrica": {
            descripcion: "Cuidado de la piel, cabello y uñas específicos para niños.",
            servicios: ["Tratamiento de acné infantil", "Manejo de eccemas", "Diagnóstico de lunares"],
            examenes: ["Biopsia de piel (si es necesario)"]
        },
        "endocrinología pediátrica": {
            descripcion: "Tratamiento de problemas hormonales y de crecimiento en niños.",
            servicios: ["Manejo de diabetes infantil", "Trastornos de tiroides", "Problemas de crecimiento y desarrollo sexual"],
            examenes: ["Pruebas hormonales", "Curvas de crecimiento"]
        },
        "gastroenterología pediátrica": {
            descripcion: "Diagnóstico y tratamiento de enfermedades digestivas en niños.",
            servicios: ["Manejo de reflujo gastroesofágico", "Enfermedad celíaca", "Dolor abdominal crónico"],
            examenes: ["Endoscopia pediátrica", "Pruebas de intolerancia"]
        },
        "nefrología pediátrica": {
            descripcion: "Cuidado y tratamiento de enfermedades renales en la infancia.",
            servicios: ["Manejo de infecciones urinarias recurrentes", "Enfermedad renal crónica", "Hipertensión renal"],
            examenes: ["Análisis de orina", "Ultrasonido renal"]
        },
        "neurología pediátrica": {
            descripcion: "Manejo de trastornos neurológicos en la infancia.",
            servicios: ["Diagnóstico de epilepsia", "Trastornos del desarrollo", "Cefaleas"],
            examenes: ["Electroencefalograma (EEG)", "Resonancia magnética"]
        },
        "otorrinolaringología pediátrica": {
            descripcion: "Salud de oídos, nariz y garganta para niños.",
            servicios: ["Cirugía de amígdalas y adenoides", "Problemas de audición", "Infecciones de oído"],
            examenes: ["Audiometría"]
        },
        "alergia e inmunología clínica pediátrica": {
            descripcion: "Diagnóstico y tratamiento de alergias y problemas inmunes en niños.",
            servicios: ["Pruebas de alergia", "Manejo de asma", "Tratamiento de inmunodeficiencias"],
            examenes: ["Pruebas cutáneas de alergia", "Estudios de inmunoglobulinas"]
        },
        "anestesiología pediátrica": {
            descripcion: "Manejo seguro de la anestesia en procedimientos infantiles.",
            servicios: ["Anestesia general", "Sedación consciente", "Manejo del dolor postoperatorio"],
            examenes: ["Evaluación pre-anestésica"]
        },
        "anestesiología cardiovascular congénita": {
            descripcion: "Anestesia especializada para cirugías de corazón congénitas en niños.",
            servicios: ["Anestesia para cirugías complejas de corazón", "Monitoreo intensivo"],
            examenes: ["Evaluación pre-anestésica cardíaca"]
        },
        "cuidados intensivos pediátricos (ucip)": {
            descripcion: "Atención crítica y avanzada para niños en estado delicado.",
            servicios: ["Monitoreo intensivo", "Soporte vital", "Manejo de emergencias pediátricas"],
            examenes: ["Análisis de laboratorio urgentes", "Imágenes diagnósticas"]
        },
        "epidemiología": {
            descripcion: "Estudio y control de enfermedades para la salud pública infantil.",
            servicios: ["Vigilancia epidemiológica", "Investigación de brotes", "Programas de prevención"],
            examenes: []
        },
        "infectología pediátrica": {
            descripcion: "Diagnóstico y tratamiento de infecciones en niños.",
            servicios: ["Manejo de infecciones virales y bacterianas", "Enfermedades tropicales", "Consejería sobre vacunas"],
            examenes: ["Cultivos", "Pruebas serológicas"]
        },
        "medicina nuclear pediátrica": {
            descripcion: "Uso de material radiactivo para diagnóstico en niños.",
            servicios: ["Gammagrafías óseas", "Estudios renales con isótopos", "PET/CT (si aplica)"],
            examenes: ["Administración de radiofármacos"]
        },
        "neurofisiología pediátrica": {
            descripcion: "Estudio de la función cerebral y nerviosa en niños.",
            servicios: ["Electroencefalogramas (EEG)", "Estudios de conducción nerviosa", "Potenciales evocados"],
            examenes: ["Pruebas de función neurológica"]
        },
        "radiología e imágenes pediátricas": {
            descripcion: "Diagnóstico por imágenes seguro y preciso para niños.",
            servicios: ["Rayos X", "Ultrasonido", "Resonancia Magnética (RM)", "Tomografía Computarizada (TC)"],
            examenes: ["Estudios de imagen con o sin contraste"]
        },
        "farmacia hospitalaria": {
            descripcion: "Dispensación segura de medicamentos especializados para niños.",
            servicios: ["Preparación de fórmulas individualizadas", "Consejería farmacéutica", "Manejo de medicamentos de alto riesgo"],
            examenes: []
        },
        "fisioterapia pediátrica": {
            descripcion: "Rehabilitación y desarrollo motor para niños.",
            servicios: ["Terapia física", "Estimulación temprana", "Rehabilitación post-quirúrgica"],
            examenes: ["Evaluación funcional"]
        },
        "laboratorio clínico pediátrico": {
            descripcion: "Análisis clínicos precisos adaptados para niños.",
            servicios: ["Análisis de sangre", "Análisis de orina", "Cultivos"],
            examenes: ["Amplia gama de pruebas de laboratorio"]
        },
        "nutrición pediátrica": {
            descripcion: "Guía para una alimentación saludable y balanceada en la niñez.",
            servicios: ["Asesoramiento nutricional", "Planes de alimentación para condiciones específicas (ej. alergias, obesidad)", "Manejo de la desnutrición"],
            examenes: ["Evaluación antropométrica"]
        },
        "odontopediatría": {
            descripcion: "Salud bucal y prevención de caries para los más pequeños.",
            servicios: ["Limpieza dental", "Selladores", "Tratamiento de caries", "Flúor"],
            examenes: ["Revisión dental", "Radiografías dentales"]
        },
        "psicología pediátrica": {
            descripcion: "Apoyo emocional y desarrollo psicológico infantil.",
            servicios: ["Evaluación del desarrollo", "Terapia de juego", "Manejo de ansiedad y depresión infantil", "Apoyo a padres"],
            examenes: ["Pruebas psicológicas"]
        },

        // --- Especialidades de Trauma Centro ---
        "traumatología y ortopedia": {
            descripcion: "Manejo integral de fracturas, esguinces, luxaciones, lesiones musculares y de ligamentos. Incluye cirugías reconstructivas y de reemplazo articular.",
            servicios: ["Reducción de fracturas (abierta/cerrada)", "Cirugía artroscópica", "Reemplazo de cadera/rodilla", "Manejo de lesiones deportivas"],
            examenes: ["Rayos X", "Resonancia magnética (RM)", "Tomografía computarizada (TC)", "Artografía"]
        },
        "cirugía de trauma": {
            descripcion: "Intervenciones quirúrgicas urgentes para tratar lesiones graves causadas por accidentes, heridas o cualquier tipo de traumatismo.",
            servicios: ["Laparotomía exploratoria por trauma", "Toracotomía de emergencia", "Reparación de órganos lesionados", "Control de hemorragias"],
            examenes: ["FAST (Focused Assessment with Sonography for Trauma)", "Angiografía", "Análisis de sangre urgentes"]
        },
        "neurocirugía": {
            descripcion: "Tratamiento quirúrgico de lesiones cerebrales, de la columna vertebral y de los nervios periféricos, incluyendo traumas craneoencefálicos y medulares.",
            servicios: ["Cirugía de trauma craneal", "Fijación de fracturas vertebrales", "Extracción de hematomas cerebrales", "Descompresión medular"],
            examenes: ["Tomografía cerebral (CT)", "Resonancia magnética de columna", "Angiografía cerebral"]
        },
        "emergencias 24/7": {
            descripcion: "Atención médica inmediata y continua para cualquier tipo de trauma o urgencia, disponible las 24 horas del día, los 7 días de la semana.",
            servicios: ["Evaluación y estabilización de pacientes críticos", "Manejo inicial de traumatismos", "Soporte vital avanzado"],
            examenes: ["Pruebas de laboratorio rápidas", "Radiografías de emergencia", "Electrocardiograma (ECG)"]
        },
        "cuidados intensivos (uci)": {
            descripcion: "Monitoreo y soporte vital avanzado para pacientes en estado crítico debido a lesiones graves o complicaciones post-trauma.",
            servicios: ["Ventilación mecánica", "Monitoreo hemodinámico", "Manejo de choque", "Soporte multiorgánico"],
            examenes: ["Gases arteriales", "Cultivos", "Monitoreo de la presión intracraneal"]
        },
        "anestesiología": {
            descripcion: "Administración segura de anestesia y manejo del dolor durante procedimientos quirúrgicos de trauma y post-operatorios.",
            servicios: ["Anestesia general", "Anestesia regional", "Sedación consciente", "Manejo del dolor agudo"],
            examenes: ["Evaluación pre-anestésica", "Análisis de riesgo anestésico"]
        },
        "radiología e imágenes": {
            descripcion: "Diagnóstico avanzado mediante el uso de tecnologías de imagen para identificar y evaluar lesiones internas con precisión.",
            servicios: ["Rayos X", "Tomografía computarizada (CT)", "Resonancia magnética (RM)", "Ultrasonido"],
            examenes: ["Estudios con y sin contraste", "Imágenes 3D"]
        },
        "laboratorio clínico": {
            descripcion: "Análisis rápidos y precisos de muestras biológicas para apoyar el diagnóstico, seguimiento y tratamiento de pacientes con trauma.",
            servicios: ["Biometría hemática completa", "Química sanguínea", "Pruebas de coagulación", "Tipificación sanguínea"],
            examenes: ["Análisis de sangre", "Análisis de orina", "Cultivos"]
        },
        "banco de sangre": {
            descripcion: "Suministro oportuno y seguro de sangre y sus componentes (plasma, plaquetas) esenciales para transfusiones urgentes en casos de trauma y cirugías.",
            servicios: ["Transfusión de sangre", "Suministro de componentes sanguíneos", "Pruebas de compatibilidad"],
            examenes: ["Tipificación y cribado de sangre"]
        },
        "rehabilitación y fisioterapia": {
            descripcion: "Programas de recuperación funcional diseñados para restaurar la movilidad, fuerza y capacidad en pacientes post-trauma.",
            servicios: ["Terapia física individualizada", "Rehabilitación de lesiones medulares", "Ejercicios terapéuticos", "Hidroterapia"],
            examenes: ["Evaluación funcional y de movilidad", "Pruebas de fuerza muscular"]
        },
        "medicina interna": {
            descripcion: "Manejo de condiciones médicas complejas y comorbilidades en pacientes traumatizados, asegurando un cuidado integral durante la hospitalización.",
            servicios: ["Manejo de enfermedades crónicas", "Diagnóstico de condiciones médicas asociadas", "Control de infecciones sistémicas"],
            examenes: ["Perfiles metabólicos", "Estudios cardiovasculares", "Evaluación de función orgánica"]
        },
        "nutrición clínica": {
            descripcion: "Soporte nutricional vital y personalizado para la recuperación de pacientes con trauma, optimizando la cicatrización y el estado general.",
            servicios: ["Evaluación nutricional", "Planes de alimentación especializados", "Nutrición enteral y parenteral", "Manejo de dietas terapéuticas"],
            examenes: ["Evaluación antropométrica", "Análisis de micronutrientes"]
        },

        // --- Especialidades de IHSS - Periférico La Granja ---
        "medicina familiar": {
            descripcion: "Atención médica integral y continuada para individuos y familias, enfocada en la prevención, el diagnóstico temprano y el manejo de enfermedades crónicas.",
            servicios: ["Consultas médicas generales y de seguimiento", "Control de enfermedades crónicas (diabetes, hipertensión)", "Chequeos preventivos y de salud familiar", "Orientación en salud y bienestar"],
            examenes: ["Examen físico completo", "Control de presión arterial", "Glicemia", "Perfil lipídico"]
        },
        "odontología": {
            descripcion: "Cuidado completo de la salud bucal para todas las edades, incluyendo tratamientos preventivos, restaurativos y educativos.",
            servicios: ["Limpieza dental profesional y profilaxis", "Empastes (calzas) y restauraciones dentales", "Extracciones dentales simples", "Fluorización y selladores dentales", "Educación sobre higiene bucal"],
            examenes: ["Revisión bucal completa", "Radiografías dentales (periapicales, aleta de mordida)"]
        },
        "dermatología": {
            descripcion: "Diagnóstico y tratamiento de enfermedades que afectan la piel, el cabello y las uñas, así como la prevención de afecciones cutáneas.",
            servicios: ["Tratamiento de acné, eccemas y dermatitis", "Diagnóstico y manejo de infecciones cutáneas (hongos, bacterias)", "Revisión de lunares y lesiones cutáneas", "Biopsias de piel (si es necesario)"],
            examenes: ["Examen visual de la piel", "Dermatoscopia", "Cultivos de piel (para infecciones)", "Biopsia de piel"]
        },
        "nutrición": {
            descripcion: "Asesoramiento profesional para una alimentación saludable y balanceada, adaptada a las necesidades individuales, condiciones de salud y objetivos específicos (pérdida de peso, control de enfermedades).",
            servicios: ["Evaluación nutricional personalizada", "Elaboración de planes de alimentación y dietas terapéuticas", "Consejería para el control de peso (obesidad, desnutrición)", "Educación nutricional para enfermedades crónicas"],
            examenes: ["Evaluación antropométrica (peso, talla, IMC)", "Análisis de composición corporal", "Historial dietético"]
        },
        "psicología": {
            descripcion: "Apoyo en salud mental y bienestar emocional a través de terapia individual, de pareja y familiar, para mejorar la calidad de vida.",
            servicios: ["Terapia individual para ansiedad, depresión, estrés", "Terapia de pareja y familiar", "Manejo de crisis y apoyo emocional", "Evaluación y orientación psicológica"],
            examenes: ["Pruebas psicológicas estandarizadas (si aplican)", "Entrevista clínica"]
        },
        "fisioterapia": {
            descripcion: "Programas de rehabilitación física diseñados para restaurar la movilidad, reducir el dolor, mejorar la fuerza y la función después de lesiones, cirugías o condiciones crónicas.",
            servicios: ["Terapia manual y masajes terapéuticos", "Ejercicios terapéuticos y reeducación postural", "Electroterapia y termoterapia", "Rehabilitación post-quirúrgica"],
            examenes: ["Evaluación funcional del movimiento", "Pruebas de rango de movilidad y fuerza muscular"]
        },
        "farmacia": {
            descripcion: "Dispensación de medicamentos recetados a los asegurados del IHSS, garantizando el acceso oportuno y el uso correcto de la medicación, además de ofrecer consejería farmacéutica.",
            servicios: ["Dispensación de recetas médicas (IHSS)", "Orientación sobre el uso adecuado de medicamentos", "Información sobre interacciones y efectos secundarios", "Control de inventario de fármacos"],
            examenes: []
        },
        "laboratorio clínico": {
            descripcion: "Realización de una amplia gama de análisis de sangre, orina y otros exámenes de laboratorio esenciales para el diagnóstico, seguimiento y prevención de enfermedades.",
            servicios: ["Análisis de sangre (biometría hemática, química sanguínea, perfil hepático, perfil renal)", "Análisis de orina (uroanálisis, urocultivo)", "Pruebas de glucosa y colesterol", "Cultivos microbiológicos"],
            examenes: ["Biometría hemática completa", "Química sanguínea", "Examen general de orina", "Cultivos"]
        },
        "toma de muestras": {
            descripcion: "Servicio especializado para la recolección de muestras biológicas (sangre, orina, heces, secreciones) de manera segura y eficiente para su posterior análisis en el laboratorio.",
            servicios: ["Extracción de sangre (venopunción)", "Recolección de muestras de orina y heces", "Preparación de muestras para transporte al laboratorio"],
            examenes: []
        },
        "vacunación": {
            descripcion: "Programas de inmunización para la prevención de enfermedades infecciosas, administrando vacunas según el esquema nacional de salud para niños y adultos.",
            servicios: ["Administración de vacunas infantiles (rutina)", "Vacunas para adultos (influenza, tétanos, etc.)", "Registro de vacunación y seguimiento"],
            examenes: []
        },
        "pediatría": {
            descripcion: "Atención médica integral para niños y adolescentes, desde la prevención hasta el tratamiento de enfermedades, promoviendo un crecimiento y desarrollo saludables. Incluye consultas de control, vacunación y manejo de patologías comunes.",
            servicios: ["Controles de niño sano", "Administración de vacunas", "Manejo de enfermedades respiratorias y gastrointestinales infantiles", "Orientación sobre nutrición y desarrollo"],
            examenes: ["Evaluación de peso y talla", "Examen físico completo", "Pruebas de detección de desarrollo"]
        },
        "ginecología y obstetricia": {
            descripcion: "Cuidado integral de la salud femenina en todas las etapas de la vida, incluyendo control prenatal, atención al parto y postparto, planificación familiar y manejo de enfermedades ginecológicas.",
            servicios: ["Consultas ginecológicas de rutina", "Control prenatal y ecografías obstétricas", "Planificación familiar y colocación de métodos anticonceptivos", "Diagnóstico y tratamiento de infecciones ginecológicas"],
            examenes: ["Papanicolaou (citología)", "Ultrasonido pélvico/obstétrico", "Exámenes de laboratorio prenatal", "Colposcopia (si indicada)"]
        },

        // --- Especialidades para Hospital Psiquiátrico Santa Rosita ---
        "psiquiatría general": {
            descripcion: "Diagnóstico, tratamiento y prevención de trastornos mentales, emocionales y del comportamiento en adultos, utilizando enfoques farmacológicos y psicoterapéuticos.",
            servicios: ["Evaluación psiquiátrica completa", "Manejo de la medicación", "Psicoterapia individual y grupal", "Seguimiento de trastornos de ánimo, ansiedad, psicóticos"],
            examenes: ["Evaluación clínica", "Pruebas de laboratorio para descartar causas físicas", "Escalas de valoración psiquiátrica"]
        },
        "psiquiatría infanto-juvenil": {
            descripcion: "Atención especializada en salud mental para niños y adolescentes, abordando trastornos del desarrollo, emocionales, de conducta y del aprendizaje en un contexto familiar y escolar.",
            servicios: ["Diagnóstico de trastornos del neurodesarrollo (TDAH, TEA)", "Manejo de trastornos de conducta y emocionales en niños", "Terapia familiar y orientación a padres", "Farmacoterapia pediátrica (si necesaria)"],
            examenes: ["Evaluación del desarrollo y comportamiento", "Entrevistas con padres y educadores", "Pruebas neuropsicológicas (si indicadas)"]
        },
        "psicología clínica": {
            descripcion: "Evaluación y terapia para individuos, parejas y familias, enfocada en la resolución de problemas emocionales, conductuales y relacionales, promoviendo el bienestar psicológico.",
            servicios: ["Terapia cognitivo-conductual (TCC)", "Terapia de apoyo", "Manejo del estrés y la ansiedad", "Evaluación psicodiagnóstica"],
            examenes: ["Entrevista clínica", "Aplicación de tests psicológicos (personalidad, inteligencia)"]
        },
        "neuropsicología": {
            descripcion: "Estudio de la relación entre el cerebro y el comportamiento. Realiza evaluaciones para identificar y cuantificar déficits cognitivos causados por lesiones cerebrales, enfermedades neurológicas o trastornos del neurodesarrollo.",
            servicios: ["Evaluación de funciones cognitivas (memoria, atención, lenguaje)", "Diagnóstico de demencias y deterioro cognitivo", "Rehabilitación neurocognitiva", "Evaluación de trastornos del aprendizaje"],
            examenes: ["Baterías neuropsicológicas estandarizadas", "Pruebas de memoria, atención, funciones ejecutivas"]
        },
        "terapia ocupacional": {
            descripcion: "Rehabilitación centrada en ayudar a las personas a recuperar, desarrollar o mantener habilidades para realizar actividades significativas de la vida diaria, mejorando la independencia y calidad de vida.",
            servicios: ["Entrenamiento en actividades de autocuidado", "Adaptación del entorno y uso de productos de apoyo", "Rehabilitación de habilidades sociales y laborales", "Actividades terapéuticas y recreativas"],
            examenes: ["Evaluación de desempeño ocupacional", "Observación funcional"]
        },
        "terapia familiar y de pareja": {
            descripcion: "Intervención terapéutica que aborda dinámicas y problemas en las relaciones familiares y de pareja, facilitando la comunicación, la resolución de conflictos y el fortalecimiento de los vínculos.",
            servicios: ["Sesiones conjuntas para la familia o pareja", "Manejo de crisis familiares", "Apoyo en transiciones vitales (divorcio, duelo)", "Mejora de patrones de interacción"],
            examenes: ["Entrevista familiar/pareja", "Genograma"]
        },
        "psicogeriatría": {
            descripcion: "Atención psiquiátrica especializada en el diagnóstico y tratamiento de trastornos mentales en personas mayores, considerando las particularidades del envejecimiento y las comorbilidades médicas.",
            servicios: ["Manejo de depresión y ansiedad en la tercera edad", "Diagnóstico y tratamiento de demencias", "Control de trastornos del sueño en ancianos", "Apoyo a cuidadores"],
            examenes: ["Evaluación geriátrica integral", "Pruebas cognitivas específicas para mayores", "Descarte de causas orgánicas de síntomas psiquiátricos"]
        },
        "adicciones": {
            descripcion: "Programas integrales para la prevención, diagnóstico y tratamiento de dependencias a sustancias (alcohol, drogas) y conductas (juego, internet), con un enfoque en la rehabilitación y la reinserción social.",
            servicios: ["Desintoxicación supervisada", "Terapia individual y grupal para adicciones", "Programas de prevención de recaídas", "Apoyo familiar"],
            examenes: ["Pruebas de detección de sustancias", "Evaluación de la severidad de la adicción"]
        },
        "terapia grupal": {
            descripcion: "Sesiones terapéuticas facilitadas por profesionales donde un grupo de personas con experiencias o problemas similares se reúne para compartir, recibir apoyo y desarrollar estrategias de afrontamiento.",
            servicios: ["Espacios de apoyo para trastornos específicos", "Desarrollo de habilidades sociales", "Reducción del aislamiento", "Promoción de la empatía y comprensión mutua"],
            examenes: []
        },
        "nutrición y dietética": {
            descripcion: "Asesoramiento nutricional personalizado para apoyar la salud mental y física de los pacientes, optimizando la dieta para mejorar el estado de ánimo, la energía y la recuperación.",
            servicios: ["Evaluación nutricional", "Planes de alimentación para trastornos de la conducta alimentaria", "Manejo de efectos secundarios de medicación relacionados con el peso", "Educación sobre dieta y salud cerebral"],
            examenes: ["Evaluación antropométrica", "Historial dietético"]
        },
        "trabajo social": {
            descripcion: "Proporciona apoyo psicosocial y recursos a pacientes y sus familias para facilitar su adaptación al tratamiento, mejorar su funcionamiento social y su reintegración en la comunidad.",
            servicios: ["Gestión de recursos sociales y comunitarios", "Apoyo en la resolución de problemas familiares y económicos", "Facilitación de acceso a servicios de salud y rehabilitación", "Orientación en trámites legales relacionados con la salud mental"],
            examenes: ["Evaluación social y familiar"]
        },
        "hospitalización psiquiátrica": {
            descripcion: "Internamiento en un entorno seguro y terapéutico para pacientes con trastornos mentales graves o en crisis, que requieren monitoreo intensivo, estabilización y tratamiento integral.",
            servicios: ["Atención psiquiátrica 24/7", "Manejo de crisis agudas", "Terapia individual y grupal intensiva", "Recreación dirigida y terapia ocupacional en un ambiente controlado"],
            examenes: ["Evaluación psiquiátrica diaria", "Monitoreo de medicación", "Exámenes de laboratorio según necesidad clínica"]
        },
        "terapia electroconvulsiva (tec)": {
            descripcion: "Procedimiento médico seguro y efectivo para el tratamiento de trastornos psiquiátricos graves y resistentes a otros tratamientos, como depresión mayor, trastorno bipolar y esquizofrenia catatónica.",
            servicios: ["Aplicación de TEC bajo anestesia y monitoreo médico", "Evaluación pre-TEC y post-TEC", "Seguimiento psiquiátrico continuo"],
            examenes: ["Evaluación cardiológica pre-TEC", "Exámenes de laboratorio pre-TEC"]
        },
        "farmacia hospitalaria": {
            descripcion: "Dispensación segura y controlada de psicofármacos y otros medicamentos, asegurando la adherencia al tratamiento y minimizando riesgos, con asesoramiento farmacéutico especializado para pacientes psiquiátricos.",
            servicios: ["Preparación y dispensación de medicación personalizada", "Monitoreo de interacciones medicamentosas", "Consejería sobre el uso de psicofármacos", "Gestión de inventario de medicamentos controlados"],
            examenes: []
        },

        // --- Especialidades para HOSPIMED ---
        "cardiología": {
            descripcion: "Diagnóstico, tratamiento y prevención de enfermedades del corazón y del sistema circulatorio en adultos.",
            servicios: ["Electrocardiograma (ECG)", "Ecocardiograma", "Prueba de esfuerzo", "Monitoreo Holter y de presión arterial", "Consulta cardiológica"],
            examenes: ["Perfil lipídico", "Enzimas cardíacas", "Glucosa en sangre"]
        },
        "cirugía general": {
            descripcion: "Realización de procedimientos quirúrgicos para una amplia variedad de afecciones abdominales, de tejidos blandos, hernias, y otras patologías generales.",
            servicios: ["Cirugía de apéndice", "Cirugía de vesícula biliar (colecistectomía)", "Reparación de hernias", "Cirugía de colon y recto", "Extirpación de tumores de piel"],
            examenes: ["Análisis preoperatorios (biometría, química sanguínea, coagulación)", "Estudios de imagen (ultrasonido, tomografía)"]
        },
        "oftalmología": {
            descripcion: "Diagnóstico, tratamiento y prevención de enfermedades de los ojos y del sistema visual.",
            servicios: ["Examen de la vista completo", "Detección y tratamiento de cataratas y glaucoma", "Corrección de defectos refractivos (lentes)", "Cirugía ocular (si aplica)", "Manejo de enfermedades de la retina"],
            examenes: ["Agudeza visual", "Tonometría (presión ocular)", "Fondo de ojo", "Campimetría"]
        },
        "otorrinolaringología": {
            descripcion: "Diagnóstico y tratamiento de enfermedades del oído, nariz, garganta y estructuras relacionadas de la cabeza y el cuello.",
            servicios: ["Timpanometría", "Cirugía de amígdalas y adenoides", "Tratamiento de sinusitis", "Evaluación de la audición", "Manejo de vértigo"],
            examenes: ["Audiometría", "Endoscopia nasal o laríngea", "Cultivo faríngeo"]
        },
        "neurología": {
            descripcion: "Diagnóstico y tratamiento de trastornos que afectan el cerebro, la médula espinal y el sistema nervioso periférico.",
            servicios: ["Manejo de migrañas y cefaleas", "Diagnóstico de epilepsia", "Tratamiento de enfermedades cerebrovasculares (accidentes cerebrovasculares)", "Manejo de trastornos de movimiento (Parkinson)"],
            examenes: ["Electroencefalograma (EEG)", "Resonancia magnética cerebral (RM)", "Tomografía computarizada cerebral (TC)", "Estudios de conducción nerviosa"]
        },
        "gastroenterología": {
            descripcion: "Diagnóstico y tratamiento de enfermedades del esófago, estómago, intestino delgado, colon, hígado, páncreas y vesícula biliar.",
            servicios: ["Endoscopia digestiva alta y baja (colonoscopia)", "Tratamiento de úlceras y gastritis", "Manejo de enfermedades inflamatorias intestinales (Crohn, colitis ulcerosa)", "Diagnóstico de hepatitis"],
            examenes: ["Pruebas de función hepática", "Análisis de heces", "Pruebas de aliento", "Biopsias digestivas"]
        },
        "urología": {
            descripcion: "Diagnóstico y tratamiento de enfermedades del sistema urinario en hombres y mujeres, y del sistema reproductor masculino.",
            servicios: ["Tratamiento de infecciones urinarias recurrentes", "Manejo de cálculos renales y vesicales", "Diagnóstico y tratamiento de problemas de próstata", "Cirugía urológica (si necesaria)"],
            examenes: ["Análisis de orina (uroanálisis, urocultivo)", "Antígeno Prostático Específico (PSA)", "Ultrasonido renal y vesical"]
        },
        "endocrinología": {
            descripcion: "Diagnóstico y tratamiento de trastornos del sistema endocrino, que incluyen problemas hormonales y metabólicos como diabetes, enfermedades de la tiroides, y trastornos suprarrenales.",
            servicios: ["Manejo de diabetes tipo 1 y 2", "Tratamiento de hipotiroidismo/hipertiroidismo", "Evaluación de trastornos de crecimiento", "Manejo de osteoporosis"],
            examenes: ["Pruebas de glucosa y hemoglobina glicosilada (HbA1c)", "Perfiles tiroideos (TSH, T3, T4)", "Niveles hormonales"]
        },
        "hospitalización": {
            descripcion: "Servicio de internamiento médico para pacientes que requieren supervisión, tratamiento o recuperación continua en un ambiente hospitalario.",
            servicios: ["Monitoreo de signos vitales 24/7", "Administración de medicamentos intravenosos", "Cuidados de enfermería especializados", "Rehabilitación temprana", "Atención médica constante"],
            examenes: ["Análisis de laboratorio diarios", "Imágenes de seguimiento (según necesidad)"]
        },
        "pediatría": {
            descripcion: "Salud y desarrollo integral de niños y adolescentes, desde el nacimiento hasta la adolescencia, incluyendo controles, vacunas y manejo de enfermedades comunes.",
            servicios: ["Controles de niño sano", "Vacunación", "Tratamiento de infecciones comunes", "Orientación para padres"],
            examenes: ["Peso y talla", "Examen físico completo"]
        },
        "dermatología": {
            descripcion: "Cuidado y tratamiento de enfermedades de la piel, cabello y uñas, así como la prevención de afecciones cutáneas y estéticas.",
            servicios: ["Tratamiento de acné y rosácea", "Manejo de eccemas y dermatitis", "Detección temprana de cáncer de piel", "Crioterapia", "Biopsia de piel"],
            examenes: ["Examen visual de la piel", "Dermatoscopia", "Biopsia de piel (si es necesario)"]
        },
        "rayos x e imágenes": {
            descripcion: "Estudios radiológicos y de imagen avanzados para un diagnóstico preciso de diversas condiciones médicas, incluyendo ultrasonido, tomografía y resonancia magnética.",
            servicios: ["Radiografías simples", "Ultrasonidos abdominales, pélvicos, tiroideos", "Tomografías computarizadas (TC)", "Resonancias magnéticas (RM)"],
            examenes: ["Estudios de imagen con o sin contraste"]
        },
        // Fin de Especialidades para HOSPIMED

        // --- Especialidades para Clínica de Especialidades Médicas Santa Teresa ---
        "ginecología (santa teresa)": {
            descripcion: "Atención especializada en salud femenina, incluyendo control prenatal, planificación familiar, diagnóstico y tratamiento de enfermedades ginecológicas y atención durante la menopausia, con un enfoque integral y personalizado.",
            servicios: ["Consultas ginecológicas de rutina", "Papanicolaou y colposcopia", "Control prenatal y ecografía obstétrica", "Inserción y retiro de métodos anticonceptivos", "Manejo de infecciones ginecológicas y trastornos menstruales"],
            examenes: ["Examen pélvico", "Papanicolaou", "Ultrasonido ginecológico/obstétrico", "Análisis hormonales"]
        },
        "traumatología (santa teresa)": {
            descripcion: "Diagnóstico y tratamiento de lesiones y enfermedades del sistema musculoesquelético (huesos, articulaciones, ligamentos, músculos), incluyendo fracturas, esguinces, tendinitis y problemas crónicos, buscando restaurar la función y movilidad.",
            servicios: ["Diagnóstico y manejo de fracturas y luxaciones", "Tratamiento de lesiones deportivas", "Infiltraciones articulares y de tejidos blandos", "Rehabilitación post-lesión", "Cirugía artroscópica (derivación a especialista si es compleja)"],
            examenes: ["Radiografías", "Resonancia Magnética (RM)", "Tomografía Computarizada (TC)", "Ultrasonido musculoesquelético"]
        },
        "imágenes diagnósticas (santa teresa)": {
            descripcion: "Realización de estudios de imagen avanzados para un diagnóstico preciso de diversas condiciones médicas en distintas partes del cuerpo, utilizando tecnología moderna para visualización interna.",
            servicios: ["Rayos X digitales", "Ultrasonido general (abdominal, pélvico, tiroides, etc.)", "Densitometría ósea", "Mamografía (derivación si es necesario estudios avanzados)"],
            examenes: ["Estudios de imagen con y sin contraste oral o intravenoso"]
        },
        // Fin de Especialidades para Clínica de Especialidades Médicas Santa Teresa

        // --- Especialidades para Centro Oncológico Hondureño ---
        "oncología médica": {
            descripcion: "Diagnóstico, tratamiento y seguimiento de pacientes con cáncer utilizando quimioterapia, inmunoterapia, terapia hormonal y terapias dirigidas, personalizando el enfoque según el tipo de cáncer y las características del paciente.",
            servicios: ["Administración de quimioterapia intravenosa y oral", "Prescripción de inmunoterapia", "Manejo de terapias dirigidas", "Control de síntomas y efectos secundarios del tratamiento", "Seguimiento oncológico a largo plazo"],
            examenes: ["Biopsias (para diagnóstico molecular)", "Marcadores tumorales en sangre", "Estudios de imagen (TC, RM, PET/CT para seguimiento)"]
        },
        "radioterapia": {
            descripcion: "Tratamiento del cáncer mediante el uso de radiación de alta energía para destruir células cancerosas y reducir tumores, minimizando el daño a tejidos sanos circundantes, con técnicas avanzadas para mayor precisión.",
            servicios: ["Radioterapia de intensidad modulada (IMRT)", "Radiocirugía estereotáctica (SRS/SBRT)", "Braquiterapia (interna)", "Planificación de tratamiento 3D y 4D", "Radioterapia paliativa para el control de síntomas"],
            examenes: ["Simulación con TC para planificación", "Dosimetría y cálculo de dosis de radiación"]
        },
        "cirugía oncológica": {
            descripcion: "Extirpación quirúrgica de tumores y tejidos cancerosos, así como ganglios linfáticos afectados, con el objetivo de curar la enfermedad o controlar su progresión, con un enfoque en la preservación de la función y la calidad de vida.",
            servicios: ["Resección de tumores sólidos (mama, colon, pulmón, etc.)", "Cirugía reconstructiva post-oncológica", "Biopsias quirúrgicas (incisionales, excisionales)", "Linfadenectomía (extirpación de ganglios)", "Cirugía paliativa"],
            examenes: ["Evaluación preoperatoria completa", "Biopsia por congelación durante cirugía", "Estudios de imagen para planificación quirúrgica"]
        },
        "patología oncológica": {
            descripcion: "Análisis microscópico detallado de tejidos y células para diagnosticar el cáncer, determinar su tipo, grado y estadio, y evaluar la presencia de marcadores moleculares, lo cual es fundamental para guiar el tratamiento.",
            servicios: ["Biopsias de tejido (tru-cut, incisional, excisional)", "Citologías (líquidos, aspirados)", "Estudios de inmunohistoquímica", "Análisis moleculares para mutaciones genéticas (ej. EGFR, KRAS)", "Revisión de segundas opiniones de casos complejos"],
            examenes: ["Análisis histopatológico", "Citopatología", "Hibridación in situ (FISH)", "Secuenciación de nueva generación (NGS)"]
        },
        "oncología pediátrica": {
            descripcion: "Tratamiento multidisciplinario del cáncer en niños y adolescentes, abordando leucemias, tumores cerebrales, linfomas y sarcomas, con un enfoque en la curación, minimizando los efectos a largo plazo en el crecimiento y desarrollo.",
            servicios: ["Quimioterapia pediátrica", "Trasplante de médula ósea (derivación si es necesario)", "Manejo de tumores sólidos infantiles", "Soporte nutricional y psicológico para niños y familias", "Programas de supervivencia a largo plazo"],
            examenes: ["Aspirado y biopsia de médula ósea", "Punción lumbar", "Estudios de imagen pediátricos"]
        },
        "ginecología oncológica": {
            descripcion: "Diagnóstico y tratamiento quirúrgico y médico de cánceres del sistema reproductor femenino (cáncer de ovario, cérvix, endometrio, vulva, vagina), con un enfoque en la cirugía radical y la preservación de la fertilidad cuando sea posible.",
            servicios: ["Cirugía de cáncer de ovario y cérvix", "Histerectomía radical", "Linfadenectomía pélvica", "Quimioterapia intraluminal (si aplica)", "Colposcopia y biopsia de cérvix"],
            examenes: ["Papanicolaou (prueba de VPH)", "Ultrasonido pélvico", "Marcadores tumorales (CA-125)", "Biopsia endometrial"]
        },
        "hematología oncológica": {
            descripcion: "Diagnóstico y tratamiento de cánceres de la sangre y la médula ósea, incluyendo leucemias, linfomas y mieloma múltiple, así como trastornos de la coagulación y anemias complejas, con un enfoque en terapias avanzadas.",
            servicios: ["Quimioterapia para leucemias y linfomas", "Manejo de mieloma múltiple", "Trasplante de células madre hematopoyéticas (derivación)", "Biopsia de médula ósea", "Terapias biológicas y dirigidas"],
            examenes: ["Hemograma completo", "Frotis de sangre periférica", "Aspirado y biopsia de médula ósea", "Citometría de flujo", "Estudios citogenéticos y moleculares"]
        },
        "detección temprana y prevención": {
            descripcion: "Programas integrales para identificar el cáncer en sus etapas iniciales y reducir el riesgo de desarrollo de la enfermedad a través de cribado, educación y consejería sobre estilos de vida saludables.",
            servicios: ["Mamografías de cribado", "Papanicolaou y pruebas de VPH", "Colonoscopias de cribado", "Asesoramiento genético oncológico", "Programas de cesación de tabaquismo y educación nutricional"],
            examenes: ["Pruebas de cribado específicas por tipo de cáncer", "Estudios de imagen de prevención"]
        },
        "laboratorio de oncología": {
            descripcion: "Realización de pruebas de laboratorio especializadas para el diagnóstico preciso, caracterización molecular y seguimiento de pacientes con cáncer, incluyendo análisis genéticos y de marcadores tumorales.",
            servicios: ["Pruebas de marcadores tumorales (CEA, CA19-9, PSA, etc.)", "Análisis de mutaciones genéticas (EGFR, ALK, BRAF)", "Estudios de inestabilidad microsatelital (MSI)", "Test de secuenciación de ADN tumoral circulante (biopsia líquida)", "Análisis de expresión de proteínas (PD-L1)"],
            examenes: ["Biopsias para análisis molecular", "Muestras de sangre para pruebas genéticas"]
        },
        "nutrición oncológica": {
            descripcion: "Soporte nutricional especializado para pacientes con cáncer, ayudando a manejar los efectos secundarios del tratamiento, prevenir la desnutrición, mantener la fuerza y mejorar la calidad de vida durante y después de la terapia.",
            servicios: ["Evaluación nutricional personalizada", "Planes de alimentación para manejar náuseas, vómitos, mucositis", "Consejería para el aumento de peso o el manejo de la caquexia", "Soporte nutricional enteral y parenteral", "Educación sobre suplementos y alimentos seguros"],
            examenes: ["Evaluación antropométrica (peso, IMC, pliegues cutáneos)", "Análisis de niveles de proteínas y vitaminas"]
        },
        "psico-oncología": {
            descripcion: "Apoyo psicológico y emocional integral para pacientes con cáncer y sus familias, abordando el impacto emocional del diagnóstico, el tratamiento y la recuperación, y facilitando el afrontamiento de la enfermedad.",
            servicios: ["Terapia individual para manejo de ansiedad, depresión, estrés", "Grupos de apoyo para pacientes y cuidadores", "Estrategias de afrontamiento y relajación", "Manejo de la fatiga relacionada con el cáncer", "Apoyo en el duelo"],
            examenes: ["Evaluación psicológica y emocional", "Cuestionarios de calidad de vida"]
        },
        "clínica del dolor": {
            descripcion: "Manejo especializado del dolor agudo y crónico en pacientes oncológicos, utilizando un enfoque multidisciplinario para mejorar la calidad de vida y permitir un mejor control de los síntomas relacionados con la enfermedad y sus tratamientos.",
            servicios: ["Manejo farmacológico avanzado del dolor", "Bloqueos nerviosos y técnicas intervencionistas para el dolor", "Terapia física y ocupacional para el dolor", "Acupuntura y otras terapias complementarias (si aplica)", "Educación para el paciente y la familia sobre el manejo del dolor"],
            examenes: ["Evaluación exhaustiva del dolor (escalas, historial)", "Estudios de imagen para identificar la causa del dolor (si es necesario)"]
        }
        // Fin de Especialidades para Centro Oncológico Hondureño
    };

    // === LÓGICA DEL MENÚ HAMBURGUESA ===
    const menuToggle = document.querySelector('.menu-toggle');
    const menuHospitales = document.getElementById('menuHospitales');

    if (menuToggle && menuHospitales) {
        menuToggle.addEventListener('click', () => {
            menuHospitales.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        menuHospitales.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    menuHospitales.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            });
        });
    } else {
        console.error("No se encontró el botón de menú o el menú de navegación. Asegúrate de que los IDs y clases son correctos.");
    }

    // === INICIO DE MODIFICACIÓN IMPORTANTE PARA MODAL DE AGENDAR CITA ===
    const btnAbrirModalCita = document.getElementById("abrirModalCita");
    const modalCita = document.createElement("div");
    modalCita.classList.add("modal");
    modalCita.style.display = "none";
    document.body.appendChild(modalCita);

    const modalCitaContent = document.createElement("div");
    modalCitaContent.classList.add("modal-content");
    modalCita.appendChild(modalCitaContent);

    const btnCerrarCita = document.createElement("span");
    btnCerrarCita.textContent = "×";
    btnCerrarCita.classList.add("close-button");
    modalCitaContent.appendChild(btnCerrarCita);

    const tituloCita = document.createElement("h2");
    tituloCita.textContent = "Agendar Cita Médica";
    modalCitaContent.appendChild(tituloCita);

    const formCita = document.createElement("form");
    modalCitaContent.appendChild(formCita);

    function crearCampo(labelText, tipo, nombre, placeholder, parent, atributos = {}) {
        const label = document.createElement("label");
        label.textContent = labelText;
        parent.appendChild(label);

        let input;
        if (tipo === "textarea") {
            input = document.createElement("textarea");
            input.rows = 3;
        } else {
            input = document.createElement("input");
            input.type = tipo;
        }
        input.name = nombre;
        input.id = nombre;
        input.placeholder = placeholder;
        input.required = true;
        Object.entries(atributos).forEach(([key, value]) => {
            input.setAttribute(key, value);
        });
        parent.appendChild(input);
    }

    const hoy = new Date().toISOString().split("T")[0];

    crearCampo("Nombre completo:", "text", "nombre", "Tu nombre completo", formCita);
    crearCampo("Teléfono:", "tel", "telefono", "Tu teléfono", formCita, {
        pattern: "\\d{8,15}",
        title: "Solo números, 8 a 15 dígitos"
    });
    crearCampo("Fecha de la cita:", "date", "fecha", "", formCita, {
        min: hoy
    });
    crearCampo("Hora de la cita:", "time", "hora", "", formCita);
    crearCampo("Motivo:", "textarea", "motivo", "Describe el motivo de la cita", formCita);

    const btnEnviarCita = document.createElement("button");
    btnEnviarCita.type = "submit";
    btnEnviarCita.textContent = "Enviar";
    btnEnviarCita.classList.add("btn-enviar-formulario");
    formCita.appendChild(btnEnviarCita);

    const mensajeCita = document.createElement("div");
    mensajeCita.classList.add("mensaje");
    modalCitaContent.appendChild(mensajeCita);

    if (btnAbrirModalCita) {
        // CORRECCIÓN APLICADA AQUÍ: Se cambió 'btnAbrirModalModalCita' a 'btnAbrirModalCita'
        btnAbrirModalCita.onclick = () => {
            modalCita.style.display = "flex";
            mensajeCita.textContent = "";
            formCita.reset();
        };

        btnCerrarCita.onclick = () => {
            modalCita.style.display = "none";
        };

        window.addEventListener('click', (e) => {
            if (e.target === modalCita) {
                modalCita.style.display = "none";
            }
        });

        formCita.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = formCita.nombre.value.trim();
            const telefono = formCita.telefono.value.trim();
            const fecha = formCita.fecha.value;
            const hora = formCita.hora.value;
            const motivo = formCita.motivo.value.trim();

            if (!nombre || !telefono || !fecha || !hora || !motivo) {
                mensajeCita.style.color = "red";
                mensajeCita.textContent = "Por favor, completa todos los campos.";
                return;
            }

            if (!/^\d{8,15}$/.test(telefono)) {
                mensajeCita.style.color = "red";
                mensajeCita.textContent = "El teléfono debe tener entre 8 y 15 dígitos numéricos.";
                return;
            }

            mensajeCita.style.color = "#28a745";
            mensajeCita.textContent = "¡Cita agendada exitosamente!";

            setTimeout(() => {
                modalCita.style.display = "none";
            }, 2500);
        });
    } else {
        console.warn("El botón con ID 'abrirModalCita' no fue encontrado en el HTML. La funcionalidad de agendar cita no estará disponible.");
    }
    // === FIN DE MODIFICACIÓN IMPORTANTE PARA MODAL DE AGENDAR CITA ===

    // === LÓGICA PARA MODAL DE INFORMACIÓN DE ESPECIALIDAD ===
    const modalInfo = document.createElement("div");
    modalInfo.classList.add("modal");
    modalInfo.style.display = "none";
    document.body.appendChild(modalInfo);

    const modalInfoContent = document.createElement("div");
    modalInfoContent.classList.add("modal-content");
    modalInfo.appendChild(modalInfoContent);

    const btnCerrarInfo = document.createElement("span");
    btnCerrarInfo.textContent = "×";
    btnCerrarInfo.classList.add("close-button");
    modalInfoContent.appendChild(btnCerrarInfo);

    const infoTitulo = document.createElement("h2");
    modalInfoContent.appendChild(infoTitulo);

    const infoDetalles = document.createElement("div");
    modalInfoContent.appendChild(infoDetalles);

    // Eventos para modal de Información
    btnCerrarInfo.onclick = () => {
        modalInfo.style.display = "none";
    };

    window.addEventListener('click', (e) => {
        if (e.target === modalInfo) {
            modalInfo.style.display = "none";
        }
    });

    document.querySelectorAll(".card button").forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".card");
            const especialidadNombre = card.querySelector("h3").textContent.trim().toLowerCase();

            let claveBusqueda = especialidadNombre;

            // Mapeos para asegurar que los nombres en el HTML coincidan con las claves del JS
            const mapeoNombres = {
                "medicina general": "medicina general",
                "pediatría general": "pediatria general", // Mapeo para Hospital María
                "ginecología": "ginecologia",
                "cardiología pediátrica": "cardiología pediátrica",
                "cardiología intervencionista pediátrica": "cardiología intervencionista pediátrica",
                "cirugía cardiovascular pediátrica": "cirugía cardiovascular pediátrica",
                "cirugía pediátrica y urológica": "cirugía pediátrica y urológica",
                "cirugía plástica reconstructiva": "cirugía plástica reconstructiva",
                "dermatología pediátrica": "dermatología pediátrica",
                "endocrinología pediátrica": "endocrinología pediátrica",
                "gastroenterología pediátrica": "gastroenterología pediátrica",
                "nefrología pediátrica": "nefrología pediátrica",
                "neurología pediátrica": "neurología pediátrica",
                "otorrinolaringología pediátrica": "otorrinolaringología pediátrica",
                "alergia e inmunología clínica pediátrica": "alergia e inmunología clínica pediátrica",
                "anestesiología pediátrica": "anestesiología pediátrica",
                "anestesiología cardiovascular congénita": "anestesiología cardiovascular congénita",
                "cuidados intensivos pediátricos (ucip)": "cuidados intensivos pediátricos (ucip)",
                "epidemiología": "epidemiología",
                "infectología pediátrica": "infectología pediátrica",
                "medicina nuclear pediátrica": "medicina nuclear pediátrica",
                "neurofisiología pediátrica": "neurofisiología pediátrica",
                "radiología e imágenes pediátricas": "radiología e imágenes pediátricas",
                "farmacia hospitalaria": "farmacia hospitalaria",
                "fisioterapia pediátrica": "fisioterapia pediátrica",
                "laboratorio clínico pediátrico": "laboratorio clínico pediátrico",
                "nutrición pediátrica": "nutrición pediátrica",
                "odontopediatría": "odontopediatría",
                "psicología pediátrica": "psicología pediátrica",

                "traumatología y ortopedia": "traumatología y ortopedia",
                "cirugía de trauma": "cirugía de trauma",
                "neurocirugía": "neurocirugía",
                "emergencias 24/7": "emergencias 24/7",
                "cuidados intensivos (uci)": "cuidados intensivos (uci)",
                "anestesiología": "anestesiología",
                "radiología e imágenes": "radiología e imágenes",
                "laboratorio clínico": "laboratorio clínico",
                "banco de sangre": "banco de sangre",
                "rehabilitación y fisioterapia": "rehabilitación y fisioterapia",
                "medicina interna": "medicina interna",
                "nutrición clínica": "nutrición clínica",

                "medicina familiar": "medicina familiar",
                "odontología": "odontología",
                "dermatología": "dermatología", // Mapeo para IHSS
                "nutrición": "nutrición",
                "psicología": "psicología",
                "fisioterapia": "fisioterapia",
                "farmacia": "farmacia",
                "toma de muestras": "toma de muestras",
                "vacunación": "vacunación",
                "pediatría": "pediatría",
                "ginecología y obstetricia": "ginecología y obstetricia",

                "psiquiatría general": "psiquiatría general",
                "psiquiatría infanto-juvenil": "psiquiatría infanto-juvenil",
                "psicología clínica": "psicología clínica",
                "neuropsicología": "neuropsicología",
                "terapia ocupacional": "terapia ocupacional",
                "terapia familiar y de pareja": "terapia familiar y de pareja",
                "psicogeriatría": "psicogeriatría",
                "adicciones": "adicciones",
                "terapia grupal": "terapia grupal",
                "nutrición y dietética": "nutrición y dietética",
                "trabajo social": "trabajo social",
                "hospitalización psiquiátrica": "hospitalización psiquiátrica",
                "terapia electroconvulsiva (tec)": "terapia electroconvulsiva (tec)",

                "cardiología": "cardiología",
                "cirugía general": "cirugía general",
                "oftalmología": "oftalmología",
                "otorrinolaringología": "otorrinolaringología",
                "neurología": "neurología",
                "gastroenterología": "gastroenterología",
                "urología": "urología",
                "endocrinología": "endocrinología",
                "hospitalización": "hospitalización",
                "rayos x e imágenes": "rayos x e imágenes",

                // Nuevos mapeos específicos para Clínica Santa Teresa
                "ginecología (santa teresa)": "ginecología (santa teresa)",
                "traumatología (santa teresa)": "traumatología (santa teresa)",
                "imágenes diagnósticas (santa teresa)": "imágenes diagnósticas (santa teresa)",
                "ginecología": "ginecología (santa teresa)", // Mapeo si en el HTML se usa solo "Ginecología"
                "traumatología": "traumatología (santa teresa)", // Mapeo si en el HTML se usa solo "Traumatología"
                "imágenes diagnósticas": "imágenes diagnósticas (santa teresa)", // Mapeo si en el HTML se usa solo "Imágenes Diagnósticas"

                // Nuevos mapeos para Centro Oncológico Hondureño
                "oncología médica": "oncología médica",
                "radioterapia": "radioterapia",
                "cirugía oncológica": "cirugía oncológica",
                "patología oncológica": "patología oncológica",
                "oncología pediátrica": "oncología pediátrica",
                "ginecología oncológica": "ginecología oncológica",
                "hematología oncológica": "hematología oncológica",
                "detección temprana y prevención": "detección temprana y prevención",
                "laboratorio de oncología": "laboratorio de oncología",
                "nutrición oncológica": "nutrición oncológica",
                "psico-oncología": "psico-oncología",
                "clínica del dolor": "clínica del dolor"
            };

            claveBusqueda = mapeoNombres[especialidadNombre] || especialidadNombre;

            const info = areasMedicas[claveBusqueda];

            if (info) {
                const tituloMostrado = especialidadNombre.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                infoTitulo.textContent = tituloMostrado;
                infoDetalles.innerHTML = `
                    <p><strong>Descripción:</strong> ${info.descripcion}</p>
                    <p><strong>Servicios:</strong></p>
                    <ul>${info.servicios.map(s => `<li>${s}</li>`).join('')}</ul>
                    <p><strong>Exámenes:</strong></p>
                    <ul>${info.examenes.map(ex => `<li>${ex}</li>`).join('')}</ul>
                `;
                modalInfo.style.display = "flex";
            } else {
                infoTitulo.textContent = "Información no disponible";
                infoDetalles.innerHTML = `<p>No se encontró información detallada para la especialidad: <strong>${especialidadNombre}</strong>.</p>`;
                modalInfo.style.display = "flex";
            }
        });
    });
});