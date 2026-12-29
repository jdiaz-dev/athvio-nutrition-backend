const createUUIDv7 = () => {
  const timestamp = Date.now().toString(16).padStart(12, '0'); // 48 bits
  const random = UUID().toString('hex');                       // v4, no dashes

  return (timestamp + '7' + random.slice(13))
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
};
db.InternalQuestionaries.insertOne({
  uuid: createUUIDv7(),
  questionaryGroups: [
    {
      title: 'Informaciones de consulta',
      description: 'Motivos y expectativas para el seguimiento',
      questionaryDetails: [
        {
          fieldName: 'Motivo de consulta',
          associatedQuestion: '¿Cuál es el motivo de la consulta?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Expectativas',
          associatedQuestion: '¿Cuáles son sus expectativas?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Objetivos clínicos',
          associatedQuestion: '¿Cuáles son sus objetivos?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
      ],
    },
    {
      title: 'Historia personal y social',
      description: 'Informaciones y habitos fisiológicos del paciente',
      questionaryDetails: [
        {
          fieldName: 'Función intestinal',
          associatedQuestion: '¿Sufre Ud. de estreñimiento/diarrea/intestino irritable?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Normal',
            },
            {
              uuid: createUUIDv7(),
              name: 'Estreñimiento',
            },
            {
              uuid: createUUIDv7(),
              name: 'Diarrea',
            },
            {
              uuid: createUUIDv7(),
              name: 'Irregular',
            },
          ],
          optionType: 'selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Horas de sueño',
          associatedQuestion: '¿Cúantas horas duerme Ud. por la noche?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Menos de 5 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '5 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '6 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '7 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '8 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '9 horas',
            },
            {
              uuid: createUUIDv7(),
              name: '10 horas',
            },
            {
              uuid: createUUIDv7(),
              name: 'Más de 10 horas',
            },
          ],
          optionType: 'selector',
          isEnabled: true,
          isDeleted: false,
        },
        /* {
          fieldName: 'Fumador',
          associatedQuestion: '¿Ud. es fumador?',
          optionType: 'boolean',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Bebe alcohol',
          associatedQuestion: '¿Ud. bebe bebidas alcohólicas?',
          optionType: 'boolean',
          isEnabled: true,
          isDeleted: false,
        }, */
        {
          fieldName: 'Estado civil',
          associatedQuestion: '¿Cuál es su estado civil?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Soltero(a)',
            },
            {
              uuid: createUUIDv7(),
              name: 'Casado(a)',
            },
            {
              uuid: createUUIDv7(),
              name: 'Divorciado(a)',
            },
            {
              uuid: createUUIDv7(),
              name: 'Viudo(a)',
            },
          ],
          optionType: 'selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Actividad física',
          associatedQuestion: '¿Realiza Ud. algun deporte/actividad física?¿Con qué frecuencia?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Sedentario',
            },
            {
              uuid: createUUIDv7(),
              name: 'Actividad física ligera',
            },
            {
              uuid: createUUIDv7(),
              name: 'Actividad física moderada',
            },
            {
              uuid: createUUIDv7(),
              name: 'Actividad física intensa',
            },
          ],
          optionType: 'selector',
          isEnabled: true,
          isDeleted: false,
        },
      ],
    },
    {
      title: 'Historia alimentaria',
      description: 'Habitos y preferencias alimentarias del paciente',
      questionaryDetails: [
        {
          fieldName: 'Hora habitual de levantarse',
          associatedQuestion: '¿Normalmente a que hora se levanta?',
          optionType: 'hour',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Hora habitual de acostarse',
          associatedQuestion: '¿Normalmente a que hora se acuesta?',
          optionType: 'hour',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Tipos de dieta',
          associatedQuestion: '¿Que tipos de dieta realiza?. Ejemplo: vegetariana, carnívora, cetogénica, etc.',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Lacto-ovo vegetariano',
            },
            {
              uuid: createUUIDv7(),
              name: 'Lacto vegetariano',
            },
            {
              uuid: createUUIDv7(),
              name: 'Bajo en carbohidratos',
            },
            {
              uuid: createUUIDv7(),
              name: 'Bajo en grasas',
            },
            {
              uuid: createUUIDv7(),
              name: 'Macrobiótica',
            },
            {
              uuid: createUUIDv7(),
              name: 'Mediterránea',
            },
            {
              uuid: createUUIDv7(),
              name: 'Sin carne roja',
            },
            {
              uuid: createUUIDv7(),
              name: 'Ovo-vegetariana',
            },
            {
              uuid: createUUIDv7(),
              name: 'Paleo',
            },
            {
              uuid: createUUIDv7(),
              name: 'Pescetariano',
            },
          ],
          optionType: 'multiple_selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Alimentos favoritos',
          associatedQuestion: '¿Cuáles son sus alimentos favoritos?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Alimentos rechazados',
          associatedQuestion: '¿Cuáles son sus alimentos rechazados?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Alergias',
          associatedQuestion: '¿Sufre de algun tipo de alergia?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Apio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Maní',
            },
            {
              uuid: createUUIDv7(),
              name: 'Crustáceo',
            },
            {
              uuid: createUUIDv7(),
              name: 'Dióxido de azufre',
            },
            {
              uuid: createUUIDv7(),
              name: 'Fruto seco',
            },
            {
              uuid: createUUIDv7(),
              name: 'Gluten',
            },
            {
              uuid: createUUIDv7(),
              name: 'Lupino',
            },
            {
              uuid: createUUIDv7(),
              name: 'Látex natural',
            },
            {
              uuid: createUUIDv7(),
              name: 'Molusco',
            },
            {
              uuid: createUUIDv7(),
              name: 'Mostaza',
            },
            {
              uuid: createUUIDv7(),
              name: 'Pescado',
            },
            {
              uuid: createUUIDv7(),
              name: 'Soja',
            },
            {
              uuid: createUUIDv7(),
              name: 'Sésamo',
            },
            {
              uuid: createUUIDv7(),
              name: 'Trigo',
            },
          ],
          optionType: 'multiple_selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Intolerancias alimentarias',
          associatedQuestion: '¿Sufre de algun tipo de intelerancia alimentaria?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Alcohol',
            },
            {
              uuid: createUUIDv7(),
              name: 'Aminas',
            },
            {
              uuid: createUUIDv7(),
              name: 'Cafeina',
            },
            {
              uuid: createUUIDv7(),
              name: 'Colorante alimenticio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Edulcorantes artificiales',
            },
            {
              uuid: createUUIDv7(),
              name: 'FODMAPs',
            },
            {
              uuid: createUUIDv7(),
              name: 'Fructosa',
            },
            {
              uuid: createUUIDv7(),
              name: 'Glutamato monosódico',
            },
            {
              uuid: createUUIDv7(),
              name: 'Gluten',
            },
            {
              uuid: createUUIDv7(),
              name: 'Histamina',
            },
            {
              uuid: createUUIDv7(),
              name: 'Lactosa',
            },
            {
              uuid: createUUIDv7(),
              name: 'Levadura',
            },
            {
              uuid: createUUIDv7(),
              name: 'Salicilatos',
            },
            {
              uuid: createUUIDv7(),
              name: 'Sulfitos',
            },
            {
              uuid: createUUIDv7(),
              name: 'Trigo',
            },
          ],
          optionType: 'multiple_selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Deficiencias nutricionales',
          associatedQuestion: '¿Sufre de algun tipo de deficiencia nutricional?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Calcio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Electrolitos',
            },
            {
              uuid: createUUIDv7(),
              name: 'Hierro',
            },
            {
              uuid: createUUIDv7(),
              name: 'Líquido',
            },
            {
              uuid: createUUIDv7(),
              name: 'Magnesio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Niacina',
            },
            {
              uuid: createUUIDv7(),
              name: 'Potasio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Sodio',
            },
            {
              uuid: createUUIDv7(),
              name: 'Tiamina',
            },
            {
              uuid: createUUIDv7(),
              name: 'Vitamina A',
            },
            {
              uuid: createUUIDv7(),
              name: 'Vitamina B12',
            },
            {
              uuid: createUUIDv7(),
              name: 'Vitamina C',
            },
            {
              uuid: createUUIDv7(),
              name: 'Vitamina D',
            },
            {
              uuid: createUUIDv7(),
              name: 'Yodo',
            },
            {
              uuid: createUUIDv7(),
              name: 'Ácido fólico',
            },
          ],
          optionType: 'multiple_selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Ingesta de agua',
          associatedQuestion: '¿Normalmente cuánta agua bebe durante el dia?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Menos de 0.5 litros',
            },
            {
              uuid: createUUIDv7(),
              name: 'Entre 0,5 y 1 litro',
            },
            {
              uuid: createUUIDv7(),
              name: 'Entre 1 y 1,5 litros',
            },
            {
              uuid: createUUIDv7(),
              name: 'Entre 1,5 y 2 litros',
            },
            {
              uuid: createUUIDv7(),
              name: 'Entre 2 y 2,5 litros',
            },
            {
              uuid: createUUIDv7(),
              name: 'Entre 2,5 y 3 litros',
            },
            {
              uuid: createUUIDv7(),
              name: 'Más de 3 litros',
            },
          ],
          optionType: 'selector',
          isEnabled: true,
          isDeleted: false,
        },
      ],
    },
    {
      title: 'Historia clínica',
      description: 'Enfermedad(es) diagnosticadas y medicación del paciente',
      questionaryDetails: [
        {
          fieldName: 'Sospechas patológícas',
          associatedQuestion: '¿Qué enfermedades tiene?',
          options: [
            {
              uuid: createUUIDv7(),
              name: 'Gastritis',
              focusedQuestions: [
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Ardura en el pecho y sabor agrio',
                  associatedQuestion: '¿Siente ardura en el pecho y sabor agrio?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Sensación de llenura precoz',
                  associatedQuestion: '¿Tiene sensación de llenarse rápido sin comer mucho?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Presencia de H. pylori confirmada',
                  associatedQuestion: '¿Le confirmaron la presencia de H. pylori en su estómago?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Dificultad o dolor para tragar',
                  associatedQuestion: '¿Tiene dificultad o dolor para tragar?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Vómitos que no paran',
                  associatedQuestion: '¿Ha tenido vómitos que no paran?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Palidez',
                  associatedQuestion: '¿Ha notado que tiene palidez?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Cansancio extremo',
                  associatedQuestion: '¿Ha sentido cansancio extremo?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Anemia inexplicable',
                  associatedQuestion: '¿Tiene anemia inexplicable?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Dolor intenso que va en aumento',
                  associatedQuestion: '¿Ud. ha experimentado dolor intenso que va en aumento?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Heces negras y pedajosas',
                  associatedQuestion: '¿Ha notado que sus deposiciones son negras y pedajosas (como brea) ?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
              ],
            },
            {
              uuid: createUUIDv7(),
              name: 'Estreñimiento',
              focusedQuestions: [
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Tiempo del estreñimiento',
                  associatedQuestion: '¿Cuánto tiempo lleva estreñido?',
                  optionType: 'selector',
                  options: [
                    {
                      uuid: createUUIDv7(),
                      name: '1 semana',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '2 semanas',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '3 semanas',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '1 mes',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '2 meses',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '3 meses',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '6 meses',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '1 año',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '2 años',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '3 años',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '4 años',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: '5 años',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Más de 5 años',
                    },
                  ],
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Esfuerzo durante las deposiciones',
                  associatedQuestion: '¿Hace Ud. esfuerzo cuando haces sus deposiciones?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Tiene dolor durante las deposiciones',
                  associatedQuestion: '¿Tiene dolor cuando hace sus deposicioens?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Pérdida de peso involuntaria',
                  associatedQuestion: '¿Ud. ha experimentado una perdida de peso de forma involuntaria?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Escala de bristol',
                  associatedQuestion: 'Porfavor indique como normalmente son sus deposiciones',
                  optionType: 'selector',
                  options: [
                    {
                      uuid: createUUIDv7(),
                      name: 'Bolitas sueltas y duras (tipo 1)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Salchicha de bolitas (tipo 2)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Salchicha con grietas (tipo 3)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Lisa y suave (tipo 4)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Trozos blandos (tipo 5)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Pastosa (tipo 6)',
                    },
                    {
                      uuid: createUUIDv7(),
                      name: 'Líquida (tipo 7)',
                    },
                  ],
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Vaciamiento completo',
                  associatedQuestion: '¿Cuando va al baño siente Ud. que tuvo un vaciamiento completo?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Sangrado durante las deposiciones',
                  associatedQuestion: '¿Ha experimentado sangrado en el acto defecatorio?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
              ],
            },
            {
              uuid: createUUIDv7(),
              name: 'Litiasis biliar (piedras en la vesícula)',
              focusedQuestions: [
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Dolor fuerte que no se va',
                  associatedQuestion: '¿Ud. tiene dolor fuerte que no se va?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Fiebre',
                  associatedQuestion: '¿Tiene fiebre?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Ojos amarillos',
                  associatedQuestion: '¿Ud. tiene ojos amarillos?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Vómitos',
                  associatedQuestion: '¿Tiene vómitos?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
              ],
            },
            {
              uuid: createUUIDv7(),
              name: 'Esteatosis hepática (hígado graso)',
              focusedQuestions: [
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Ojos amarillos',
                  associatedQuestion: '¿Ud. tiene ojos amarillos?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Piel amarilla',
                  associatedQuestion: '¿Ud. tiene piel amarilla?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Barriga hinchada con líquido',
                  associatedQuestion: '¿Ud. tiene barriga hinchada con líquido?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Piernas hinchadas',
                  associatedQuestion: '¿Ud. tiene piernas hinchadas?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Aparece moretones con facilidad',
                  associatedQuestion: '¿Le aparece moretones con facilidad?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Sangrado de encias o nariz sin causa',
                  associatedQuestion: '¿Tiene sangrado de encias o nariz sin causa?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Confusión o mucho sueño de dia',
                  associatedQuestion: '¿Tiene confusión o mucho sueño de dia?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Vómito con sangre',
                  associatedQuestion: '¿Tiene vómito con sangre?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
                {
                  uuid: createUUIDv7(),
                  fieldName: 'Heces negras',
                  associatedQuestion: '¿Ha notado que sus deposiciones son negras?',
                  optionType: 'boolean',
                  isEnabled: true,
                },
              ],
            },
          ],
          optionType: 'multiple_selector',
          isEnabled: true,
          isDeleted: false,
        },
        {
          fieldName: 'Medicación',
          associatedQuestion: 'En caso que utilize ¿Qué medicamentos Ud. utiliza?',
          optionType: 'text',
          isEnabled: true,
          isDeleted: false,
        },
      ],
    },
    {
      title: 'Personalizado',
      description: '',
      questionaryDetails: [],
    },
  ],
});
