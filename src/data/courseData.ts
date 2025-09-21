import { Competency, QuestionType, ClassSession } from '../types';

export const courseData: ClassSession[] = [
  // Semana 1
  {
    id: 1, week: 1, day: 1,
    title: "Introducción a la Gratitud",
    objective: "Comprender el concepto de agradecimiento a través de una historia y reflexionar sobre su importancia.",
    activities: [
      {
        id: '1-1-1',
        title: "Lectura: La tortuga blanca",
        competency: Competency.ORAL_COMPREHENSION,
        instructions: "Lee en voz alta o escucha atentamente el cuento 'La tortuga blanca'.",
        content: `
            <h4 class="text-xl font-bold text-center mb-4">La tortuga blanca</h4>
            <p class="mb-3">Mao Pao era un jovencito chino de apenas quince años. Sin embargo, ya se preparaba para ser un guerrero y vestía la elegante indumentaria que correspondía. Después de un arduo entrenamiento fue a refrescarse a la corriente cercana del río Amarillo. Despojado de su uniforme, se echó a nadar. Unos metros más adelante vio a un pescador.</p>
            <p class="mb-3">-¿Qué haces por estas aguas?-le preguntó. -Vengo a buscar algo para vender en el mercado-respondió. De repente el pescador se echó al río para atrapar un animal con las manos. Cuando lo sacó, Mao Pao vio a una pequeña tortuga blanca. -¡Lo logré! ¡Todos querrán comprarla para hacer una buena sopa!-exclamó aquel hombre. El joven guerrero se acercó, y le conmovió ver los ojos diminutos de la tortuga que era apenas del tamaño de su mano. -Déjala ir-pidió. -No. Necesito el dinero-respondió el pescador.</p>
            <p class="mb-3">-Te propongo algo. Dámela y llévate mi uniforme nuevo que está tendido en aquel lado. Puedes venderlo bien. Sólo déjame algo para cubrirme. Así se hizo. El pescador le entregó la tortuga y se llevó la ropa.</p>
            <p class="mb-3">Mao Pao salió del agua y se puso una túnica, la sola prenda que le había quedado. Se llevó a la tortuga, temiendo que, si la dejaba allí, el pescador regresaría por ella. En el camino la soltó en un estanque cercano. La tortuga se fue nadando poco a poco.</p>
            <p class="mb-3">Pasaron cincuenta años. Mao Pao había llegado a ser general durante el reinado de la dinastía Chin. Su país vivía una época de luchas y enfrentamientos por el poder. Tras perder una batalla, había quedado solo, abandonado por sus hombres.</p>
            <p class="mb-3">Corría y corría para salvar la vida. De repente llegó al río Amarillo de su juventud. Si cruzaba a la otra orilla estaría a buen resguardo. Pero parecía imposible. Era época de lluvias y el caudal estaba más crecido que nunca. Los hombres de Tigre de Piedra (así se llamaba el general enemigo) estaban a punto de prenderlo. Sin embargo, ya en la orilla del río, Mao Pao vio acercarse un enorme caparazón blanco, casi de su mismo tamaño. De este asomó la cabeza y el general reconoció los mismos ojos inocentes de la tortuga que había salvado años atrás.</p>
            <p class="mb-3">Sin pensarlo, se subió a ella, se prendió de la sólida cubierta. La tortuga, acostumbrada a las crecidas del río, no tardó en llevarlo al otro lado, donde lo dejó sano y salvo. Cada uno siguió su camino, aunque dicen que volvieron a encontrarse.</p>
        `,
      },
      {
        id: '1-1-2',
        title: "Reflexión y Comprensión del Cuento",
        competency: Competency.ORAL_COMPREHENSION,
        instructions: "Responde a las siguientes preguntas para asegurar que hemos comprendido la historia y sus valores.",
        questions: [
          { id: 'q1', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué edad tenía Mao Pao al inicio de la historia?', options: ['Quince años', 'Cincuenta años', 'Veinte años', 'Diez años'], answer: 'Quince años', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'La historia comienza cuando era muy joven.' },
          { id: 'q2', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué quería hacer el pescador con la tortuga?', options: ['Venderla para una sopa', 'Quedársela como mascota', 'Liberarla en otro río', 'Regalársela a Mao Pao'], answer: 'Venderla para una sopa', points: 1, feedback_correct: '¡Exacto! Esa era su intención inicial.', feedback_incorrect: 'El pescador veía a la tortuga como una fuente de dinero.' },
          { id: 'q3', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué le ofreció Mao Pao al pescador a cambio de la tortuga?', options: ['Dinero', 'Su uniforme nuevo', 'Comida', 'Una túnica'], answer: 'Su uniforme nuevo', points: 2, feedback_correct: '¡Perfecto! Le dio su valioso uniforme.', feedback_incorrect: 'Relee la conversación entre Mao Pao y el pescador.' },
          { id: 'q4', type: QuestionType.TRUE_FALSE, text: 'Mao Pao liberó a la tortuga en el mismo río Amarillo.', answer: false, points: 1, feedback_correct: 'Correcto, la soltó en un estanque cercano para protegerla.', feedback_incorrect: 'Buscó un lugar más seguro para ella.' },
          { id: 'q5', type: QuestionType.MULTIPLE_CHOICE, text: '¿Cuántos años pasaron antes de que Mao Pao y la tortuga se reencontraran?', options: ['Diez', 'Veinte', 'Cincuenta', 'Nunca se reencontraron'], answer: 'Cincuenta', points: 1, feedback_correct: '¡Así es! Mucho tiempo después.', feedback_incorrect: 'El tiempo es una parte importante de la historia.' },
          { id: 'q6', type: QuestionType.TRUE_FALSE, text: 'Cuando se reencontraron, Mao Pao era un simple soldado.', answer: false, points: 1, feedback_correct: 'Correcto, había llegado a ser un general.', feedback_incorrect: 'Mao Pao había ascendido mucho en su carrera.' },
          { id: 'q7', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué problema tenía el general Mao Pao cuando se encontró con la tortuga?', options: ['Tenía hambre', 'Estaba herido', 'Necesitaba cruzar un río crecido para salvar su vida', 'Había perdido su uniforme'], answer: 'Necesitaba cruzar un río crecido para salvar su vida', points: 2, feedback_correct: '¡Exacto! Estaba en un gran peligro.', feedback_incorrect: 'Su problema era muy urgente y estaba relacionado con el río.' },
          { id: 'q8', type: QuestionType.TRUE_FALSE, text: 'La tortuga había crecido mucho en cincuenta años.', answer: true, points: 1, feedback_correct: 'Correcto, era un "enorme caparazón blanco".', feedback_incorrect: 'Compara el tamaño de la tortuga al principio y al final.' },
          { id: 'q9', type: QuestionType.WRITTEN_RESPONSE, text: 'Describe con tus palabras al pescador. ¿Cómo crees que era?', answer: '', points: 2, feedback_correct: 'Buena descripción.', feedback_incorrect: '' },
          { id: 'q10', type: QuestionType.WRITTEN_RESPONSE, text: 'Describe con tus palabras a Mao Pao de joven.', answer: '', points: 2, feedback_correct: 'Excelente análisis del personaje.', feedback_incorrect: '' },
          { id: 'q11', type: QuestionType.JUSTIFY, text: '¿Crees que el pescador hizo lo correcto al aceptar el uniforme?', answer: '', points: 2, feedback_correct: 'Interesante punto de vista.', feedback_incorrect: '' },
          { id: 'q12', type: QuestionType.JUSTIFY, text: 'La historia enseña sobre la gratitud. ¿Qué otra enseñanza o valor crees que nos deja?', answer: '', points: 2, feedback_correct: '¡Muy bien visto! Hay muchas lecciones en esta historia.', feedback_incorrect: '' },
          { id: 'q13', type: QuestionType.JUSTIFY, text: '¿Por qué crees que la tortuga reconoció a Mao Pao después de tanto tiempo?', answer: '', points: 2, feedback_correct: 'Es una bonita forma de interpretarlo.', feedback_incorrect: '' },
          { id: 'q14', type: QuestionType.JUSTIFY, text: '¿Qué crees que habría pasado si Mao Pao no hubiera salvado a la tortuga?', answer: '', points: 2, feedback_correct: 'Esa es una consecuencia muy probable.', feedback_incorrect: '' },
          { id: 'q15', type: QuestionType.JUSTIFY, text: '¿Por qué es importante ser agradecidos con los demás?', answer: '', points: 2, feedback_correct: '¡Gran reflexión final!', feedback_incorrect: '' },
        ]
      }
    ]
  },
  {
    id: 2, week: 1, day: 2,
    title: "Analizando una Carta de Agradecimiento",
    objective: "Identificar las partes, el propósito y los sentimientos en una carta de agradecimiento informal.",
    activities: [
      {
        id: '1-2-1',
        title: "Lectura: Carta de Antonio",
        competency: Competency.WRITTEN_COMPREHENSION,
        instructions: "Lee esta carta de un amigo a sus compañeros.",
        content: `
            <div class="border-2 border-dashed border-gray-300 p-6">
            <h4 class="text-2xl font-serif text-center mb-4">Gracias por todo</h4>
            <p class="mb-3">¡Hola muchachos!</p>
            <p class="mb-3">Siempre he sabido que podemos confiar los unos en los otros. Incluso en esos momentos, en los que no se sabe qué hacer porque nos ocurren tantos problemas. Ustedes son las personas más importantes de mi vida, con las que puedo contar sin temor a que me juzguen, o me mal aconsejen. Siempre he pensado que soy afortunado en haberlos encontrado, porque de no haber sido así, no tengo idea de cómo habría salido adelante cada vez que la vida me daba sorpresas desagradables.</p>
            <p class="mb-3">No importa cuántos años pasen, ni si tomamos un rumbo distinto. Dicen que los lazos verdaderos de amistad no pueden romperse bajo ninguna circunstancia. Sé que a pesar de todo, seguiremos apoyándonos los unos a los otros como hemos hecho hasta ahora, siempre leales, siempre alegres.</p>
            <p class="mb-3">Aún recuerdo cuando nos quedábamos hasta tarde, hablando acerca de lo que nos depararía el futuro. Hoy, ese es un momento que está cada vez más cerca y tendremos que tomar decisiones. No les mentiré, todavía siento miedo de no lograr todo lo que quiero hacer con mi vida y de tener poco tiempo, para verlos de vez en cuando.</p>
            <p class="mb-3">Pero aun con todo, voy a procurar ir siempre con la cabeza en alto como me han enseñado ustedes. Porque si algo he aprendido durante este tiempo en el que hemos convivido los unos con los otros, es que nunca debo darme por vencido.</p>
            <p class="mb-3">Gracias por hacerme comprender que siempre se puede sacar lo mejor de cada situación. Gracias por estar ahí sin fallar ni una sola vez. Jamás dejarán de estar en mi corazón.</p>
            <p class="text-right mt-6">Los quiero,</p>
            <p class="text-right font-semibold">Antonio</p>
            </div>
        `
      },
      {
        id: '1-2-2',
        title: "Comprensión Detallada de la Carta",
        competency: Competency.WRITTEN_COMPREHENSION,
        instructions: "Analiza en profundidad el texto que acabas de leer.",
        questions: [
          { id: 'q16', type: QuestionType.MULTIPLE_CHOICE, text: '¿A quién está dirigida la carta?', options: ['A sus padres', 'A sus profesores', 'A sus amigos', 'A su hermano'], answer: 'A sus amigos', points: 1, feedback_correct: 'Correcto, se dirige a "muchachos" y habla de la amistad.', feedback_incorrect: 'Fíjate en el saludo y el tono de la carta.' },
          { id: 'q17', type: QuestionType.TRUE_FALSE, text: 'El autor de la carta se siente inseguro sobre su futuro.', answer: true, points: 1, feedback_correct: 'Es verdad, menciona que siente "miedo de no lograr todo lo que quiero hacer".', feedback_incorrect: 'Busca la parte donde habla del futuro.' },
          { id: 'q18', type: QuestionType.MULTIPLE_CHOICE, text: '¿Cuál es el sentimiento principal que Antonio expresa en la carta?', options: ['Tristeza', 'Agradecimiento', 'Enojo', 'Alegría'], answer: 'Agradecimiento', points: 1, feedback_correct: 'Exacto, toda la carta gira en torno a dar las gracias.', feedback_incorrect: 'Piensa en el propósito general del texto.' },
          { id: 'q19', type: QuestionType.WRITTEN_RESPONSE, text: 'Nombra una cualidad que Antonio valora en sus amigos.', answer: 'Confianza', points: 2, feedback_correct: 'Muy bien. La confianza, la lealtad o el apoyo son respuestas válidas.', feedback_incorrect: 'Relee el primer párrafo.' },
          { id: 'q20', type: QuestionType.TRUE_FALSE, text: 'Antonio piensa que si sus amigos y él toman rumbos distintos, la amistad se acabará.', answer: false, points: 1, feedback_correct: 'Correcto, él cree que los lazos verdaderos "no pueden romperse".', feedback_incorrect: 'Busca la parte donde habla de tomar un "rumbo distinto".' },
          { id: 'q21', type: QuestionType.WRITTEN_RESPONSE, text: '¿Qué hacían Antonio y sus amigos hasta tarde?', answer: 'Hablar del futuro', points: 2, feedback_correct: '¡Exacto! Soñaban juntos.', feedback_incorrect: 'Está en el tercer párrafo.' },
          { id: 'q22', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué ha aprendido Antonio de sus amigos?', options: ['A no darse por vencido', 'A ser más estudioso', 'A practicar deportes', 'A ser más callado'], answer: 'A no darse por vencido', points: 2, feedback_correct: 'Correcto, es una de las grandes lecciones que menciona.', feedback_incorrect: 'Lee el cuarto párrafo con atención.' },
          { id: 'q23', type: QuestionType.TRUE_FALSE, text: 'La carta tiene un tono muy formal y serio.', answer: false, points: 1, feedback_correct: 'Correcto, es una carta informal y muy personal.', feedback_incorrect: 'Fíjate en cómo se dirige a sus amigos ("¡Hola muchachos!", "Los quiero").' },
          { id: 'q24', type: QuestionType.WRITTEN_RESPONSE, text: 'Copia la frase exacta donde Antonio agradece directamente por primera vez.', answer: 'Gracias por hacerme comprender que siempre se puede sacar lo mejor de cada situación.', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Busca la palabra "Gracias" en el último párrafo.' },
          { id: 'q25', type: QuestionType.MULTIPLE_CHOICE, text: 'La expresión "ir siempre con la cabeza en alto" significa...', options: ['Ser muy alto', 'Actuar con orgullo y sin avergonzarse', 'Ser presumido', 'Caminar mirando hacia arriba'], answer: 'Actuar con orgullo y sin avergonzarse', points: 2, feedback_correct: '¡Muy bien! Es una expresión figurada.', feedback_incorrect: 'No se refiere a la altura física.' },
          { id: 'q26', type: QuestionType.JUSTIFY, text: '¿Crees que Antonio es una persona optimista? Justifica tu respuesta con una frase del texto.', answer: '', points: 2, feedback_correct: 'Buena justificación.', feedback_incorrect: '' },
          { id: 'q27', type: QuestionType.JUSTIFY, text: '¿Por qué es importante para Antonio que sus amigos no lo juzguen?', answer: '', points: 2, feedback_correct: 'Esa es la clave de una verdadera amistad.', feedback_incorrect: '' },
          { id: 'q28', type: QuestionType.WRITTEN_RESPONSE, text: '¿Qué firma usa Antonio al final?', answer: 'Los quiero, Antonio', points: 1, feedback_correct: 'Correcto, una despedida muy afectuosa.', feedback_incorrect: 'Mira al final de la carta.' },
          { id: 'q29', type: QuestionType.TRUE_FALSE, text: 'El autor del texto es una persona muy segura de sí misma y sin miedos.', answer: false, points: 1, feedback_correct: 'Correcto, admite que todavía siente miedo.', feedback_incorrect: 'Relee el tercer párrafo.' },
          { id: 'q30', type: QuestionType.JUSTIFY, text: 'Si tuvieras que describir la amistad de Antonio y sus amigos en una palabra, ¿cuál usarías y por qué?', answer: '', points: 2, feedback_correct: 'Excelente palabra y justificación.', feedback_incorrect: '' },
        ]
      }
    ]
  },
  {
    id: 3, week: 1, day: 3,
    title: "Producción Oral: Compartiendo Gratitud",
    objective: "Practicar la expresión oral de agradecimiento en situaciones cotidianas a través de la discusión y la reflexión.",
    activities: [
      {
        id: '1-3-1',
        title: "Discusión Guiada en Grupo",
        competency: Competency.ORAL_PRODUCTION,
        instructions: "En grupos, discutan las siguientes preguntas. Preparense para compartir sus respuestas con la clase. Cada pregunta es una oportunidad para que un miembro diferente del grupo hable.",
        questions: [
            { id: 'd1', type: QuestionType.JUSTIFY, text: 'En "La tortuga blanca", ¿qué valor demuestra Mao Pao al renunciar a su uniforme?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd2', type: QuestionType.JUSTIFY, text: '¿Qué valor demuestra la tortuga al final de la historia?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd3', type: QuestionType.JUSTIFY, text: 'En la carta de Antonio, ¿qué significa para ustedes la "lealtad" entre amigos?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd4', type: QuestionType.JUSTIFY, text: '¿Por qué es más fácil a veces escribir los sentimientos que decirlos en voz alta?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd5', type: QuestionType.JUSTIFY, text: 'Piensa en una vez que alguien te ayudó. ¿Cómo te sentiste?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd6', type: QuestionType.JUSTIFY, text: 'Piensa en una vez que tú ayudaste a alguien. ¿Cómo te sentiste?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd7', type: QuestionType.JUSTIFY, text: '¿Es el agradecimiento solo para grandes favores o también para pequeñas cosas?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd8', type: QuestionType.JUSTIFY, text: 'Den un ejemplo de una "pequeña cosa" por la que podríamos dar las gracias cada día.', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd9', type: QuestionType.JUSTIFY, text: '¿Cómo nos hace sentir cuando alguien nos da las gracias?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd10', type: QuestionType.JUSTIFY, text: '¿Qué pasa si hacemos un favor y no nos dan las gracias? ¿Cómo nos sentimos?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd11', type: QuestionType.JUSTIFY, text: '¿Es obligatorio dar las gracias?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd12', type: QuestionType.JUSTIFY, text: '¿Se puede mostrar agradecimiento sin usar palabras? ¿Cómo?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd13', type: QuestionType.JUSTIFY, text: '¿Creen que los personajes del cuento y la carta se sentirían bien juntos? ¿Por qué?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd14', type: QuestionType.JUSTIFY, text: 'De los valores que hemos hablado (gratitud, lealtad, generosidad), ¿cuál les parece el más importante y por qué?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
            { id: 'd15', type: QuestionType.JUSTIFY, text: '¿Qué aprendieron en la clase de hoy que puedan usar esta tarde en casa?', answer: '', points: 1, feedback_correct: 'Respuesta registrada.', feedback_incorrect: ''},
        ]
      },
      {
        id: '1-3-2',
        title: "Tarea: Hablar en casa",
        competency: Competency.ORAL_PRODUCTION,
        isHomework: true,
        instructions: "Esta semana, elige a un miembro de tu familia y agradécele verbalmente por algo que haya hecho por ti. En la próxima clase, prepárate para compartir cómo te sentiste al hacerlo y cómo reaccionó la otra persona. No tienes que escribir nada, solo recordarlo.",
      }
    ]
  },
  // Semana 2
  {
    id: 4, week: 2, day: 1,
    title: "Comprensión Escrita: Una Carta Formal",
    objective: "Analizar una carta de agradecimiento formal, identificando sus elementos, contexto y vocabulario.",
    activities: [
       {
        id: '2-1-1',
        title: "Lectura: Carta a un Periódico",
        competency: Competency.WRITTEN_COMPREHENSION,
        instructions: "Lee con atención la siguiente carta, publicada en un periódico.",
        content: `
            <div class="border p-6 font-serif">
                <p class="text-right">Viernes, 24 de marzo de 2017</p>
                <br>
                <p>Señor<br>Bienvenido Álvarez Vega<br>Director del Periódico Hoy<br>Avenida San Martín # 236<br>Santo Domingo, D.N.</p>
                <br>
                <p><strong>Distinguido señor:</strong></p>
                <p class="mt-4">El pasado 24 de diciembre, por la mañana, sufrí un infarto cuando daba un paseo en bicicleta con un buen amigo mío a la altura de del Parque Mirador. Este actuó rápido (enseguida paró un vehículo, al que dijo que llamara urgentemente al 9.1.1 y, mientras tanto, me hizo la reanimación cardiopulmonar como pudo).</p>
                <p class="mt-4">Afortunadamente, pasaron por el lugar dos vehículos en los que viajaban dos personas con conocimientos en este tipo de reanimación, lo cual, unido a que en 10 minutos llegó la ambulancia de los bomberos de Santo Domingo, y valiéndose del desfibrilador, consiguieron que me recuperara de la parada cardiorrespiratoria. Posteriormente fui trasladado en helicóptero al Hospital de la Plaza de la Salud, donde me atendieron de maravilla.</p>
                <p class="mt-4">Me gustaría agradecer a través de estas líneas a todas las personas que hicieron posible que hoy pueda redactar este escrito de agradecimiento: a mi amigo, a los ocupantes de los dos vehículos que pararon para socorrerme mientras llegaba la ambulancia de los bomberos de Santo Domingo, al servicio de bomberos de dicha localidad, a las autoridades del Ayuntamiento quienes pusieron a nuestra disposición su helicóptero, y a los magníficos profesionales de la Plaza de la Salud.</p>
                <p class="mt-4">Para terminar, entiendo totalmente imprescindible que se impartan cursos
de reanimación cardiopulmonar y de ayuda en atragantamientos en escuelas,
colegios, clubes deportivos, asociaciones, etcétera, pues aunque se trata de
técnicas sencillas, si quien las practica no tiene conocimientos, llegado el momento
de implementarlas, en lugar de salvar la vida del afectado, podría provocarle la
muerte.</p>
                <br>
                <p>¡Gracias a todos!</p>
                <p>Atentamente,<br>Miguel Caraballo</p>
            </div>
        `,
      },
      {
        id: '2-1-2',
        title: "Análisis de la Carta Formal",
        competency: Competency.WRITTEN_COMPREHENSION,
        instructions: "Responde a las siguientes preguntas sobre la carta de Miguel Caraballo.",
        questions: [
            { id: 'q31', type: QuestionType.MULTIPLE_CHOICE, text: '¿Cuál es el propósito principal de la carta?', options: ['Narrar una experiencia personal', 'Agradecer públicamente a quienes le ayudaron', 'Recomendar cursos de primeros auxilios', 'Todas las anteriores'], answer: 'Todas las anteriores', points: 2, feedback_correct: '¡Excelente! La carta cumple todos esos propósitos.', feedback_incorrect: 'La carta hace todo eso. El agradecimiento es el motivo central.' },
            { id: 'q32', type: QuestionType.TRUE_FALSE, text: 'El amigo de Miguel Caraballo era un experto en reanimación cardiopulmonar.', answer: false, points: 1, feedback_correct: 'Correcto. El texto dice que "hizo la reanimación cardiopulmonar como pudo", lo que sugiere que no era un experto.', feedback_incorrect: 'Relee la descripción de la acción del amigo.' },
            { id: 'q33', type: QuestionType.WRITTEN_RESPONSE, text: '¿A quién va dirigida la carta específicamente (el destinatario)?', answer: 'Bienvenido Álvarez Vega', points: 1, feedback_correct: 'Correcto, al Director del Periódico Hoy.', feedback_incorrect: 'Mira la información debajo de la fecha.'},
            { id: 'q34', type: QuestionType.TRUE_FALSE, text: 'Miguel Caraballo escribe la carta el mismo día que sufrió el infarto.', answer: false, points: 1, feedback_correct: 'Correcto. El infarto fue el 24 de diciembre y la carta es del 24 de marzo.', feedback_incorrect: 'Compara la fecha del suceso con la fecha de la carta.'},
            { id: 'q35', type: QuestionType.MULTIPLE_CHOICE, text: 'La palabra "infarto" en este contexto es un problema del...', options: ['Corazón', 'Estómago', 'Cerebro', 'Pulmón'], answer: 'Corazón', points: 1, feedback_correct: 'Correcto, se relaciona con "parada cardiorrespiratoria".', feedback_incorrect: 'Piensa en qué es la reanimación cardiopulmonar.'},
            { id: 'q36', type: QuestionType.WRITTEN_RESPONSE, text: 'Nombra a un grupo de personas a las que Miguel agradece.', answer: 'bomberos', points: 1, feedback_correct: 'Sí, los bomberos, su amigo, los ocupantes de los vehículos, etc., son respuestas válidas.', feedback_incorrect: 'En el tercer párrafo hay una lista.'},
            { id: 'q37', type: QuestionType.TRUE_FALSE, text: 'Un "desfibrilador" es un aparato que se usa para cocinar.', answer: false, points: 1, feedback_correct: 'Correcto, es un aparato médico para emergencias del corazón.', feedback_incorrect: 'Se usa en situaciones de "parada cardiorrespiratoria".'},
            { id: 'q38', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué significa que lo atendieron "de maravilla"?', options: ['Que fue algo mágico', 'Que lo atendieron muy bien', 'Que fue un milagro', 'Que no lo atendieron'], answer: 'Que lo atendieron muy bien', points: 1, feedback_correct: '¡Exacto! Es una expresión de satisfacción.', feedback_incorrect: 'Es una forma de decir que el servicio fue excelente.'},
            { id: 'q39', type: QuestionType.WRITTEN_RESPONSE, text: '¿Qué recomienda Miguel Caraballo al final de la carta?', answer: 'Que se impartan cursos de reanimación', points: 2, feedback_correct: 'Correcto, lo considera "imprescindible".', feedback_incorrect: 'Lee el último párrafo antes de la despedida.'},
            { id: 'q40', type: QuestionType.TRUE_FALSE, text: 'Miguel piensa que las técnicas de reanimación son muy difíciles de aprender.', answer: false, points: 1, feedback_correct: 'Correcto, dice que son "técnicas sencillas".', feedback_incorrect: 'Busca la descripción que hace de las técnicas.'},
            { id: 'q41', type: QuestionType.MULTIPLE_CHOICE, text: 'El saludo "Distinguido señor" es un saludo...', options: ['Informal', 'Formal', 'Familiar', 'Cariñoso'], answer: 'Formal', points: 1, feedback_correct: 'Correcto, se usa en situaciones de respeto.', feedback_incorrect: 'No es un saludo que usarías con un amigo cercano.'},
            { id: 'q42', type: QuestionType.WRITTEN_RESPONSE, text: '¿En qué ciudad ocurrieron los hechos?', answer: 'Santo Domingo', points: 1, feedback_correct: 'Correcto, lo menciona varias veces.', feedback_incorrect: 'Fíjate en la dirección y en el servicio de bomberos.'},
            { id: 'q43', type: QuestionType.TRUE_FALSE, text: 'Miguel fue llevado al hospital en una bicicleta.', answer: false, points: 1, feedback_correct: 'Correcto, fue trasladado en helicóptero.', feedback_incorrect: 'Relee el final del segundo párrafo.'},
            { id: 'q44', type: QuestionType.MULTIPLE_CHOICE, text: 'La palabra "imprescindible" significa que algo es...', options: ['Opcional', 'Poco importante', 'Absolutamente necesario', 'Caro'], answer: 'Absolutamente necesario', points: 2, feedback_correct: '¡Muy bien! Que no se puede prescindir de ello.', feedback_incorrect: 'Es una palabra fuerte que indica gran importancia.'},
            { id: 'q45', type: QuestionType.JUSTIFY, text: '¿Por qué crees que Miguel decidió escribir al periódico en lugar de agradecer a cada persona en privado?', answer: '', points: 2, feedback_correct: 'Esa es una excelente razón.', feedback_incorrect: ''},
        ]
      }
    ]
  },
   {
    id: 5, week: 2, day: 2,
    title: "Estructura de la Carta de Agradecimiento",
    objective: "Identificar y comparar las partes de una carta formal e informal.",
    activities: [
        {
            id: '2-2-1',
            title: 'Detectives de Cartas',
            competency: Competency.GRAMMAR,
            instructions: 'Vamos a comparar la carta de Antonio (informal) y la de Miguel (formal). Responde "Sí" o "No" a las siguientes preguntas para cada carta.',
            questions: [
                {id: 'c1', type: QuestionType.TRUE_FALSE, text: '¿La carta de Antonio tiene fecha?', answer: false, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Revisa la carta de Antonio.'},
                {id: 'c2', type: QuestionType.TRUE_FALSE, text: '¿La carta de Miguel tiene fecha?', answer: true, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Está al principio.'},
                {id: 'c3', type: QuestionType.TRUE_FALSE, text: '¿La carta de Antonio incluye la dirección del destinatario?', answer: false, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'No la necesita, es para sus amigos.'},
                {id: 'c4', type: QuestionType.TRUE_FALSE, text: '¿La carta de Miguel incluye la dirección del destinatario?', answer: true, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Mira debajo del nombre del director.'},
                {id: 'c5', type: QuestionType.TRUE_FALSE, text: '¿La carta de Antonio usa un saludo formal como "Estimado señor"?', answer: false, points: 1, feedback_correct: 'Correcto, usa "¡Hola muchachos!".', feedback_incorrect: 'El saludo es muy cercano.'},
                {id: 'c6', type: QuestionType.TRUE_FALSE, text: '¿La carta de Miguel usa un saludo formal?', answer: true, points: 1, feedback_correct: 'Correcto, usa "Distinguido señor".', feedback_incorrect: 'Es un saludo de respeto.'},
                {id: 'c7', type: QuestionType.TRUE_FALSE, text: '¿Ambas cartas tienen un cuerpo donde se explican las ideas?', answer: true, points: 1, feedback_correct: 'Correcto, es la parte principal.', feedback_incorrect: 'Toda carta tiene un desarrollo.'},
                {id: 'c8', type: QuestionType.TRUE_FALSE, text: '¿Ambas cartas tienen una despedida?', answer: true, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Fíjate al final de cada una.'},
                {id: 'c9', type: QuestionType.TRUE_FALSE, text: '¿La despedida de Antonio ("Los quiero") es formal?', answer: false, points: 1, feedback_correct: 'Correcto, es afectuosa.', feedback_incorrect: 'Es una despedida para gente de confianza.'},
                {id: 'c10', type: QuestionType.TRUE_FALSE, text: '¿La despedida de Miguel ("Atentamente") es formal?', answer: true, points: 1, feedback_correct: 'Correcto, es una fórmula de cortesía.', feedback_incorrect: 'Es una despedida estándar en cartas formales.'},
                {id: 'c11', type: QuestionType.TRUE_FALSE, text: '¿Ambas cartas incluyen la firma de quien escribe?', answer: true, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Ambos ponen su nombre al final.'},
                {id: 'c12', type: QuestionType.WRITTEN_RESPONSE, text: '¿Qué elemento estructural es el más importante para diferenciar una carta formal de una informal?', answer: 'El saludo', points: 2, feedback_correct: 'El saludo y el destinatario son claves.', feedback_incorrect: 'Piensa en la primera impresión.'},
                {id: 'c13', type: QuestionType.JUSTIFY, text: '¿Por qué una carta a un periódico debe ser formal?', answer: '', points: 2, feedback_correct: 'Exacto, se dirige a una autoridad y a un público amplio.', feedback_incorrect: ''},
                {id: 'c14', type: QuestionType.JUSTIFY, text: '¿Por qué una carta a amigos puede ser informal?', answer: '', points: 2, feedback_correct: 'Claro, la relación de confianza permite un lenguaje más cercano.', feedback_incorrect: ''},
                {id: 'c15', type: QuestionType.WRITTEN_RESPONSE, text: 'Nombra las 5 partes básicas de una carta formal que hemos visto.', answer: 'Fecha, Destinatario, Saludo, Cuerpo, Despedida/Firma', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Repasa los elementos de la carta de Miguel.'}
            ]
        }
    ]
  },
  {
    id: 6, week: 2, day: 3,
    title: "Verbos en Presente Indicativo",
    objective: "Reconocer y utilizar el presente de indicativo para expresar hechos, cualidades y acciones habituales.",
    activities: [
        {
            id: '2-3-1',
            title: 'Práctica con el Presente',
            competency: Competency.GRAMMAR,
            instructions: 'El presente de indicativo se usa para hablar de acciones que ocurren ahora, hábitos o verdades universales. Completa o transforma las siguientes frases.',
            questions: [
                 {id: 'p1', type: QuestionType.WRITTEN_RESPONSE, text: 'En la frase "Ustedes SON las personas más importantes", el verbo es...', answer: 'son', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'Es el verbo "ser".'},
                 {id: 'p2', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con el verbo "sentir" en presente: "Yo _______ miedo".', answer: 'siento', points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Es "siento".'},
                 {id: 'p3', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con el verbo "tener" en presente: "Nosotros ________ que tomar decisiones".', answer: 'tenemos', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Es "tenemos".'},
                 {id: 'p4', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con el verbo "saber" en presente: "Yo __ que podemos confiar".', answer: 'sé', points: 1, feedback_correct: '¡Correcto! No olvides la tilde.', feedback_incorrect: 'Es "sé".'},
                 {id: 'p5', type: QuestionType.WRITTEN_RESPONSE, text: 'Pasa a presente: "El sol salió ayer" -> "El sol ____ ahora".', answer: 'sale', points: 1, feedback_correct: '¡Exacto!', feedback_incorrect: 'Verbo "salir".'},
                 {id: 'p6', type: QuestionType.WRITTEN_RESPONSE, text: 'Pasa a presente: "Yo corrí mucho" -> "Yo _____ todos los días".', answer: 'corro', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Verbo "correr".'},
                 {id: 'p7', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con "ser" o "estar": "El agua ___ líquida a temperatura ambiente."', answer: 'es', points: 1, feedback_correct: 'Correcto, es una cualidad permanente.', feedback_incorrect: 'Usa "ser" para cualidades inherentes.'},
                 {id: 'p8', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con "ser" o "estar": "Yo _____ muy contento hoy."', answer: 'estoy', points: 1, feedback_correct: 'Correcto, es un estado temporal.', feedback_incorrect: 'Usa "estar" para estados de ánimo o lugares.'},
                 {id: 'p9', type: QuestionType.WRITTEN_RESPONSE, text: 'Identifica el verbo en presente: "La gratitud mejora la vida."', answer: 'mejora', points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Verbo "mejorar".'},
                 {id: 'p10', type: QuestionType.WRITTEN_RESPONSE, text: 'Identifica el verbo en presente: "Mi amigo vive cerca de aquí."', answer: 'vive', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'Verbo "vivir".'},
                 {id: 'p11', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase en presente con el verbo "agradecer" (en primera persona: yo...).', answer: '', points: 2, feedback_correct: '¡Excelente frase!', feedback_incorrect: ''},
                 {id: 'p12', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase en presente con el verbo "aprender" (en tercera persona: él/ella...).', answer: '', points: 2, feedback_correct: '¡Muy bien!', feedback_incorrect: ''},
                 {id: 'p13', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase en presente con el verbo "escribir" (en segunda persona: tú...).', answer: '', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: ''},
                 {id: 'p14', type: QuestionType.WRITTEN_RESPONSE, text: 'Pasa a presente: "Ellos hablaron mucho." -> "Ellos ______ mucho."', answer: 'hablan', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'Verbo "hablar".'},
                 {id: 'p15', type: QuestionType.WRITTEN_RESPONSE, text: 'Pasa a presente: "Tú comiste pizza." -> "Tú _____ pizza."', answer: 'comes', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Verbo "comer".'},
            ]
        }
    ]
  },
   // Semana 3
   {
    id: 7, week: 3, day: 1,
    title: "Oraciones Interrogativas y Exclamativas",
    objective: "Diferenciar, crear y puntuar correctamente oraciones interrogativas y exclamativas.",
    activities: [
        {
            id: '3-1-1',
            title: 'Video Explicativo',
            competency: Competency.GRAMMAR,
            instructions: 'Mira el siguiente video sobre los tipos de oraciones para refrescar la memoria.',
            youtubeId: 'poWnCa10duU'
        },
        {
            id: '3-1-2',
            title: 'Clasificar y Puntuar',
            competency: Competency.GRAMMAR,
            instructions: 'Indica si cada oración es Interrogativa o Exclamativa y escribe la oración con los signos correctos (¿? ¡!).',
            questions: [
                { id: 'o1', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Qué haces por estas aguas', answer: '¿Qué haces por estas aguas?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Es una pregunta, necesita ¿?' },
                { id: 'o2', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Lo logré', answer: '¡Lo logré!', points: 1, feedback_correct: 'Correcto, es Exclamativa.', feedback_incorrect: 'Expresa emoción, necesita ¡!' },
                { id: 'o3', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Cuántos años tienes', answer: '¿Cuántos años tienes?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Es una pregunta, necesita ¿?' },
                { id: 'o4', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Qué alegría verte', answer: '¡Qué alegría verte!', points: 1, feedback_correct: 'Correcto, es Exclamativa.', feedback_incorrect: 'Expresa emoción, necesita ¡!' },
                { id: 'o5', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Dónde está el libro', answer: '¿Dónde está el libro?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Es una pregunta, necesita ¿?' },
                { id: 'o6', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Socorro', answer: '¡Socorro!', points: 1, feedback_correct: 'Correcto, es Exclamativa.', feedback_incorrect: 'Es un grito de ayuda, necesita ¡!' },
                { id: 'o7', type: QuestionType.WRITTEN_RESPONSE, text: 'Transforma a pregunta: "La clase es a las diez."', answer: '¿A qué hora es la clase?', points: 2, feedback_correct: '¡Excelente!', feedback_incorrect: 'Puedes preguntar por la hora.' },
                { id: 'o8', type: QuestionType.WRITTEN_RESPONSE, text: 'Transforma a exclamación: "Hace mucho calor."', answer: '¡Qué calor hace!', points: 2, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Puedes expresar la intensidad del calor.' },
                { id: 'o9', type: QuestionType.WRITTEN_RESPONSE, text: 'Transforma a pregunta: "Mi color favorito es el azul."', answer: '¿Cuál es tu color favorito?', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Pregunta por el color.' },
                { id: 'o10', type: QuestionType.WRITTEN_RESPONSE, text: 'Transforma a exclamación: "El cuento es bonito."', answer: '¡Qué cuento más bonito!', points: 2, feedback_correct: '¡Así se expresa la emoción!', feedback_incorrect: 'Enfatiza lo bonito que es.' },
                { id: 'o11', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Te gustaría venir a mi fiesta', answer: '¿Te gustaría venir a mi fiesta?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Es una invitación en forma de pregunta.'},
                { id: 'o12', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Hemos ganado el partido', answer: '¡Hemos ganado el partido!', points: 1, feedback_correct: 'Correcto, es Exclamativa.', feedback_incorrect: 'Expresa celebración.'},
                { id: 'o13', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Cuándo es tu cumpleaños', answer: '¿Cuándo es tu cumpleaños?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Pide información.'},
                { id: 'o14', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: No me lo puedo creer', answer: '¡No me lo puedo creer!', points: 1, feedback_correct: 'Correcto, es Exclamativa.', feedback_incorrect: 'Expresa sorpresa.'},
                { id: 'o15', type: QuestionType.WRITTEN_RESPONSE, text: 'Oración: Cómo te llamas', answer: '¿Cómo te llamas?', points: 1, feedback_correct: 'Correcto, es Interrogativa.', feedback_incorrect: 'Es una pregunta básica.'},
            ]
        }
    ]
  },
    {
    id: 8, week: 3, day: 2,
    title: "Planificando mi Carta",
    objective: "Iniciar el proceso de producción escrita eligiendo un destinatario y detallando los motivos de agradecimiento.",
    activities: [
        {
            id: '3-2-1',
            title: 'Mapa de Ideas para mi Carta',
            competency: Competency.WRITTEN_PRODUCTION,
            instructions: 'Contesta estas preguntas. Te ayudarán a organizar las ideas para tu carta. Sé lo más detallado posible.',
            questions: [
                {id: 'pl1', type: QuestionType.WRITTEN_RESPONSE, text: '1. ¿A quién vas a dirigir tu carta? (Nombre y relación, ej: "Mi mamá, Ana")', answer: '', points: 1, feedback_correct: '¡Gran elección!', feedback_incorrect: ''},
                {id: 'pl2', type: QuestionType.WRITTEN_RESPONSE, text: '2. ¿Cuál es la razón MÁS importante por la que quieres agradecerle?', answer: '', points: 2, feedback_correct: 'Ese es un motivo muy bonito.', feedback_incorrect: ''},
                {id: 'pl3', type: QuestionType.WRITTEN_RESPONSE, text: '3. Anota un recuerdo o momento específico relacionado con esa razón.', answer: '', points: 2, feedback_correct: '¡Los detalles hacen la carta más especial!', feedback_incorrect: ''},
                {id: 'pl4', type: QuestionType.WRITTEN_RESPONSE, text: '4. ¿Hay alguna otra razón secundaria por la que estés agradecido/a?', answer: '', points: 1, feedback_correct: '¡Genial! Puedes incluirla también.', feedback_incorrect: ''},
                {id: 'pl5', type: QuestionType.WRITTEN_RESPONSE, text: '5. ¿Qué cualidad positiva describe mejor a esa persona? (ej: paciente, divertido, generosa)', answer: '', points: 1, feedback_correct: 'Eso es algo muy valioso.', feedback_incorrect: ''},
                {id: 'pl6', type: QuestionType.WRITTEN_RESPONSE, text: '6. ¿Cómo te hizo sentir esa persona con su acción? (ej: feliz, seguro, aliviado)', answer: '', points: 1, feedback_correct: 'Es importante expresar los sentimientos.', feedback_incorrect: ''},
                {id: 'pl7', type: QuestionType.WRITTEN_RESPONSE, text: '7. ¿Tu carta será formal o informal? ¿Por qué?', answer: '', points: 1, feedback_correct: 'Correcto, la relación define el tono.', feedback_incorrect: ''},
                {id: 'pl8', type: QuestionType.WRITTEN_RESPONSE, text: '8. ¿Qué saludo usarás? (ej: "Querida abuela", "Hola, Juan")', answer: '', points: 1, feedback_correct: 'Un buen comienzo.', feedback_incorrect: ''},
                {id: 'pl9', type: QuestionType.WRITTEN_RESPONSE, text: '9. ¿Cómo empezarás el primer párrafo? ¿Irás directo al grano o recordarás primero algo?', answer: '', points: 1, feedback_correct: 'Suena como un buen plan.', feedback_incorrect: ''},
                {id: 'pl10', type: QuestionType.WRITTEN_RESPONSE, text: '10. ¿Cuántos párrafos crees que tendrá el cuerpo de tu carta?', answer: '', points: 1, feedback_correct: 'Buena estructura.', feedback_incorrect: ''},
                {id: 'pl11', type: QuestionType.WRITTEN_RESPONSE, text: '11. ¿Qué te gustaría decirle en el párrafo de desarrollo principal?', answer: '', points: 2, feedback_correct: 'Eso será el corazón de tu carta.', feedback_incorrect: ''},
                {id: 'pl12', type: QuestionType.WRITTEN_RESPONSE, text: '12. ¿Cómo vas a concluir la carta, justo antes de la despedida?', answer: '', points: 2, feedback_correct: 'Un buen cierre es importante.', feedback_incorrect: ''},
                {id: 'pl13', type: QuestionType.WRITTEN_RESPONSE, text: '13. ¿Qué despedida usarás? (ej: "Con mucho cariño", "Un abrazo")', answer: '', points: 1, feedback_correct: 'Perfecto para el tono de tu carta.', feedback_incorrect: ''},
                {id: 'pl14', type: QuestionType.WRITTEN_RESPONSE, text: '14. ¿Qué es lo que más quieres que esa persona sienta al leer tu carta?', answer: '', points: 2, feedback_correct: 'Ese es un objetivo maravilloso.', feedback_incorrect: ''},
                {id: 'pl15', type: QuestionType.WRITTEN_RESPONSE, text: '15. ¿Hay alguna palabra o frase especial que siempre usen entre ustedes y que puedas incluir?', answer: '', points: 1, feedback_correct: '¡Ese es un detalle fantástico!', feedback_incorrect: ''},
            ]
        }
    ]
  },
   {
    id: 9, week: 3, day: 3,
    title: "Escribiendo el Borrador",
    objective: "Redactar el primer borrador de una carta de agradecimiento personal, aplicando lo planificado.",
    activities: [
      {
        id: '3-3-1',
        title: 'Lista de Verificación Pre-escritura',
        competency: Competency.WRITTEN_PRODUCTION,
        instructions: 'Antes de empezar a escribir, asegúrate de tener todo claro. Marca "Sí" una vez que hayas repasado cada punto de tu planificación.',
        questions: [
            { id: 'chk1', type: QuestionType.TRUE_FALSE, text: '1. ¿Tengo claro a quién le escribo?', answer: true, points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Define a tu destinatario.' },
            { id: 'chk2', type: QuestionType.TRUE_FALSE, text: '2. ¿Sé exactamente por qué le doy las gracias?', answer: true, points: 1, feedback_correct: '¡Genial!', feedback_incorrect: 'Aclara el motivo principal.' },
            { id: 'chk3', type: QuestionType.TRUE_FALSE, text: '3. ¿He pensado en un recuerdo concreto para incluir?', answer: true, points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Los detalles son importantes.' },
            { id: 'chk4', type: QuestionType.TRUE_FALSE, text: '4. ¿He decidido el tono (formal/informal)?', answer: true, points: 1, feedback_correct: '¡Clave!', feedback_incorrect: 'Esto define tu lenguaje.' },
            { id: 'chk5', type: QuestionType.TRUE_FALSE, text: '5. ¿Tengo una idea para el saludo?', answer: true, points: 1, feedback_correct: '¡Listo!', feedback_incorrect: 'Elige un buen saludo.' },
            { id: 'chk6', type: QuestionType.TRUE_FALSE, text: '6. ¿Tengo una idea para la despedida?', answer: true, points: 1, feedback_correct: '¡Adelante!', feedback_incorrect: 'Piensa en una despedida adecuada.' },
        ]
      },
      {
        id: '3-3-2',
        title: 'Mi Primer Borrador',
        competency: Competency.WRITTEN_PRODUCTION,
        isHomework: true,
        instructions: 'Usando tu mapa de ideas y la lista de verificación, escribe el primer borrador de tu carta. No te preocupes por la perfección, solo por expresar tus ideas y sentimientos. ¡Concéntrate en el contenido!',
        questions: [
          {id: 'q14', type: QuestionType.WRITTEN_RESPONSE, text: 'Escribe aquí tu borrador. Recuerda incluir todas las partes que planificaste.', answer: '', points: 15, feedback_correct: '¡Excelente comienzo! Este borrador tiene mucho potencial. En las próximas clases lo mejoraremos.', feedback_incorrect: ''}
        ]
      }
    ]
  },
  // Semana 4
  {
    id: 10, week: 4, day: 1,
    title: "Conectores de Causa y Efecto",
    objective: "Utilizar conectores para justificar las razones del agradecimiento de manera clara y fluida.",
    activities: [
      {
        id: '4-1-1',
        title: 'Uniendo Ideas',
        competency: Competency.GRAMMAR,
        instructions: 'Los conectores nos ayudan a que nuestras ideas fluyan mejor. Completa las siguientes oraciones con el conector más adecuado de la lista: porque, ya que, debido a, por eso, así que, en consecuencia.',
        questions: [
          {id: 'co1', type: QuestionType.WRITTEN_RESPONSE, text: 'Te doy las gracias ______ siempre me escuchas.', answer: 'porque', points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Intenta con un conector de causa.'},
          {id: 'co2', type: QuestionType.WRITTEN_RESPONSE, text: 'Me ayudaste mucho con el proyecto, _____ te traje este detalle.', answer: 'por eso', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'Intenta con un conector de consecuencia.'},
          {id: 'co3', type: QuestionType.WRITTEN_RESPONSE, text: 'No pude venir ayer ______ estaba enfermo.', answer: 'porque', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Explica la causa.'},
          {id: 'co4', type: QuestionType.WRITTEN_RESPONSE, text: 'Estudié toda la noche, _____ aprobé el examen.', answer: 'así que', points: 1, feedback_correct: '¡Exacto!', feedback_incorrect: 'Muestra el resultado.'},
          {id: 'co5', type: QuestionType.WRITTEN_RESPONSE, text: '______ tu generosidad, pudimos completar la meta.', answer: 'Debido a', points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Indica la causa al inicio.'},
          {id: 'co6', type: QuestionType.WRITTEN_RESPONSE, text: 'Tu consejo fue muy sabio. _____, tomé una buena decisión.', answer: 'En consecuencia', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Muestra un resultado formal.'},
          {id: 'co7', type: QuestionType.WRITTEN_RESPONSE, text: 'Estoy feliz _____ viniste a mi fiesta.', answer: 'porque', points: 1, feedback_correct: '¡Correcto!', feedback_incorrect: 'Explica la causa de tu felicidad.'},
          {id: 'co8', type: QuestionType.WRITTEN_RESPONSE, text: 'Llegaste tarde, _____ te perdiste el comienzo de la película.', answer: 'así que', points: 1, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Muestra la consecuencia.'},
          {id: 'co9', type: QuestionType.WRITTEN_RESPONSE, text: '______ eres mi mejor amigo, confío en ti.', answer: 'Ya que', points: 1, feedback_correct: '¡Muy bien!', feedback_incorrect: 'Es otra forma de decir "porque".'},
          {id: 'co10', type: QuestionType.WRITTEN_RESPONSE, text: 'Siempre eres amable con todos, _____ la gente te quiere mucho.', answer: 'por eso', points: 1, feedback_correct: '¡Exacto!', feedback_incorrect: 'Muestra la consecuencia de ser amable.'},
          {id: 'co11', type: QuestionType.WRITTEN_RESPONSE, text: 'Revisa tu borrador y encuentra un lugar donde puedas añadir "porque". Escribe la frase completa.', answer: '', points: 2, feedback_correct: '¡Buen uso del conector!', feedback_incorrect: ''},
          {id: 'co12', type: QuestionType.WRITTEN_RESPONSE, text: 'Ahora, encuentra un lugar donde puedas añadir "por eso". Escribe la frase completa.', answer: '', points: 2, feedback_correct: '¡Excelente conexión de ideas!', feedback_incorrect: ''},
          {id: 'co13', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase de agradecimiento usando "gracias a".', answer: '', points: 2, feedback_correct: '¡Muy bien!', feedback_incorrect: ''},
          {id: 'co14', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase de agradecimiento usando "ya que".', answer: '', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: ''},
          {id: 'co15', type: QuestionType.WRITTEN_RESPONSE, text: 'Crea una frase de agradecimiento usando "así que".', answer: '', points: 2, feedback_correct: '¡Excelente!', feedback_incorrect: ''},
        ]
      }
    ]
  },
    {
    id: 11, week: 4, day: 2,
    title: "Revisión entre Pares",
    objective: "Mejorar el borrador de la carta a través de la retroalimentación constructiva de un compañero.",
    activities: [
      {
        id: '4-2-1',
        title: 'Guía para el Buen Revisor',
        competency: Competency.WRITTEN_PRODUCTION,
        instructions: 'Intercambia tu borrador con un compañero. Lee su carta con atención y completa esta guía. Recuerda ser amable y constructivo con tus sugerencias.',
        questions: [
            { id: 'r1', type: QuestionType.TRUE_FALSE, text: '1. ¿El saludo es apropiado para la persona a la que se dirige?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r2', type: QuestionType.TRUE_FALSE, text: '2. ¿El primer párrafo deja claro el motivo de la carta?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r3', type: QuestionType.WRITTEN_RESPONSE, text: '3. ¿Cuál es la razón principal del agradecimiento?', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r4', type: QuestionType.TRUE_FALSE, text: '4. ¿La carta menciona algún recuerdo o momento específico?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r5', type: QuestionType.WRITTEN_RESPONSE, text: '5. Copia la frase que más te ha gustado de la carta.', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r6', type: QuestionType.TRUE_FALSE, text: '6. ¿El autor expresa claramente sus sentimientos?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r7', type: QuestionType.TRUE_FALSE, text: '7. ¿La carta utiliza conectores como "porque" o "por eso"?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r8', type: QuestionType.WRITTEN_RESPONSE, text: '8. Sugiere un adjetivo positivo que podría añadir para describir a la persona.', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r9', type: QuestionType.TRUE_FALSE, text: '9. ¿Hay alguna oración que sea un poco confusa o demasiado larga?', answer: false, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r10', type: QuestionType.WRITTEN_RESPONSE, text: '10. Si alguna oración es confusa, ¿cómo podría reescribirse?', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r11', type: QuestionType.TRUE_FALSE, text: '11. ¿El párrafo final resume bien la idea de gratitud?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r12', type: QuestionType.TRUE_FALSE, text: '12. ¿La despedida encaja con el tono general de la carta?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r13', type: QuestionType.TRUE_FALSE, text: '13. ¿La firma es clara?', answer: true, points: 1, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r14', type: QuestionType.WRITTEN_RESPONSE, text: '14. Un consejo positivo para tu compañero:', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
            { id: 'r15', type: QuestionType.WRITTEN_RESPONSE, text: '15. La carta en general te hizo sentir...', answer: '', points: 2, feedback_correct: 'Registrado.', feedback_incorrect: 'Registrado.'},
        ]
      }
    ]
  },
  {
    id: 12, week: 4, day: 3,
    title: "Foco en la Ortografía",
    objective: "Revisar y corregir errores de acentuación comunes (monosílabos) y reglas generales.",
    activities: [
      {
        id: '4-3-1',
        title: 'El Poder de la Tilde',
        competency: Competency.GRAMMAR,
        isHomework: true,
        instructions: 'La tilde diacrítica diferencia palabras que se escriben igual pero significan cosas distintas. Elige la opción correcta para cada oración.',
        questions: [
          {id: 't1', type: QuestionType.MULTIPLE_CHOICE, text: '___ coche es rojo.', options: ['El', 'Él'], answer: 'El', points: 1, feedback_correct: '¡Correcto! "El" es un artículo.', feedback_incorrect: 'Aquí "El" acompaña a "coche", es un artículo y no lleva tilde.'},
          {id: 't2', type: QuestionType.MULTIPLE_CHOICE, text: '___ es mi hermano.', options: ['El', 'Él'], answer: 'Él', points: 1, feedback_correct: '¡Correcto! "Él" es un pronombre personal.', feedback_incorrect: 'Aquí se refiere a una persona, es un pronombre y sí lleva tilde.'},
          {id: 't3', type: QuestionType.MULTIPLE_CHOICE, text: '¿Quieres ___ o café?', options: ['te', 'té'], answer: 'té', points: 1, feedback_correct: '¡Correcto! "Té" es la bebida.', feedback_incorrect: 'La bebida lleva tilde.'},
          {id: 't4', type: QuestionType.MULTIPLE_CHOICE, text: '___ quiero mucho.', options: ['Te', 'Té'], answer: 'Te', points: 1, feedback_correct: '¡Correcto! "Te" es un pronombre.', feedback_incorrect: 'Cuando no es la bebida, no lleva tilde.'},
          {id: 't5', type: QuestionType.MULTIPLE_CHOICE, text: 'Es un regalo para ___.', options: ['mi', 'mí'], answer: 'mí', points: 1, feedback_correct: '¡Correcto! "Mí" es un pronombre personal.', feedback_incorrect: 'Después de "para", se usa "mí" con tilde.'},
          {id: 't6', type: QuestionType.MULTIPLE_CHOICE, text: 'Ese es ___ lápiz.', options: ['mi', 'mí'], answer: 'mi', points: 1, feedback_correct: '¡Correcto! "Mi" es un posesivo.', feedback_incorrect: 'Indica posesión, no lleva tilde.'},
          {id: 't7', type: QuestionType.MULTIPLE_CHOICE, text: '___ eres mi mejor amigo.', options: ['Tu', 'Tú'], answer: 'Tú', points: 1, feedback_correct: '¡Correcto! "Tú" es un pronombre personal.', feedback_incorrect: 'Se refiere a la persona, lleva tilde.'},
          {id: 't8', type: QuestionType.MULTIPLE_CHOICE, text: '___ casa es muy grande.', options: ['Tu', 'Tú'], answer: 'Tu', points: 1, feedback_correct: '¡Correcto! "Tu" es un posesivo.', feedback_incorrect: 'Indica posesión, no lleva tilde.'},
          {id: 't9', type: QuestionType.MULTIPLE_CHOICE, text: 'No ___ si vendrá.', options: ['se', 'sé'], answer: 'sé', points: 1, feedback_correct: '¡Correcto! "Sé" del verbo saber.', feedback_incorrect: 'Del verbo "saber", siempre con tilde.'},
          {id: 't10', type: QuestionType.MULTIPLE_CHOICE, text: 'El niño ___ cayó.', options: ['se', 'sé'], answer: 'se', points: 1, feedback_correct: '¡Correcto! "Se" es un pronombre.', feedback_incorrect: 'Cuando no es del verbo saber, no lleva tilde.'},
          {id: 't11', type: QuestionType.MULTIPLE_CHOICE, text: 'Quiero ___ chocolate.', options: ['mas', 'más'], answer: 'más', points: 1, feedback_correct: '¡Correcto! "Más" de cantidad.', feedback_incorrect: 'Indica cantidad, lleva tilde.'},
          {id: 't12', type: QuestionType.MULTIPLE_CHOICE, text: 'Lo intenté, ___ no pude.', options: ['mas', 'más'], answer: 'mas', points: 1, feedback_correct: '¡Correcto! "Mas" significa "pero".', feedback_incorrect: 'Cuando se puede sustituir por "pero", no lleva tilde.'},
          {id: 't13', type: QuestionType.WRITTEN_RESPONSE, text: 'Corrige la frase: "El me dijo que tu iras por el te."', answer: 'Él me dijo que tú irás por el té.', points: 2, feedback_correct: '¡Perfecto!', feedback_incorrect: 'Revisa los pronombres y el posesivo.'},
          {id: 't14', type: QuestionType.WRITTEN_RESPONSE, text: 'Revisa la acentuación de las palabras agudas en tu borrador. ¿Encontraste alguna que corregir?', answer: '', points: 2, feedback_correct: '¡Buen trabajo de revisión!', feedback_incorrect: ''},
          {id: 't15', type: QuestionType.WRITTEN_RESPONSE, text: 'Revisa la acentuación de las palabras graves en tu borrador. ¿Encontraste alguna que corregir?', answer: '', points: 2, feedback_correct: '¡Excelente!', feedback_incorrect: ''},
        ]
      }
    ]
  },
    // Semana 5
  {
    id: 13, week: 5, day: 1,
    title: "Redacción de la Versión Final",
    objective: "Escribir la versión final de la carta, incorporando las correcciones y prestando atención a la presentación.",
    activities: [
      {
        id: '5-1-1',
        title: 'Lista de Verificación Final',
        competency: Competency.WRITTEN_PRODUCTION,
        instructions: 'Antes de pasar tu carta a limpio, haz una última revisión con esta lista.',
        questions: [
            { id: 'vf1', type: QuestionType.TRUE_FALSE, text: '1. ¿He incluido todas las partes de la carta (saludo, cuerpo, despedida, firma)?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf2', type: QuestionType.TRUE_FALSE, text: '2. ¿He aplicado las sugerencias de mi compañero/a?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf3', type: QuestionType.TRUE_FALSE, text: '3. ¿He añadido conectores para que se lea mejor?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf4', type: QuestionType.TRUE_FALSE, text: '4. ¿He revisado las tildes en "él/el", "tú/tu", "mí/mi"?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf5', type: QuestionType.TRUE_FALSE, text: '5. ¿He leído la carta en voz alta para ver si "suena" bien?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf6', type: QuestionType.TRUE_FALSE, text: '6. ¿He corregido todos los errores de ortografía que encontré?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
            { id: 'vf7', type: QuestionType.TRUE_FALSE, text: '7. ¿Estoy contento/a con el resultado?', answer: true, points: 1, feedback_correct: 'Comprobado.', feedback_incorrect: 'Comprobado.'},
        ]
      },
      {
        id: '5-1-2',
        title: 'Pasando en Limpio',
        competency: Competency.WRITTEN_PRODUCTION,
        instructions: 'Ahora sí, escribe la versión final de tu carta. ¡Que quede preciosa! Presta atención a la caligrafía, los márgenes y la limpieza. Puedes usar un papel especial o decorarla si quieres.',
        content: 'Este es el resultado de todo tu esfuerzo. ¡Siéntete orgulloso/a!',
        questions: [
            {id: 'final_draft', type: QuestionType.WRITTEN_RESPONSE, text: 'Escribe aquí tu versión final para que la maestra pueda verla.', answer: '', points: 15, feedback_correct: '¡Un trabajo fantástico! Esta carta está llena de sentimiento y muy bien escrita.', feedback_incorrect: ''}
        ]
      }
    ]
  },
  {
    id: 14, week: 5, day: 2,
    title: "Práctica de Lectura en Voz Alta",
    objective: "Practicar la lectura de la carta con la entonación y emoción adecuadas para comunicarla oralmente.",
    activities: [
      {
        id: '5-2-1',
        title: 'Leer con Sentimiento',
        competency: Competency.ORAL_PRODUCTION,
        instructions: 'Vamos a practicar la lectura de nuestras cartas. En parejas, léanse mutuamente sus cartas. El que escucha, tomará notas sobre los puntos de abajo.',
        content: '<b>Guía para el oyente:</b><br>1. ¿La voz fue clara y se entendió todo?<br>2. ¿Hizo pausas en los puntos y comas?<br>3. ¿Puso más emoción o énfasis en alguna parte? ¿Cuál?<br>4. Un consejo para que su lectura sea aún mejor.'
      },
      {
        id: '5-2-2',
        title: 'Autoevaluación de Lectura',
        competency: Competency.ORAL_PRODUCTION,
        instructions: 'Después de practicar, reflexiona sobre tu propia lectura.',
        questions: [
            {id: 'lec1', type: QuestionType.MULTIPLE_CHOICE, text: '1. Mi volumen de voz fue:', options: ['Muy bajo', 'Adecuado', 'Muy alto'], answer: 'Adecuado', points: 1, feedback_correct: '¡Bien!', feedback_incorrect: ''},
            {id: 'lec2', type: QuestionType.MULTIPLE_CHOICE, text: '2. Mi velocidad al leer fue:', options: ['Muy rápida', 'Adecuada', 'Muy lenta'], answer: 'Adecuada', points: 1, feedback_correct: '¡Bien!', feedback_incorrect: ''},
            {id: 'lec3', type: QuestionType.TRUE_FALSE, text: '3. Hice pausas para respirar y dar sentido a las frases.', answer: true, points: 2, feedback_correct: '¡Clave!', feedback_incorrect: ''},
            {id: 'lec4', type: QuestionType.TRUE_FALSE, text: '4. Traté de poner emoción en las partes más importantes.', answer: true, points: 2, feedback_correct: '¡Eso marca la diferencia!', feedback_incorrect: ''},
            {id: 'lec5', type: QuestionType.WRITTEN_RESPONSE, text: '5. ¿Qué parte de la carta me cuesta más leer en voz alta?', answer: '', points: 2, feedback_correct: 'Reconocerlo es el primer paso para mejorar.', feedback_incorrect: ''},
            {id: 'lec6', type: QuestionType.WRITTEN_RESPONSE, text: '6. ¿Qué parte me sale mejor o me gusta más cómo suena?', answer: '', points: 2, feedback_correct: '¡Genial! Potencia esa parte.', feedback_incorrect: ''},
            {id: 'lec7', type: QuestionType.WRITTEN_RESPONSE, text: '7. Un objetivo para mi próxima lectura en público es...', answer: '', points: 2, feedback_correct: '¡Gran meta!', feedback_incorrect: ''},
        ]
      }
    ]
  },
  {
    id: 15, week: 5, day: 3,
    title: "El Toque Final: La Entrega",
    objective: "Reflexionar sobre las diferentes formas de entregar una carta y el impacto emocional del acto.",
    activities: [
      {
        id: '5-3-1',
        title: 'Plan de Entrega',
        competency: Competency.EXTRA,
        isHomework: true,
        instructions: 'El acto de entregar la carta es tan importante como escribirla. Piensa y planifica ese momento especial respondiendo a estas preguntas.',
        questions: [
          {id: 'en1', type: QuestionType.WRITTEN_RESPONSE, text: '1. ¿Ya decidiste cómo la vas a entregar? (en mano, en un sobre, etc.)', answer: '', points: 1, feedback_correct: '¡Suena bien!', feedback_incorrect: ''},
          {id: 'en2', type: QuestionType.WRITTEN_RESPONSE, text: '2. ¿Cuál crees que es el mejor momento del día para hacerlo? ¿Por qué?', answer: '', points: 2, feedback_correct: 'Has pensado en todo.', feedback_incorrect: ''},
          {id: 'en3', type: QuestionType.WRITTEN_RESPONSE, text: '3. ¿Dirás algo al entregarla o dejarás que la carta hable por sí sola?', answer: '', points: 2, feedback_correct: 'Cualquiera de las dos es una buena opción.', feedback_incorrect: ''},
          {id: 'en4', type: QuestionType.WRITTEN_RESPONSE, text: '4. ¿Te gustaría estar presente cuando la lea o prefieres que la lea en privado?', answer: '', points: 2, feedback_correct: 'Es una elección muy personal.', feedback_incorrect: ''},
          {id: 'en5', type: QuestionType.WRITTEN_RESPONSE, text: '5. ¿Cómo crees que se sentirá la persona al recibir una carta escrita a mano por ti?', answer: '', points: 2, feedback_correct: 'Seguro que se sentirá así.', feedback_incorrect: ''},
          {id: 'en6', type: QuestionType.WRITTEN_RESPONSE, text: '6. ¿Y tú, cómo crees que te sentirás en ese momento?', answer: '', points: 2, feedback_correct: 'Es una emoción muy bonita.', feedback_incorrect: ''},
          {id: 'en7', type: QuestionType.WRITTEN_RESPONSE, text: '7. ¿Crees que este gesto puede fortalecer tu relación con esa persona? ¿Por qué?', answer: '', points: 2, feedback_correct: 'Sin duda, estos detalles importan.', feedback_incorrect: ''},
          {id: 'en8', type: QuestionType.WRITTEN_RESPONSE, text: '8. ¿Qué harás si la persona se emociona mucho?', answer: '', points: 2, feedback_correct: 'Esa es una buena reacción.', feedback_incorrect: ''},
          {id: 'en9', type: QuestionType.WRITTEN_RESPONSE, text: '9. Además de la carta, ¿podrías añadir algún otro pequeño detalle?', answer: '', points: 1, feedback_correct: '¡Sería un extra genial!', feedback_incorrect: ''},
          {id: 'en10', type: QuestionType.WRITTEN_RESPONSE, text: '10. Anota aquí la fecha en la que planeas entregar tu carta.', answer: '', points: 1, feedback_correct: '¡Ponte una alarma!', feedback_incorrect: ''},
        ]
      }
    ]
  },
    // Semana 6
  {
    id: 16, week: 6, day: 1,
    title: "Compartiendo Nuestras Cartas",
    objective: "Entregar la carta a su destinatario y compartir la experiencia con la clase, fomentando la empatía.",
    activities: [
      {
        id: '6-1-1',
        title: 'La Experiencia de Agradecer',
        competency: Competency.ORAL_PRODUCTION,
        instructions: '¡Ha llegado el momento de compartir! Aquellos que ya entregaron su carta, cuéntennos su experiencia. Usen estas preguntas como guía.',
        questions: [
            { id: 'ex1', type: QuestionType.JUSTIFY, text: '1. ¿A quién le entregaste la carta?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex2', type: QuestionType.JUSTIFY, text: '2. ¿Cómo la entregaste?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex3', type: QuestionType.JUSTIFY, text: '3. ¿Qué fue lo primero que dijo o hizo la persona al recibirla?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex4', type: QuestionType.JUSTIFY, text: '4. ¿Cuál fue su reacción al leerla? (sorpresa, alegría, emoción...)"', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex5', type: QuestionType.JUSTIFY, text: '5. ¿Hubo alguna frase de la carta que le gustara especialmente?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex6', type: QuestionType.JUSTIFY, text: '6. ¿Cómo te sentiste tú al ver su reacción?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex7', type: QuestionType.JUSTIFY, text: '7. ¿Te dijo algo después de leerla?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex8', type: QuestionType.JUSTIFY, text: '8. ¿Fue un momento cómodo o un poco vergonzoso al principio?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex9', type: QuestionType.JUSTIFY, text: '9. ¿Crees que a la persona le gustó el detalle?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex10', type: QuestionType.JUSTIFY, text: '10. ¿Harías algo diferente la próxima vez?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex11', type: QuestionType.JUSTIFY, text: '11. ¿Recomendarías a tus compañeros hacer algo así?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex12', type: QuestionType.JUSTIFY, text: '12. ¿Qué fue lo más difícil de todo el proceso?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex13', type: QuestionType.JUSTIFY, text: '13. ¿Qué fue lo más bonito de todo el proceso?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex14', type: QuestionType.JUSTIFY, text: '14. ¿Crees que ahora es más fácil para ti decir "gracias"?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
            { id: 'ex15', type: QuestionType.JUSTIFY, text: '15. ¿Qué has aprendido sobre la gratitud que no sabías antes?', answer: '', points: 1, feedback_correct: 'Gracias por compartir.', feedback_incorrect: ''},
        ]
      }
    ]
  },
  {
    id: 17, week: 6, day: 2,
    title: "Más Allá de la Carta",
    objective: "Explorar e idear otras formas creativas de expresar gratitud en la vida diaria.",
    activities: [
      {
        id: '6-2-1',
        title: 'Lluvia de Ideas: Actos de Gratitud',
        competency: Competency.EXTRA,
        instructions: 'Las cartas son maravillosas, pero hay muchas formas de dar las gracias. Para cada situación, propón una forma de agradecer SIN escribir una carta.',
        questions: [
            {id: 'ag1', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 1: Tu mamá te prepara tu comida favorita.', answer: '', points: 1, feedback_correct: '¡Gran idea!', feedback_incorrect: ''},
            {id: 'ag2', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 2: Un compañero te presta un lápiz que necesitabas.', answer: '', points: 1, feedback_correct: '¡Bonito gesto!', feedback_incorrect: ''},
            {id: 'ag3', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 3: Tu papá te ayuda con una tarea difícil.', answer: '', points: 1, feedback_correct: '¡Le encantará!', feedback_incorrect: ''},
            {id: 'ag4', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 4: Tu hermano/a te deja jugar con su juguete preferido.', answer: '', points: 1, feedback_correct: '¡Eso es ser un buen hermano/a!', feedback_incorrect: ''},
            {id: 'ag5', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 5: Un profesor/a te explica algo pacientemente.', answer: '', points: 1, feedback_correct: '¡Lo apreciará mucho!', feedback_incorrect: ''},
            {id: 'ag6', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 6: Tu abuelo/a te cuenta una historia interesante.', answer: '', points: 1, feedback_correct: '¡Un gesto muy tierno!', feedback_incorrect: ''},
            {id: 'ag7', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 7: Un amigo te defiende en una discusión.', answer: '', points: 1, feedback_correct: '¡Eso es amistad!', feedback_incorrect: ''},
            {id: 'ag8', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 8: Alguien te sujeta la puerta para que pases.', answer: '', points: 1, feedback_correct: '¡La cortesía es importante!', feedback_incorrect: ''},
            {id: 'ag9', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 9: Tus amigos te organizan una fiesta sorpresa.', answer: '', points: 1, feedback_correct: '¡Sería genial!', feedback_incorrect: ''},
            {id: 'ag10', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 10: El conductor del autobús escolar te espera porque llegas tarde.', answer: '', points: 1, feedback_correct: '¡Un detalle que se agradece!', feedback_incorrect: ''},
            {id: 'ag11', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 11: Tu mascota te recibe con alegría al llegar a casa.', answer: '', points: 1, feedback_correct: '¡El amor incondicional también se agradece!', feedback_incorrect: ''},
            {id: 'ag12', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 12: Un vecino te devuelve algo que perdiste.', answer: '', points: 1, feedback_correct: '¡Eso demuestra honestidad!', feedback_incorrect: ''},
            {id: 'ag13', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 13: El personal de limpieza del colegio deja todo impecable.', answer: '', points: 1, feedback_correct: '¡Un trabajo muy importante!', feedback_incorrect: ''},
            {id: 'ag14', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 14: Un amigo comparte su merienda contigo.', answer: '', points: 1, feedback_correct: '¡Qué generosidad!', feedback_incorrect: ''},
            {id: 'ag15', type: QuestionType.WRITTEN_RESPONSE, text: 'Situación 15: Simplemente, por un día soleado y bonito.', answer: '', points: 1, feedback_correct: '¡También se puede agradecer a la vida!', feedback_incorrect: ''},
        ]
      }
    ]
  },
  {
    id: 18, week: 6, day: 3,
    title: "Proyecto Final y Celebración",
    objective: "Compartir las cartas finales, reflexionar sobre lo aprendido y celebrar el poder de la gratitud.",
    activities: [
      {
        id: '6-3-1',
        title: 'Galería de Cartas y Lectura Voluntaria',
        competency: Competency.ORAL_PRODUCTION,
        instructions: 'De forma voluntaria, los estudiantes que lo deseen pueden leer sus cartas en voz alta a la clase. Escuchemos con respeto y demos un fuerte aplauso a cada valiente lector.'
      },
      {
        id: '6-3-2',
        title: 'Repaso Final de la Unidad',
        competency: Competency.GRAMMAR,
        instructions: 'Demostremos todo lo que hemos aprendido con este pequeño test final.',
        questions: [
            { id: 'fin1', type: QuestionType.TRUE_FALSE, text: 'Una carta a un director de periódico debe ser informal.', answer: false, points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Debe ser formal.' },
            { id: 'fin2', type: QuestionType.MULTIPLE_CHOICE, text: '¿Qué palabra lleva tilde para indicar que es un pronombre personal?', options: ['El', 'Tu', 'Mi', 'Él'], answer: 'Él', points: 1, feedback_correct: 'Correcto.', feedback_incorrect: 'Es "Él".' },
            { id: 'fin3', type: QuestionType.WRITTEN_RESPONSE, text: 'Escribe las 5 partes principales de una carta formal.', answer: 'Fecha, Destinatario, Saludo, Cuerpo, Despedida', points: 2, feedback_correct: '¡Muy bien!', feedback_incorrect: '' },
            { id: 'fin4', type: QuestionType.MULTIPLE_CHOICE, text: 'La frase "¡Qué día tan bonito!" es...', options: ['Interrogativa', 'Exclamativa', 'Enunciativa'], answer: 'Exclamativa', points: 1, feedback_correct: 'Correcto.', feedback_incorrect: '' },
            { id: 'fin5', type: QuestionType.WRITTEN_RESPONSE, text: 'Completa con un conector de causa: "Estoy contento ______ has venido."', answer: 'porque', points: 1, feedback_correct: 'Correcto.', feedback_incorrect: '' },
        ]
      },
      {
        id: '6-3-3',
        title: 'Actividad Extra: Nube de Gratitud',
        competency: Competency.EXTRA,
        instructions: 'Para terminar, cada uno dirá en una palabra algo por lo que se siente agradecido después de esta unidad. Lo anotaremos en la pizarra para crear una gran "nube de gratitud" de toda la clase.',
      }
    ]
  }
];
