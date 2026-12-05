/* Spanish lessons. When Spanish is chosen in Settings, these replace the English lesson text at load. */
(function () {
  var ES = {
  sections: {
    foundations: { title: 'Fundamentos del dinero', summary: 'Para qué sirve el dinero y cómo pensar en él antes de gastar un dólar.' },
    budgeting: { title: 'Presupuesto', summary: 'Un plan para cada pago que de verdad vas a seguir.' },
    banking: { title: 'Cuentas bancarias', summary: 'Cuentas, cargos y dónde está más seguro tu dinero.' },
    saving: { title: 'Ahorro', summary: 'Fondos de emergencia y ahorro en piloto automático.' },
    credit: { title: 'Crédito', summary: 'Cómo funcionan los puntajes de crédito y cómo construir uno desde cero.' },
    debt: { title: 'Deudas', summary: 'Cómo funcionan los intereses y la forma más inteligente de pagar deudas.' },
    taxes: { title: 'Impuestos', summary: 'Cómo leer tu cheque de pago y presentar tu primera declaración.' },
    investing: { title: 'Inversión', summary: 'Acciones, bonos, fondos y por qué el tiempo hace el trabajo pesado.' },
    retirement: { title: 'Jubilación', summary: 'El 401(k), las cuentas IRA y por qué empezar temprano gana.' },
    insurance: { title: 'Seguros', summary: 'Proteger lo que has construido de un mal día.' }
  },
  lessons: {
    'foundations-1': {
      title: 'Para qué sirve el dinero',
      blocks: [
        { t: 'p', x: 'El dinero no es la meta. Es una herramienta que convierte el trabajo que haces hoy en cosas que necesitas, cosas que disfrutas y un colchón para el futuro. Antes de aprender cualquier truco de presupuesto, conviene saber para qué usas realmente tu dinero.' },
        { t: 'h2', x: 'El dinero hace tres trabajos' },
        { t: 'p', x: 'Primero, cubre lo que necesitas ahora: vivienda, comida y transporte para ir al trabajo o a la escuela. Segundo, paga cosas que disfrutas hoy, porque una vida sin espacio para el gusto es difícil de sostener. Tercero, protege y construye tu futuro: un colchón para imprevistos y una ventaja para metas más grandes.' },
        { t: 'card', k: 'insight', x: 'Cada dólar tiene un trabajo. Cuando se lo das a propósito, dejas de preguntarte adónde se fue tu dinero.' },
        { t: 'h2', x: 'Por qué el dinero da estrés' },
        { t: 'p', x: 'La mayor parte del estrés con el dinero viene de no saber: no saber qué entra, qué sale, o si una cuenta inesperada te hundiría. No necesitas ser bueno en matemáticas para arreglarlo. Necesitas una imagen clara, y las próximas lecciones te ayudan a armarla.' },
        { t: 'card', k: 'mistake', x: 'Pensar que el dinero es solo para quienes tienen mucho. Los hábitos importan más cuando el dinero escasea, porque hay menos margen para imprevistos.' },
        { t: 'h2', x: 'Empieza poniéndole nombre a esos trabajos' },
        { t: 'p', x: 'Anota lo que quieres que haga tu dinero durante el próximo año. El alquiler y la comida estarán en la lista. Quizá también un viaje, una computadora o pagar una tarjeta.' },
        { t: 'card', k: 'try', x: 'Abre una nota en tu teléfono y escribe tres cosas que quieres que tu dinero haga este año. Pon un precio aproximado al lado de cada una.' }
      ],
      glossary: [
        ['Ingreso', 'Dinero que recibes, como el pago de un trabajo.'],
        ['Gasto', 'Dinero que gastas.'],
        ['Fondo de emergencia', 'Dinero que apartas para imprevistos, como la reparación de un carro o un turno perdido.']
      ],
      faq: [
        ['¿Necesito mucho dinero para empezar?', 'No. Los hábitos funcionan igual con cualquier cantidad, y empezar con poco es como empieza la mayoría.'],
        ['¿Está mal gastar en cosas que disfruto?', 'No. Gastar en lo que disfrutas es parte de un plan que puedes mantener. La meta es elegirlo a propósito.']
      ],
      quiz: [
        { p: '¿Cuál describe mejor lo que es el dinero?', o: ['Una nota de qué tan exitoso eres', 'Una herramienta para cubrir necesidades, disfrutar la vida y prepararte para después', 'Algo en lo que es mejor no pensar', 'Solo sirve cuando ganas mucho'], a: 1, why: 'El dinero es una herramienta. Sus tres trabajos son cubrir necesidades, pagar lo que disfrutas y prepararte para el futuro.' },
        { p: '¿Cuál de estas es una forma de darle un trabajo a tus dólares?', o: ['Revisar tu saldo una vez al mes', 'Decidir de antemano qué parte va al alquiler, a la diversión y al ahorro', 'Gastar primero y ver qué queda', 'Guardar todo en efectivo'], a: 1, why: 'Decidir por adelantado es lo que le da un trabajo a cada dólar, en vez de descubrir después adónde se fue.' },
        { p: 'Un amigo dice que hacer un presupuesto es solo para quienes tienen mucho dinero. ¿Cuál es la mejor respuesta?', o: ['Tienes razón, espera a ganar más', 'Los hábitos importan más cuando el dinero escasea, porque hay menos margen para imprevistos', 'Solo importa si tienes deudas', 'Los presupuestos no funcionan'], a: 1, why: 'Cuando el dinero escasea, un imprevisto puede causar problemas serios, así que tener un plan importa todavía más.' },
        { p: '¿Cuál de estos es uno de los tres trabajos del dinero?', o: ['Impresionar a otras personas', 'Evitar que gastes nunca', 'Demostrar qué tan exitoso eres', 'Proteger y construir tu futuro'], a: 3, why: 'El dinero cubre lo que necesitas ahora, paga lo que disfrutas y protege y construye tu futuro.' },
        { p: 'La mayor parte del estrés por el dinero viene principalmente de:', o: ['Ganar demasiado', 'Tener una cuenta de ahorros', 'No saber qué entra y qué sale', 'Ser malo en matemáticas'], a: 2, why: 'No saber qué entra, qué sale o si una factura inesperada te hundiría es la fuente habitual del estrés.' },
        { p: '¿Por qué una vida sin espacio para divertirse suele no funcionar?', o: ['Divertirse siempre es gratis', 'Los bancos exigen gastar en diversión', 'Divertirse es más importante que las necesidades', 'Es difícil mantenerla por mucho tiempo'], a: 3, why: 'Un plan sin espacio para disfrutar la vida es difícil de cumplir, por eso disfrutar es uno de los tres trabajos del dinero.' },
        { p: 'No necesitas ser bueno en matemáticas para resolver el estrés por el dinero. ¿Qué necesitas en cambio?', o: ['Una imagen clara de tu dinero', 'Una tarjeta de crédito', 'Un ingreso muy alto', 'Un asesor financiero'], a: 0, why: 'Una imagen clara de lo que entra y sale es el punto de partida, y las próximas lecciones te ayudan a construirla.' },
        { p: '¿Cuál es el mejor ejemplo de darle un trabajo a un dólar a propósito?', o: ['Olvidarte de él', 'Dejarlo en el bolsillo', 'Gastarlo y luego ver qué queda', 'Decidir que irá a un viaje para el que estás ahorrando'], a: 3, why: 'Decidir de antemano para qué sirve un dólar es lo que le da un trabajo.' },
        { p: 'Cuando el dinero está justo, hábitos como el presupuesto importan:', o: ['Para nada', 'Menos, porque hay poco que manejar', 'Solo para los ricos', 'Más, porque hay menos margen para imprevistos'], a: 3, why: 'Cuando el dinero está justo, un imprevisto duele más, así que los hábitos claros importan más.' },
        { p: '¿Cuál es un buen primer paso para ponerle nombre a los trabajos de tu dinero?', o: ['Pedir un préstamo', 'Enumerar lo que quieres que haga tu dinero este año, con precios aproximados', 'Esperar a ganar más', 'Abrir cinco cuentas nuevas'], a: 1, why: 'Enumerar algunas metas con precios aproximados convierte la preocupación vaga en un plan.' }
      ]
    },
    'foundations-2': {
      title: 'Ingresos, gastos y patrimonio neto',
      blocks: [
        { t: 'p', x: 'Tres números describen casi todo sobre tu dinero: lo que entra, lo que sale y lo que vales en papel. Puedes encontrar los tres en unos diez minutos.' },
        { t: 'h2', x: 'Ingresos y gastos: los dos lados' },
        { t: 'p', x: '<strong>Ingreso</strong> es todo lo que entra: pagos del trabajo, trabajos extra y regalos con los que puedes contar. Los <strong>gastos</strong> son todo lo que sale. Si el ingreso es mayor que los gastos, tienes espacio para ahorrar. Si es menor, la diferencia se cubre con deudas o con tus ahorros, y ninguna de las dos opciones dura.' },
        { t: 'card', k: 'insight', x: 'La diferencia entre ingresos y gastos importa más que el tamaño de cualquiera de los dos números.' },
        { t: 'h2', x: 'Gastos fijos y variables' },
        { t: 'p', x: 'Los gastos <strong>fijos</strong> se mantienen más o menos iguales cada mes, como el alquiler o el plan del teléfono. Los gastos <strong>variables</strong> cambian, como el supermercado y comer fuera. Los variables son donde puedes cambiar las cosas más rápido.' },
        { t: 'h2', x: 'Patrimonio neto: una foto del momento' },
        { t: 'p', x: 'El <strong>patrimonio neto</strong> es lo que tienes menos lo que debes. Suma tus activos, como efectivo y ahorros, y réstale tus deudas, como un préstamo estudiantil o el saldo de una tarjeta. Al principio puede ser negativo, sobre todo con préstamos estudiantiles, y eso es normal. Lo que importa es hacia dónde se mueve con el tiempo.' },
        { t: 'example', title: 'Ejemplo', amounts: [['Lo que tienes', '$3,500'], ['Lo que debes', '$2,000'], ['Patrimonio neto', '$1,500']] },
        { t: 'card', k: 'mistake', x: 'Juzgarte por el patrimonio neto de un solo mes. Revísalo cada pocos meses y mira la tendencia.' },
        { t: 'card', k: 'try', x: 'Haz una lista de lo que tienes y lo que debes hoy, y resta. Anota el número con la fecha de hoy para poder compararlo dentro de tres meses.' }
      ],
      glossary: [
        ['Patrimonio neto', 'Todo lo que tienes menos todo lo que debes.'],
        ['Gasto fijo', 'Un costo que se mantiene más o menos igual cada mes, como el alquiler.'],
        ['Gasto variable', 'Un costo que cambia de un mes a otro, como el supermercado.']
      ],
      faq: [
        ['¿Es malo tener un patrimonio neto negativo?', 'No necesariamente. Mucha gente empieza en negativo por los préstamos estudiantiles. Lo que quieres ver es que el número suba con el tiempo.'],
        ['¿Cuento mi carro como algo que tengo?', 'Sí, por lo que podrías venderlo, no por lo que pagaste. Si todavía debes un préstamo del carro, réstalo también.']
      ],
      quiz: [
        { p: 'Tienes $4,000 en ahorros y debes $1,500 en una tarjeta de crédito. ¿Cuál es tu patrimonio neto?', o: ['$1,500', '$2,500', '$4,000', '$5,500'], a: 1, why: '$4,000 menos $1,500 son $2,500.' },
        { p: '¿Cuál de estos es un gasto variable?', o: ['El alquiler', 'El plan del teléfono', 'El supermercado', 'El pago fijo de un préstamo'], a: 2, why: 'El supermercado cambia de un mes a otro. Los demás se mantienen más o menos iguales.' },
        { p: 'Si tu ingreso es menor que tus gastos, ¿qué suele pasar?', o: ['La diferencia se cubre con deudas o ahorros', 'Nada, todo se equilibra solo', 'Tus gastos bajan solos', 'Tu patrimonio neto sube'], a: 0, why: 'La diferencia hay que cubrirla de alguna forma, y normalmente es pidiendo prestado o gastando ahorros.' },
        { p: '¿Cuál de estos cuenta como ingreso?', o: ['Un cheque de pago', 'El pago de un préstamo', 'Una factura de servicios', 'Un recibo del supermercado'], a: 0, why: 'El ingreso es todo lo que entra, como cheques de pago, trabajos extra y regalos con los que puedes contar.' },
        { p: '¿Cuál es un gasto fijo?', o: ['Los víveres', 'Un boleto de concierto', 'El plan mensual del teléfono', 'Comer fuera'], a: 2, why: 'Los gastos fijos se mantienen casi iguales cada mes, como el alquiler o el plan del teléfono.' },
        { p: '¿Qué tipo de gasto sueles poder cambiar más rápido?', o: ['Los pagos mínimos de deudas', 'Los impuestos ya retenidos', 'Los gastos fijos', 'Los gastos variables'], a: 3, why: 'Los gastos variables, como los víveres y comer fuera, cambian de un mes a otro, por eso es donde puedes cambiar las cosas más rápido.' },
        { p: '¿Qué es el patrimonio neto?', o: ['Lo que tienes menos lo que debes', 'Lo que ganas en un año', 'Solo el saldo de tus ahorros', 'Lo que gastas en un mes'], a: 0, why: 'El patrimonio neto es tus activos menos tus deudas.' },
        { p: 'Tienes $6,000 y debes $8,000. ¿Cuál es tu patrimonio neto?', o: ['-$2,000', '$8,000', '$2,000', '$14,000'], a: 0, why: '$6,000 menos $8,000 da menos $2,000. Un patrimonio neto negativo al principio es normal, sobre todo con préstamos estudiantiles.' },
        { p: '¿Por qué es normal que el patrimonio neto sea negativo al principio?', o: ['Los préstamos estudiantiles y otras deudas pueden pesar más que lo que tienes', 'Los bancos esconden tus activos', 'Nunca es normal', 'Significa que hiciste algo mal'], a: 0, why: 'Al principio, deudas como los préstamos estudiantiles pueden ser mayores que los activos. Lo que importa es hacia dónde se mueve con el tiempo.' },
        { p: '¿Cada cuánto conviene revisar tu patrimonio neto?', o: ['Cada pocos meses, mirando la tendencia', 'Solo cuando estás en apuros', 'Una vez en la vida', 'Todos los días'], a: 0, why: 'Un mes dice poco. Revisarlo cada pocos meses y mirar la tendencia es más útil.' }
      ]
    },
    'foundations-3': {
      title: 'Necesidades, deseos y concesiones',
      blocks: [
        { t: 'p', x: 'Todo presupuesto, por simple que sea, se apoya en una pregunta: ¿este gasto es algo que necesito o algo que quiero? Aprender a responderla es casi toda la habilidad.' },
        { t: 'h2', x: 'Necesidades: costos con consecuencias reales' },
        { t: 'p', x: 'Una <strong>necesidad</strong> es algo que no puedes dejar de pagar sin consecuencias reales: un lugar donde vivir, comida, transporte al trabajo o a la escuela, atención médica básica y los pagos mínimos de tus deudas.' },
        { t: 'h2', x: 'Deseos: lo que mejora la vida' },
        { t: 'p', x: 'Un <strong>deseo</strong> mejora tu vida pero podría pausarse: comer fuera, plataformas de video, ropa nueva, viajes. Los deseos no son malos. Son la parte de tus gastos que tú eliges.' },
        { t: 'card', k: 'insight', x: 'Muchas cosas están en el medio. Necesitas comida, pero no el cargo de entrega. Necesitas un teléfono, pero no el modelo más nuevo.' },
        { t: 'h2', x: 'Concesiones' },
        { t: 'p', x: 'Cada dólar que gastas en una cosa es un dólar que no gastas en otra. Una <strong>concesión</strong> no es una pérdida cuando la eliges a propósito. Saltarte dos cenas fuera puede pagar el concierto que de verdad te importa.' },
        { t: 'card', k: 'mistake', x: 'Llamar necesidad a un deseo cuando el dinero aprieta. Pregúntate qué pasaría de verdad si lo dejaras un mes.' },
        { t: 'card', k: 'try', x: 'Mira los gastos del mes pasado y marca cada uno con N de necesidad o D de deseo. Elige un deseo para recortar y uno para proteger.' }
      ],
      glossary: [
        ['Necesidad', 'Un gasto que no puedes dejar de pagar sin consecuencias reales.'],
        ['Deseo', 'Un gasto que mejora tu vida pero podría pausarse.'],
        ['Concesión', 'Elegir un uso del dinero significa renunciar a otro.']
      ],
      faq: [
        ['¿Las suscripciones son una necesidad o un deseo?', 'Casi siempre un deseo, a menos que necesites una para el trabajo o la escuela.'],
        ['¿Y las cosas que son un poco de las dos?', 'Divídelas. La versión básica puede ser una necesidad y la mejora, un deseo.']
      ],
      quiz: [
        { p: '¿Cuál de estos es el mejor ejemplo de una necesidad?', o: ['Una suscripción de video', 'El supermercado', 'Zapatillas nuevas', 'Boletos para un concierto'], a: 1, why: 'La comida no la puedes dejar de pagar. Lo demás podría pausarse sin consecuencias reales.' },
        { p: 'El teléfono de un amigo funciona bien, pero quiere el modelo más nuevo. Eso se describe mejor como:', o: ['Una necesidad', 'Un deseo', 'Una deuda', 'Una emergencia'], a: 1, why: 'Un teléfono que funciona cubre la necesidad. Mejorarlo es un deseo.' },
        { p: '¿Qué es una concesión?', o: ['Elegir un uso del dinero significa renunciar a otro', 'Un cargo que cobra un banco', 'Vender algo que tienes', 'Un tipo de impuesto'], a: 0, why: 'Como el dinero es limitado, gastar en una cosa significa no gastar en otra.' },
        { p: '¿Cuál de estas es claramente una necesidad?', o: ['Unas vacaciones', 'Una suscripción de streaming', 'Un par de zapatillas nuevas', 'El alquiler'], a: 3, why: 'Un lugar donde vivir es algo que no puedes omitir sin consecuencias reales.' },
        { p: '¿Cuál de estas es claramente un deseo?', o: ['Un boleto de concierto', 'Los pagos mínimos de deudas', 'Los víveres', 'El transporte al trabajo'], a: 0, why: 'Un deseo mejora tu vida pero puede pausarse, como los conciertos, comer fuera y los viajes.' },
        { p: '"Necesitas un teléfono, pero no el modelo más nuevo" muestra que:', o: ['Las necesidades nunca incluyen tecnología', 'Los teléfonos siempre son deseos', 'Muchas cosas están entre necesidad y deseo', 'Los deseos son malos'], a: 2, why: 'Muchas cosas tienen una parte de necesidad y otra de deseo, como la comida frente al costo de envío.' },
        { p: '¿Los deseos son malos?', o: ['No, son la parte del gasto que tú eliges', 'Solo si cuestan más de $20', 'Sí, deberías eliminarlos todos', 'Sí, causan deudas'], a: 0, why: 'Los deseos no son malos. Son la parte de tus gastos que tú puedes elegir.' },
        { p: 'Saltarte dos cenas fuera para poder pagar un concierto que te importa es un ejemplo de:', o: ['Un gasto fijo', 'Patrimonio neto', 'Un intercambio', 'Un fondo de emergencia'], a: 2, why: 'Un intercambio no es una pérdida cuando lo eliges a propósito.' },
        { p: 'Cuando el dinero se pone justo, ¿qué es un error?', o: ['Llamar necesidad a un deseo', 'Preguntarte qué pasaría si lo omites', 'Anotar tus gastos', 'Revisar tu saldo'], a: 0, why: 'Llamar necesidad a un deseo hace más difícil recortar algo. Pregúntate qué pasaría realmente si lo omitieras un mes.' },
        { p: '¿Para qué te sirve marcar con N y D los gastos del mes pasado?', o: ['Para evitar todo gasto', 'Para subir tus ingresos', 'Para elegir un deseo que recortar y uno que proteger', 'Para bajar tus impuestos'], a: 2, why: 'Clasificar entre necesidad y deseo te muestra dónde puedes recortar y qué deseos te importan más.' }
      ]
    },
    'foundations-4': {
      title: 'Cómo fijar una meta financiera',
      blocks: [
        { t: 'p', x: 'Las metas convierten una preocupación vaga en un plan. Una buena toma cinco minutos escribirla y hace más fáciles todas tus decisiones de dinero después.' },
        { t: 'h2', x: 'Hazla específica' },
        { t: 'p', x: '“Ahorrar más” es un deseo. “Ahorrar $600 para una computadora antes de agosto” es una meta. Una buena meta tiene una cantidad, una fecha límite y una razón que te importa.' },
        { t: 'h2', x: 'Haz la cuenta al revés' },
        { t: 'p', x: 'Divide la cantidad entre los meses que tienes. Si el resultado te parece demasiado grande, mueve la fecha o baja la cantidad antes de rendirte.' },
        { t: 'example', title: 'Ejemplo: una computadora de $600', amounts: [['Meta', '$600'], ['Meses', '6'], ['Por mes', '$100']] },
        { t: 'card', k: 'insight', x: 'Una meta que puedes terminar en pocos meses crea el hábito más rápido que una meta enorme que se siente lejana.' },
        { t: 'h2', x: 'Hazlo automático' },
        { t: 'p', x: 'Mueve el dinero el día de pago, antes de poder gastarlo. Muchos bancos te permiten programar una transferencia a una cuenta de ahorros aparte.' },
        { t: 'card', k: 'mistake', x: 'Fijar una meta sin fecha límite. Sin una, no hay forma de saber si vas por buen camino.' },
        { t: 'card', k: 'try', x: 'Elige una meta. Escribe la cantidad, la fecha límite y el monto mensual, y programa una transferencia para tu próximo día de pago.' }
      ],
      glossary: [
        ['Meta', 'Una cantidad específica de dinero que quieres tener para una fecha específica.'],
        ['Transferencia automática', 'Un pago que tu banco mueve por ti según un calendario.'],
        ['Cuenta de ahorros', 'Una cuenta bancaria pensada para dinero que no vas a gastar de inmediato.']
      ],
      faq: [
        ['¿Cuántas metas debo tener a la vez?', 'De una a tres. Con más, cada una recibe muy poco.'],
        ['¿Y si me salto un mes?', 'Reparte lo que faltó entre los meses restantes, o mueve un poco la fecha. No abandones la meta.']
      ],
      quiz: [
        { p: '¿Cuál de estas es una meta bien formulada?', o: ['Ahorrar más', 'Ahorrar $600 para una computadora antes de agosto', 'Ser rico algún día', 'Gastar menos'], a: 1, why: 'Tiene una cantidad, una fecha límite y un propósito.' },
        { p: 'Quieres ahorrar $900 en 9 meses. ¿Cuánto es por mes?', o: ['$50', '$100', '$150', '$900'], a: 1, why: '$900 divididos entre 9 meses son $100 al mes.' },
        { p: '¿Qué hace que ahorrar sea automático?', o: ['Revisar tu saldo todos los días', 'Programar una transferencia el día de pago', 'Ahorrar lo que sobre a fin de mes', 'Guardar efectivo en casa'], a: 1, why: 'Una transferencia programada mueve el dinero antes de que tengas oportunidad de gastarlo.' },
        { p: '¿Qué parte NO necesita una buena meta?', o: ['Una cantidad', 'Una promesa de nunca gastar', 'Una razón que te importe', 'Una fecha límite'], a: 1, why: 'Una buena meta tiene una cantidad, una fecha límite y una razón que te importa.' },
        { p: '"Ahorrar más" se describe mejor como:', o: ['Un deseo', 'Un préstamo', 'Una meta bien formulada', 'Un presupuesto'], a: 0, why: '"Ahorrar más" es un deseo. "Ahorrar $600 para una laptop antes de agosto" es una meta.' },
        { p: 'Quieres $1,200 en 12 meses. ¿Cuánto debes ahorrar cada mes?', o: ['$50', '$100', '$120', '$1,200'], a: 1, why: '$1,200 dividido entre 12 meses son $100 por mes.' },
        { p: 'Si la cifra mensual de una meta parece demasiado grande, ¿qué conviene hacer?', o: ['Renunciar a la meta', 'Mover la fecha límite o bajar la cantidad', 'Pedir prestado el dinero', 'Esconder la meta'], a: 1, why: 'Ajusta la fecha límite o la cantidad antes de rendirte.' },
        { p: '¿Por qué puede ayudar una meta que puedes terminar en pocos meses?', o: ['No necesita planificación', 'Baja tus impuestos', 'Construye el hábito más rápido', 'Cuesta menos interés'], a: 2, why: 'Una meta corta construye el hábito más rápido que una meta enorme que se siente lejana.' },
        { p: '¿Cuál es el mejor momento para mover dinero hacia tu meta?', o: ['Solo en días festivos', 'Cuando tengas ganas', 'A fin de mes, si sobra algo', 'El día de pago, antes de poder gastarlo'], a: 3, why: 'Mover el dinero el día de pago hace que ahorrar sea automático.' },
        { p: '¿Cuál es el error de fijar una meta sin fecha límite?', o: ['No puedes saber si vas por buen camino', 'Cuesta demasiado', 'Es ilegal', 'Baja tu puntaje de crédito'], a: 0, why: 'Sin una fecha límite no hay forma de saber si vas por buen camino.' }
      ]
    },
    'foundations-5': {
      title: 'El orden de las prioridades financieras',
      blocks: [
        { t: 'p', x: 'Cuando el dinero es limitado, el orden en que lo usas importa. Este es un orden común que funciona para mucha gente, y la razón detrás de cada paso.' },
        { t: 'h2', x: 'Un orden sensato' },
        { t: 'p', x: 'Cubre primero tus necesidades. Luego arma un pequeño fondo de emergencia inicial. Después paga las deudas con intereses altos. Luego haz crecer el fondo de emergencia hasta cubrir unos meses de gastos básicos. Por último, invierte a largo plazo.' },
        { t: 'h2', x: 'Por qué el fondo inicial va primero' },
        { t: 'p', x: 'Los imprevistos son seguros; solo se desconoce cuándo llegan. Un colchón pequeño, incluso de $500 a $1,000, evita que una llanta ponchada se convierta en un saldo en la tarjeta de crédito.' },
        { t: 'card', k: 'mistake', x: 'Saltarte el fondo inicial para atacar la deuda. Sin colchón, el próximo imprevisto vuelve a caer en la tarjeta.' },
        { t: 'h2', x: 'La deuda y luego el panorama completo' },
        { t: 'p', x: 'La <strong>deuda con intereses altos</strong>, como la mayoría de los saldos de tarjetas de crédito, suele costar cada año más de lo que ganan los ahorros o las inversiones. Por eso pagarla va antes que invertir. Cuando desaparezca, arma el fondo de emergencia completo y empieza a invertir para metas a largo plazo, como la jubilación.' },
        { t: 'card', k: 'insight', x: 'Si tu empleador iguala tus aportes a una cuenta de jubilación, mucha gente aprovecha al menos esa igualación, porque es pago extra.' },
        { t: 'card', k: 'try', x: 'Escribe los cinco pasos en orden en una nota adhesiva. Encierra en un círculo el paso en el que estás ahora.' }
      ],
      glossary: [
        ['Fondo de emergencia', 'Dinero apartado para imprevistos, para que no se conviertan en deuda.'],
        ['Interés', 'El costo de pedir dinero prestado, o el dinero que ganas con tus ahorros.'],
        ['Igualación del empleador', 'Dinero extra que tu empleador agrega cuando aportas a una cuenta de jubilación.']
      ],
      faq: [
        ['¿Tengo que seguir este orden al pie de la letra?', 'No. Es una guía. Tu situación puede pedir cambios, como un colchón de otro tamaño.'],
        ['¿De qué tamaño debe ser un fondo de emergencia completo?', 'Una meta común es de tres a seis meses de gastos básicos. Un fondo inicial es mucho más pequeño.']
      ],
      quiz: [
        { p: '¿Qué suele ir primero?', o: ['Invertir para la jubilación', 'Un pequeño fondo de emergencia inicial', 'Un fondo para vacaciones', 'Pagar antes de tiempo un préstamo con interés bajo'], a: 1, why: 'Un colchón pequeño evita que los imprevistos chicos se vuelvan deuda.' },
        { p: '¿Por qué la deuda con intereses altos tiene prioridad sobre invertir?', o: ['Siempre es el saldo más pequeño', 'Suele costar más de lo que ganan los ahorros o las inversiones', 'Lo exige la ley', 'Es lo que más sube tu patrimonio neto en papel'], a: 1, why: 'Una tarjeta que cobra 25% al año es muy difícil de superar con cualquier inversión.' },
        { p: '¿Qué es la igualación del empleador?', o: ['Dinero extra que tu empleador agrega cuando aportas a una cuenta de jubilación', 'Un préstamo de tu empleador', 'Un impuesto sobre tu pago', 'Un bono anual'], a: 0, why: 'Es pago extra por aportar, y por eso mucha gente aprovecha al menos la igualación completa.' },
        { p: '¿Qué viene justo después de cubrir tus necesidades en el orden común de prioridades?', o: ['Invertir a largo plazo', 'Un pequeño fondo de emergencia inicial', 'Pagar toda la deuda', 'Comprar deseos'], a: 1, why: 'El orden es necesidades, un fondo de emergencia inicial, deuda de alto interés, un fondo de emergencia más completo y luego invertir.' },
        { p: '¿De qué tamaño es más o menos un fondo de emergencia inicial en esta lección?', o: ['$10', 'Un año de ingresos', '$500 a $1,000', '$50,000'], a: 2, why: 'Un colchón pequeño, aunque sean $500 a $1,000, evita que un imprevisto se convierta en deuda de tarjeta.' },
        { p: '¿Por qué formar un fondo inicial antes de atacar la deuda?', o: ['Las cuentas de ahorro pagan más de lo que cobran las tarjetas', 'Los imprevistos son seguros, y sin colchón vuelven a caer en la tarjeta', 'Los bancos lo exigen', 'La deuda no es un problema'], a: 1, why: 'Sin un colchón, el siguiente imprevisto vuelve directo a la tarjeta de crédito.' },
        { p: '¿Qué tipo de deuda se paga antes de invertir a largo plazo?', o: ['Los víveres', 'Deuda de alto interés, como la mayoría de los saldos de tarjeta', 'El alquiler', 'Un saldo al 0% sin fecha límite'], a: 1, why: 'La deuda de alto interés suele costar más cada año de lo que ganan los ahorros o las inversiones.' },
        { p: 'Una vez pagada la deuda, ¿qué sigue?', o: ['Cerrar tus cuentas bancarias', 'Dejar de ahorrar', 'Gastar el dinero extra', 'Formar el fondo de emergencia más completo y empezar a invertir'], a: 3, why: 'Cuando la deuda desaparece, forma el fondo de emergencia más completo e invierte para metas a largo plazo como el retiro.' },
        { p: 'Si tu empleador iguala tus aportes, ¿qué hacen muchas personas?', o: ['Esperan diez años', 'Lo ignoran', 'Aportan al menos lo que iguala, porque es pago extra', 'Pagan primero el alquiler'], a: 2, why: 'La contribución del empleador es pago extra, por eso muchas personas aportan al menos lo necesario para recibirla.' },
        { p: 'Los cinco pasos ayudan porque:', o: ['Solo los bancos los usan', 'Son reglas legales', 'El orden importa cuando el dinero es limitado', 'Garantizan ganancias'], a: 2, why: 'Cuando el dinero es limitado, el orden en que lo usas importa.' }
      ]
    },
    'budgeting-1': {
      title: 'Por qué fallan los presupuestos',
      blocks: [
        { t: 'p', x: 'Casi todo el mundo ha empezado un presupuesto y lo ha dejado. Eso suele decir más del presupuesto que de ti. Estas son las tres razones más comunes por las que los presupuestos se vienen abajo, y cómo evitar cada una.' },
        { t: 'h2', x: 'Razón 1: Demasiadas categorías' },
        { t: 'p', x: 'Un presupuesto con treinta categorías exige treinta decisiones cada vez que gastas. Para la segunda semana se siente como un segundo trabajo. Unos pocos grupos amplios son más fáciles de mantener y casi igual de útiles.' },
        { t: 'card', k: 'insight', x: 'Un presupuesto simple que sigues vale más que uno perfecto que abandonas.' },
        { t: 'h2', x: 'Razón 2: Está hecho para un mes perfecto' },
        { t: 'p', x: 'Los meses reales traen un cumpleaños, una reparación, una semana tan ocupada que no hay tiempo de cocinar. Un presupuesto sin espacio para nada de eso se rompe la primera vez que la vida pasa. Deja un poco de margen y planea los costos irregulares que ya conoces.' },
        { t: 'card', k: 'mistake', x: 'Rendirte después de una mala semana. Una semana de gasto de más no rompe un presupuesto. Ajusta y sigue.' },
        { t: 'h2', x: 'Razón 3: Se siente como un castigo' },
        { t: 'p', x: 'Si un presupuesto no deja espacio para nada que disfrutes, tarde o temprano te rebelarás contra él. Un buen plan incluye dinero para divertirte a propósito, para que lo gastes sin culpa.' },
        { t: 'card', k: 'try', x: 'Piensa en el último presupuesto que intentaste. Anota cuál de las tres razones lo terminó y tenlo presente para la próxima lección.' }
      ],
      glossary: [
        ['Presupuesto', 'Un plan de cómo vas a usar tu dinero antes de gastarlo.'],
        ['Categoría', 'Un grupo de gastos parecidos, como el supermercado o el transporte.'],
        ['Margen', 'Espacio en un presupuesto para cosas que no salen como se planeó.']
      ],
      faq: [
        ['¿Cuántas categorías debo usar?', 'Empieza con tres a cinco amplias. Siempre puedes dividirlas después si necesitas más detalle.'],
        ['¿Y si gasto de más una semana?', 'Mira qué pasó, ajusta la semana siguiente y sigue. Una semana no decide el mes.']
      ],
      quiz: [
        { p: '¿Cuál es una razón común por la que fallan los presupuestos?', o: ['Tienen muy pocas categorías', 'Tienen tantas categorías que cansa mantenerlos', 'Incluyen dinero para diversión', 'Están escritos'], a: 1, why: 'Demasiado detalle hace que el presupuesto sea difícil de mantener.' },
        { p: '¿Por qué un presupuesto debe dejar algo de margen?', o: ['Los meses reales traen imprevistos', 'Hace las cuentas más fáciles', 'Los bancos lo exigen', 'Baja tu ingreso'], a: 0, why: 'Un presupuesto sin espacio para imprevistos se rompe la primera vez que pasa algo no planeado.' },
        { p: 'Gastas de más una semana. ¿Cuál es la mejor respuesta?', o: ['Dejar de hacer presupuestos', 'Ajustar y seguir', 'Saltarte el mes siguiente', 'Esconder los números'], a: 1, why: 'Una semana no decide el mes. Ajusta y continúa.' },
        { p: 'Un presupuesto con treinta categorías falla principalmente porque:', o: ['Es demasiado exacto', 'Exige treinta decisiones cada vez que gastas', 'Los bancos no lo permiten', 'Cuesta dinero mantenerlo'], a: 1, why: 'Demasiadas categorías se sienten como un segundo trabajo en la segunda semana. Pocos grupos amplios son más fáciles de mantener.' },
        { p: '"Un presupuesto simple que sigues vale más que uno perfecto que abandonas." ¿Cuál es la lección?', o: ['Seguir un plan importa más que la perfección', 'Los presupuestos deben tener muchas categorías', 'Los planes simples no sirven', 'Nunca debes cambiar un presupuesto'], a: 0, why: 'Un plan que de verdad cumples vale más que uno perfecto que abandonas.' },
        { p: 'Un presupuesto que supone que no habrá cumpleaños, reparaciones ni semanas ocupadas está hecho para:', o: ['Una meta de ahorro', 'Un mes real', 'Un mes perfecto', 'Un año fiscal'], a: 2, why: 'Los meses reales traen imprevistos. Un presupuesto sin espacio para ellos se rompe la primera vez que pasa algo.' },
        { p: '¿Qué debes hacer con los gastos irregulares que ya conoces?', o: ['Planificarlos con tiempo', 'Cancelarlos', 'Ponerlos en una tarjeta de crédito', 'Ignorarlos hasta que lleguen'], a: 0, why: 'Planifica los gastos irregulares que ya conoces para que no te arruinen el mes.' },
        { p: '¿Por qué un buen presupuesto debe incluir dinero para diversión a propósito?', o: ['La diversión es obligatoria por ley', 'La diversión baja tus impuestos', 'El gasto en diversión gana intereses', 'Un plan que se siente como castigo se abandona'], a: 3, why: 'Si un presupuesto no deja espacio para nada que disfrutes, tarde o temprano te rebelarás contra él.' },
        { p: 'Gastar en diversión dentro de un plan es más fácil de disfrutar porque:', o: ['Es gratis', 'Puedes gastarlo sin culpa', 'No cuenta', 'Es una necesidad'], a: 1, why: 'El dinero reservado para diversión a propósito se puede gastar sin culpa.' },
        { p: 'Cuando un presupuesto falla, ¿qué es lo útil?', o: ['Encontrar cuál de las tres razones lo terminó y corregirla', 'Agregar más categorías', 'Decidir que eres malo con el dinero', 'No volver a hacer un presupuesto'], a: 0, why: 'Fallar suele decir más sobre el presupuesto que sobre ti. Identifica la razón y corrígela para el próximo intento.' }
      ]
    },
    'budgeting-2': {
      title: 'El punto de partida 50/30/20',
      blocks: [
        { t: 'p', x: 'La mayoría de los presupuestos fallan por la misma razón: te piden llevar treinta categorías y lo dejas en la segunda semana. La regla 50/30/20 te da <strong>tres grupos</strong> en su lugar, así que puedes armar un presupuesto que funcione en unos diez minutos.' },
        { t: 'p', x: 'Esta es toda la idea. Toma tu <strong>pago neto</strong>, manda la mitad a <strong>necesidades</strong>, el treinta por ciento a <strong>deseos</strong> y el último veinte por ciento a <strong>ahorros y deudas</strong>. Tres pasos. Aprende en orden.' },
        { t: 'h2', x: 'Paso 1: Empieza con tu pago neto' },
        { t: 'p', x: 'Usa el dinero que de verdad llega a tu cuenta después de impuestos y deducciones de nómina, no el salario que aparece en papel. Si recibes $2,400 al mes, ese es el número que divides. Si tus ingresos cambian de un mes a otro, planea con tu mes más bajo reciente para que el presupuesto nunca dependa de uno bueno.' },
        { t: 'card', k: 'insight', x: 'Decide la división <strong>antes</strong> de que llegue el dinero. Cuando los ahorros salen primero de tu cuenta, lo que queda en el grupo de deseos es tuyo para gastarlo sin culpa.' },
        { t: 'h2', x: 'Paso 2: Llena los tres grupos' },
        { t: 'p', x: 'Las <strong>necesidades</strong> son costos que no puedes dejar de pagar sin consecuencias reales: alquiler, supermercado, transporte al trabajo o a la escuela, seguros y pagos mínimos de deudas. Los <strong>deseos</strong> mejoran la vida pero podrían pausarse: comer fuera, plataformas de video, pasatiempos, ropa nueva. El último 20% es para tu futuro: primero un fondo de emergencia, luego pagos extra de deudas e inversiones.' },
        { t: 'example', title: 'Ejemplo: $2,400 de pago neto', bar: [[50, 'navy'], [30, 'sky'], [20, 'azure']], amounts: [['Necesidades', '$1,200'], ['Deseos', '$720'], ['Ahorros y deudas', '$480']] },
        { t: 'card', k: 'mistake', x: 'Poner en necesidades una suscripción que casi no usas. Si pudieras cancelarla este mes sin consecuencias reales, es un deseo y pertenece al 30%.' },
        { t: 'h2', x: 'Paso 3: Ajústalo a tu vida' },
        { t: 'p', x: 'La regla es un punto de partida, no una ley. Si el alquiler lleva tus necesidades al 60%, recorta deseos antes de tocar los ahorros. Si estás pagando una deuda con intereses altos, quizá reduzcas los deseos por un tiempo. Lo importante es que existan los tres grupos y que el de ahorros nunca baje a cero.' },
        { t: 'card', k: 'try', x: 'Toma tu pago neto del mes pasado y multiplícalo por 0.5, 0.3 y 0.2. Luego compara cada resultado con lo que de verdad gastaste en ese grupo. La diferencia es tu primer ajuste.' }
      ],
      glossary: [
        ['Pago neto', 'Lo que realmente recibes después de que se descuentan impuestos y deducciones de tu cheque. También se le llama sueldo neto.'],
        ['Necesidades', 'Gastos que no puedes dejar de pagar sin consecuencias reales, como alquiler, supermercado y seguros.'],
        ['Deseos', 'Gastos que mejoran tu vida pero podrían pausarse si el dinero aprieta.'],
        ['Pago mínimo', 'La cantidad más pequeña que un prestamista exige cada mes para mantener un préstamo o tarjeta al día.']
      ],
      faq: [
        ['¿Funciona el 50/30/20 con ingresos bajos?', 'Puede funcionar, pero las necesidades suelen llevarse más de la mitad. Cuando pase, mantén el grupo de ahorros pequeño pero vivo, aunque sea 5%, y reduce primero los deseos. El hábito importa más que acertar los porcentajes exactos.'],
        ['¿Los pagos de préstamos cuentan como necesidades o ahorros?', 'El pago mínimo es una necesidad, porque tienes que hacerlo. Lo que pagues por encima del mínimo cuenta para el grupo del 20%.'],
        ['¿Se basa en el pago bruto o en el neto?', 'En el pago neto, lo que llega a tu cuenta después de impuestos. Ese es el dinero que realmente puedes repartir.']
      ],
      quiz: [
        { p: 'Según la regla 50/30/20, ¿dónde va tu alquiler mensual?', o: ['Necesidades (50%)', 'Deseos (30%)', 'Ahorros y deudas (20%)', 'Depende de qué tan bonito sea el apartamento'], a: 0, why: 'La vivienda es una necesidad. Si el alquiler es más de lo que permite tu parte de necesidades, recorta deseos antes de tocar los ahorros.' },
        { p: 'Recibes $3,000 al mes. ¿Cuánto va al grupo de ahorros y deudas?', o: ['$300', '$600', '$900', '$1,500'], a: 1, why: 'El 20% de $3,000 son $600. Las necesidades serían $1,500 y los deseos $900.' },
        { p: '¿Cuál de estos es el mejor ejemplo de un deseo?', o: ['El pago mínimo de tu préstamo estudiantil', 'El supermercado', 'Una suscripción de video que casi no ves', 'El seguro de inquilino'], a: 2, why: 'Podrías cancelar un servicio de video sin consecuencias reales, así que pertenece al 30%.' },
        { p: 'Según 50/30/20, ¿qué porcentaje va a los deseos?', o: ['50%', '30%', '10%', '20%'], a: 1, why: 'Las necesidades reciben 50%, los deseos 30% y los ahorros y la deuda 20%.' },
        { p: '¿Qué pago divides entre los tres grupos?', o: ['Tu patrimonio neto', 'Tu salario antes de impuestos', 'Solo tu bono', 'Tu pago neto'], a: 3, why: 'Usa el dinero que realmente llega a tu cuenta después de impuestos y deducciones de nómina.' },
        { p: 'Tus ingresos cambian de un mes a otro. ¿En qué mes debes basar el plan?', o: ['Tu mes más bajo reciente', 'Un promedio de todos los años', 'Una suposición del próximo año', 'Tu mejor mes reciente'], a: 0, why: 'Planifica con tu mes más bajo reciente para que el presupuesto nunca dependa de un buen mes.' },
        { p: 'Recibes $2,000 netos. ¿Cuánto va a necesidades?', o: ['$400', '$600', '$1,000', '$1,200'], a: 2, why: 'El 50% de $2,000 es $1,000.' },
        { p: 'Tu alquiler lleva las necesidades al 60%. ¿Qué sugiere la lección primero?', o: ['Mover los ahorros a deseos', 'Ignorar la regla', 'Recortar deseos antes de tocar los ahorros', 'Dejar de ahorrar'], a: 2, why: 'La regla es un punto de partida. Recorta deseos antes de tocar tus ahorros.' },
        { p: '¿Qué grupo nunca debe llegar a cero en tu presupuesto?', o: ['El de deseos', 'El de streaming', 'El de ahorros', 'El de comer fuera'], a: 2, why: 'Los tres grupos deben existir, y el de ahorros nunca debe llegar a cero.' },
        { p: '¿Por qué decidir la división antes de que llegue el dinero?', o: ['Baja las tasas de interés', 'Es un requisito legal', 'Lo que queda en deseos se puede gastar sin culpa', 'Sube tu sueldo'], a: 2, why: 'Cuando los ahorros salen primero de tu cuenta, lo que queda en deseos es tuyo para gastarlo sin culpa.' }
      ]
    },
    'budgeting-3': {
      title: 'Seguirle la pista a tu dinero',
      blocks: [
        { t: 'p', x: 'Un plan solo funciona si coincide con lo que de verdad gastas. Llevar el registro te da esa imagen. No tienes que hacerlo para siempre. Unas semanas bastan para aprender mucho.' },
        { t: 'h2', x: 'Empieza con 30 días de datos reales' },
        { t: 'p', x: 'Repasa el último mes de estados de cuenta del banco y de las tarjetas. La mayoría de los bancos te dejan descargarlos o verlos en la app. Pon cada compra en uno de pocos grupos amplios: necesidades, deseos y ahorros o deudas.' },
        { t: 'card', k: 'insight', x: 'No te estás juzgando. Estás reuniendo información, igual que mirarías un mapa antes de un viaje.' },
        { t: 'h2', x: 'Busca las sorpresas' },
        { t: 'p', x: 'La mayoría de la gente encuentra una o dos cosas que cuestan más de lo esperado: compras pequeñas que se acumulan o una suscripción que olvidó. Esos son los lugares más fáciles para hacer un cambio.' },
        { t: 'card', k: 'mistake', x: 'Saltarte el efectivo y las compras pequeñas. Cinco dólares parecen nada, pero veinte de ellos son cien.' },
        { t: 'h2', x: 'Conviértelo en un hábito semanal de diez minutos' },
        { t: 'p', x: 'Una vez por semana, abre tus cuentas, mira los últimos siete días y pregúntate si algo te sorprendió. Diez minutos bastan. La meta es darte cuenta temprano, no atrapar cada dólar.' },
        { t: 'card', k: 'try', x: 'Elige un día y una hora cada semana para una revisión de diez minutos y ponla en tu calendario con un recordatorio.' }
      ],
      glossary: [
        ['Estado de cuenta', 'Un resumen de todo lo que entró y salió de una cuenta durante un período.'],
        ['Registro de gastos', 'Anotar lo que gastas para ver adónde va tu dinero.'],
        ['Suscripción', 'Un servicio que pagas de forma regular hasta que lo cancelas.']
      ],
      faq: [
        ['¿Necesito una app?', 'No. Los estados de cuenta, una app de notas o una hoja de cálculo sirven. Usa lo que de verdad vayas a abrir.'],
        ['¿Cuánto tiempo debo llevar el registro?', 'Un mes te da una buena imagen. Después, una revisión semanal rápida basta para la mayoría.']
      ],
      quiz: [
        { p: '¿Cuál es el primer paso para registrar tus gastos?', o: ['Cancelar todo', 'Mirar el último mes de estados de cuenta y agrupar las compras', 'Abrir una cuenta bancaria nueva', 'Comprar una app de presupuesto'], a: 1, why: 'Los datos reales del mes pasado muestran adónde va realmente tu dinero.' },
        { p: '¿Por qué incluir las compras pequeñas al llevar el registro?', o: ['Nunca importan', 'Pueden sumar mucho', 'Los bancos lo exigen', 'Siempre son necesidades'], a: 1, why: 'Muchas compras pequeñas pueden sumar una cantidad importante en un mes.' },
        { p: '¿Con qué frecuencia es un buen hábito una revisión rápida del dinero?', o: ['Una vez al año', 'Una vez por semana', 'Solo cuando estás estresado', 'Nunca'], a: 1, why: 'Una revisión semanal corta te permite notar los problemas a tiempo.' },
        { p: '¿Dónde puedes encontrar los datos para empezar a registrar?', o: ['En tu declaración de impuestos de hace tres años', 'Solo en un cuaderno que llevas un año', 'En el presupuesto de un amigo', 'En los estados de cuenta del banco y de las tarjetas del último mes'], a: 3, why: 'La mayoría de los bancos permiten descargar los estados de cuenta o verlos en la app, así que puedes empezar con el último mes.' },
        { p: '¿Cuánto tiempo dice la lección que basta registrar para aprender mucho?', o: ['Unas pocas semanas', 'Una hora', 'Diez años', 'Para siempre, todos los días'], a: 0, why: 'No necesitas registrar para siempre. Unas pocas semanas bastan para aprender mucho.' },
        { p: 'Registrar tus gastos se describe mejor como:', o: ['Una declaración de impuestos', 'Un castigo', 'Juzgarte', 'Reunir información'], a: 3, why: 'No te estás juzgando. Estás reuniendo información, como mirar un mapa antes de un viaje.' },
        { p: '¿Qué suelen encontrar la mayoría de las personas al registrar sus gastos por primera vez?', o: ['Gastan exactamente lo que pensaban', 'Una o dos cosas que cuestan más de lo esperado', 'No tienen suscripciones', 'Nada cambia'], a: 1, why: 'Las compras pequeñas y las suscripciones olvidadas suelen costar más de lo esperado, y por eso son lugares fáciles para cambiar.' },
        { p: 'Veinte compras de $5 en un mes suman:', o: ['$25', '$50', '$100', '$500'], a: 2, why: 'Veinte veces $5 son $100. Las compras pequeñas son fáciles de omitir al registrar, y se acumulan.' },
        { p: '¿Cuál es el objetivo de la revisión semanal del dinero?', o: ['Demostrar que eres perfecto', 'Notar a tiempo, no atrapar cada dólar', 'Pagar tus facturas', 'Bajar tus impuestos'], a: 1, why: 'Diez minutos a la semana bastan. El objetivo es notar a tiempo.' },
        { p: '¿Cuánto debe durar la revisión semanal?', o: ['Dos horas', 'Unos diez minutos', 'Un minuto al año', 'Todo el domingo'], a: 1, why: 'Diez minutos bastan para echar un vistazo a los últimos siete días y preguntarte si algo te sorprendió.' }
      ]
    },
    'budgeting-4': {
      title: 'Fondos para gastos irregulares',
      blocks: [
        { t: 'p', x: 'Algunos costos no aparecen cada mes: una suscripción anual, el registro del carro, los regalos de las fiestas. Como son irregulares, se sienten como sorpresas, aunque sabes que vienen. Un fondo para gastos irregulares lo resuelve.' },
        { t: 'h2', x: 'Qué es un fondo para gastos irregulares' },
        { t: 'p', x: 'Un <strong>fondo para gastos irregulares</strong> es dinero que apartas poco a poco para un costo que sabes que viene. Cuando llega la cuenta, el dinero ya está ahí y no te arruina el mes.' },
        { t: 'h2', x: 'Cómo armarlo' },
        { t: 'p', x: 'Haz una lista de tus costos irregulares del año y suma cuánto será cada uno. Divide el total entre doce. Esa es la cantidad que apartas cada mes.' },
        { t: 'example', title: 'Ejemplo: un costo anual de $360', amounts: [['Costo anual', '$360'], ['Meses', '12'], ['Apartas por mes', '$30']] },
        { t: 'card', k: 'insight', x: 'Un fondo para gastos irregulares convierte una cuenta grande y aterradora en un hábito mensual pequeño y aburrido.' },
        { t: 'h2', x: 'Dónde guardarlo' },
        { t: 'p', x: 'Guarda este dinero aparte de tus gastos diarios, por ejemplo en una cuenta de ahorros separada o en una subcuenta con nombre, para que no se gaste por accidente.' },
        { t: 'card', k: 'mistake', x: 'Mezclar el dinero con tu cuenta de cheques. Si parece disponible, se gastará.' },
        { t: 'card', k: 'try', x: 'Haz una lista de tres costos irregulares que esperas el próximo año. Anota la cantidad y el mes de cada uno, y divide entre los meses que te quedan.' }
      ],
      glossary: [
        ['Fondo para gastos irregulares', 'Dinero que apartas poco a poco para un costo futuro que ya conoces (en inglés, sinking fund).'],
        ['Gasto irregular', 'Un costo que no ocurre todos los meses.'],
        ['Subcuenta', 'Una sección con nombre dentro de una cuenta bancaria, para un propósito específico.']
      ],
      faq: [
        ['¿Es lo mismo un fondo para gastos irregulares que un fondo de emergencia?', 'No. El primero es para costos que sabes que vienen. El de emergencia es para imprevistos.'],
        ['¿Y si no puedo ahorrar para todo?', 'Empieza con el costo más grande o el más cercano. Incluso un fondo parcial hace la cuenta más fácil de manejar.']
      ],
      quiz: [
        { p: '¿Qué es un fondo para gastos irregulares?', o: ['Dinero que apartas poco a poco para un costo futuro conocido', 'Un tipo de préstamo', 'Un cargo por sobregirar una cuenta', 'Una cuenta de jubilación'], a: 0, why: 'Ahorras un poco a la vez para que el dinero esté listo cuando llegue el costo.' },
        { p: 'Un costo de $480 vence en 12 meses. ¿Cuánto debes apartar cada mes?', o: ['$20', '$30', '$40', '$48'], a: 2, why: '$480 divididos entre 12 son $40 al mes.' },
        { p: '¿Por qué guardar este dinero aparte de tu cuenta diaria?', o: ['Gana más intereses', 'Para que no se gaste por accidente', 'Lo exige la ley', 'Baja tus impuestos'], a: 1, why: 'El dinero que parece disponible tiende a gastarse.' },
        { p: '¿Cuál de estos encaja bien en un fondo para gastos irregulares?', o: ['Tu café diario', 'Un cheque de pago', 'Los víveres semanales', 'El registro anual del carro'], a: 3, why: 'Los fondos de reserva cubren gastos irregulares pero conocidos, como suscripciones anuales y el registro del carro.' },
        { p: '¿Por qué los gastos irregulares se sienten como sorpresas?', o: ['Siempre son enormes', 'No son mensuales, aunque sabes que vienen', 'Nunca aparecen', 'Son aleatorios'], a: 1, why: 'Como no llegan cada mes, se sienten como sorpresas aunque sepas que vienen.' },
        { p: '¿Cómo encuentras la cantidad mensual de un fondo para gastos irregulares?', o: ['Usas todo tu cheque', 'Sumas los gastos anuales y divides entre doce', 'Adivinas', 'Multiplicas los gastos por doce'], a: 1, why: 'Enumera los gastos irregulares, súmalos y divide el total entre doce.' },
        { p: 'Un gasto anual de $600. ¿Cuánto por mes?', o: ['$25', '$50', '$60', '$100'], a: 1, why: '$600 entre 12 son $50 por mes.' },
        { p: 'Solo te quedan 6 meses antes de una factura de $300. ¿Cuánto por mes?', o: ['$25', '$50', '$75', '$100'], a: 1, why: 'Divide entre los meses que te quedan: $300 entre 6 son $50.' },
        { p: '¿En qué convierte un fondo para gastos irregulares una factura grande y aterradora?', o: ['En un impuesto', 'En un hábito mensual pequeño', 'En un préstamo', 'En una comisión de cuenta nueva'], a: 1, why: 'Convierte una factura grande en un hábito mensual pequeño y aburrido.' },
        { p: '¿Dónde debe guardarse el dinero de un fondo para gastos irregulares?', o: ['En efectivo en un cajón', 'Mezclado con la cuenta corriente', 'En una tarjeta de crédito', 'En una cuenta de ahorros aparte o una subcuenta con nombre'], a: 3, why: 'Mantenerlo aparte de los gastos diarios, para que no parezca disponible, ayuda a que dure hasta que llegue la factura.' }
      ]
    },
    'budgeting-5': {
      title: 'Presupuesto para tu primer lugar',
      blocks: [
        { t: 'p', x: 'El alquiler suele ser la línea más grande de un presupuesto, y tu primer contrato es un gran compromiso. Un poco de planificación antes de firmar puede ahorrarte un aprieto que dure todo el año.' },
        { t: 'h2', x: 'Cuánto alquiler es demasiado' },
        { t: 'p', x: 'Una pauta común es mantener el alquiler cerca del 30% de tus ingresos brutos, que es tu pago antes de impuestos. Muchas personas se sienten más cómodas por debajo de eso, sobre todo si además tienen préstamos estudiantiles o el pago de un carro. Recuerda sumar servicios, internet y seguro de inquilino cuando compares lugares.' },
        { t: 'example', title: 'Ejemplo: $3,600 de ingresos brutos al mes', amounts: [['Ingresos brutos', '$3,600'], ['Pauta del 30%', '$1,080'], ['Una meta cómoda', 'A menudo menor']] },
        { t: 'h2', x: 'Los costos antes de mudarte' },
        { t: 'p', x: 'Mudarte cuesta más que el primer mes de alquiler. La mayoría de los propietarios piden un <strong>depósito de garantía</strong>, a menudo igual a un mes de alquiler, además del primer mes y a veces una tarifa de solicitud. Suma los gastos de mudanza y los muebles básicos.' },
        { t: 'example', title: 'Ejemplo: costos iniciales de un apartamento de $1,200', amounts: [['Primer mes de alquiler', '$1,200'], ['Depósito de garantía', '$1,200'], ['Tarifa de solicitud', '$50'], ['Total antes de mudarte', '$2,450']] },
        { t: 'card', k: 'insight', x: 'Empieza a ahorrar para los costos de mudanza antes de visitar lugares. Un fondo para gastos irregulares encaja bien, porque sabes que la factura viene.' },
        { t: 'h2', x: 'Lee el contrato' },
        { t: 'p', x: 'Un <strong>contrato de alquiler</strong> es un contrato legal, normalmente por 12 meses. Revisa el alquiler mensual, la fecha de pago, los cargos por mora, qué pasa si te vas antes, quién paga cada servicio y las reglas sobre visitas, mascotas y subarriendo. Pregunta por todo lo que no entiendas antes de firmar.' },
        { t: 'card', k: 'mistake', x: 'Saltarte la inspección de entrada. Toma fotos con fecha de cada cuarto e informa por escrito los daños existentes, para proteger tu depósito de garantía cuando te vayas.' },
        { t: 'h2', x: 'Vivir con compañeros' },
        { t: 'p', x: 'Con compañeros de cuarto, pon la división del alquiler por escrito. Si todos firman el mismo contrato, cada persona puede ser responsable del alquiler completo si alguien deja de pagar, así que elige bien a tus compañeros y guarda los papeles.' },
        { t: 'card', k: 'try', x: 'Anota tus ingresos brutos mensuales y multiplícalos por 0.30. Usa ese número como el tope de tu búsqueda y suma los servicios para ver el costo mensual real.' }
      ],
      glossary: [
        ['Depósito de garantía', 'Dinero que pagas a un propietario antes de mudarte, que puede devolverse si dejas el lugar en buen estado.'],
        ['Contrato de alquiler', 'Un contrato legal para alquilar un lugar, normalmente por 12 meses.'],
        ['Ingresos brutos', 'Tu pago antes de que se descuenten impuestos y otras deducciones.'],
        ['Subarriendo', 'Alquilar tu lugar a otra persona durante parte de tu contrato.']
      ],
      faq: [
        ['¿Puede un propietario quedarse con todo mi depósito?', 'No por el desgaste normal. Las reglas varían según el estado, así que revisa las reglas de inquilinos de tu estado y guarda tus fotos de entrada.'],
        ['¿Y si necesito irme antes de que termine el contrato?', 'Quizás debas el alquiler de los meses restantes o un cargo. Revisa lo que dice el contrato sobre irse antes y pregunta si se permite el subarriendo.']
      ],
      quiz: [
        { p: '¿Cuál es una pauta común para el alquiler?', o: ['Cerca del 30% de los ingresos brutos', 'Cerca del 90% del pago neto', 'Cerca del 5% de los ingresos', 'El alquiler no tiene pauta'], a: 0, why: 'Una pauta común es mantener el alquiler cerca del 30% de tus ingresos brutos.' },
        { p: '¿Qué son los ingresos brutos?', o: ['Tu alquiler', 'Tu pago después de impuestos', 'Tu pago antes de impuestos', 'Tus ahorros'], a: 2, why: 'Los ingresos brutos son tu pago antes de impuestos y otras deducciones.' },
        { p: 'Con $3,600 de ingresos brutos al mes, ¿cuánto es el 30%?', o: ['$3,060', '$1,080', '$720', '$1,200'], a: 1, why: 'El 30% de $3,600 son $1,080.' },
        { p: '¿Qué más debes sumar al comparar lugares?', o: ['Tu puntaje de crédito', 'Servicios, internet y seguro de inquilino', 'Nada', 'Solo el alquiler'], a: 1, why: 'Esos costos se suman al costo mensual real de un lugar.' },
        { p: 'Un depósito de garantía suele ser igual a:', o: ['Un año de alquiler', 'Diez dólares', 'Nada', 'Un mes de alquiler'], a: 3, why: 'La mayoría de los propietarios piden un depósito de garantía, a menudo igual a un mes de alquiler.' },
        { p: 'En el ejemplo, ¿cuánto es el total antes de mudarte a un apartamento de $1,200?', o: ['$2,450', '$1,250', '$1,200', '$3,600'], a: 0, why: 'El primer mes de $1,200 más un depósito de $1,200 más una tarifa de solicitud de $50 son $2,450.' },
        { p: '¿Qué es un contrato de alquiler?', o: ['Un formulario de impuestos', 'Un contrato legal para alquilar un lugar, normalmente por 12 meses', 'Una cuenta bancaria', 'Un tipo de préstamo'], a: 1, why: 'Un contrato de alquiler es un contrato legal, normalmente por 12 meses.' },
        { p: '¿Qué vale la pena revisar en un contrato?', o: ['El color del edificio', 'Los cargos por mora y las reglas para irse antes', 'El nombre del vecindario', 'El equipo favorito del propietario'], a: 1, why: 'Revisa el alquiler, la fecha de pago, los cargos por mora, qué pasa si te vas antes, quién paga cada servicio y las reglas sobre visitas, mascotas y subarriendo.' },
        { p: '¿Por qué tomar fotos con fecha al mudarte?', o: ['Para pagar menos impuestos', 'Para cancelar el contrato', 'Para subir el alquiler', 'Para proteger tu depósito de garantía cuando te vayas'], a: 3, why: 'Las fotos con fecha y los informes escritos de los daños existentes ayudan a proteger tu depósito.' },
        { p: 'Si todos los compañeros firman el mismo contrato, ¿qué puede ser cierto?', o: ['Paga el propietario', 'Nadie es responsable', 'Solo paga el mayor', 'Cada persona puede ser responsable del alquiler completo'], a: 3, why: 'Si alguien deja de pagar, cada persona del contrato puede ser responsable del alquiler completo.' }
      ]
    },
    'banking-1': {
      title: 'Cuenta de cheques vs. cuenta de ahorros',
      blocks: [
        { t: 'p', x: 'La mayoría de la gente abre primero una cuenta de cheques y después una de ahorros, y muchos nunca aprenden por qué existen las dos. Hacen trabajos distintos. Cuando ves la diferencia, es mucho más fácil decidir dónde debe estar cada dólar.' },
        { t: 'h2', x: 'Cheques: dinero que estás a punto de usar' },
        { t: 'p', x: 'Una <strong>cuenta de cheques</strong> está hecha para gastar. Tu pago llega ahí, y de ella salen tu tarjeta de débito, los pagos de cuentas y las transferencias. Está diseñada para mover dinero con facilidad, por eso suele pagar poco o ningún interés.' },
        { t: 'h2', x: 'Ahorros: dinero que no vas a usar pronto' },
        { t: 'p', x: 'Una <strong>cuenta de ahorros</strong> está hecha para guardar dinero. Paga intereses y es un poco más difícil gastarlo por accidente, porque normalmente no tiene tarjeta de débito. Esa pequeña fricción es una ventaja.' },
        { t: 'example', title: 'Ejemplo: un pago, dos cuentas', amounts: [['Llega a cheques', '$1,800'], ['Cuentas y gastos del mes', '$1,300'], ['Se mueve a ahorros', '$500']] },
        { t: 'card', k: 'insight', x: 'Piensa en la cuenta de cheques como tu cartera y en la de ahorros como tu colchón. Mantén más o menos un mes de gastos en cheques y deja el resto de tu colchón en ahorros, donde puede ganar intereses.' },
        { t: 'h2', x: 'Cuánto pertenece a cada una' },
        { t: 'p', x: 'Mantén en cheques lo suficiente para cubrir tus cuentas y gastos normales hasta el próximo pago, más un pequeño margen para que nunca te sobregires. Todo lo que pase de eso es candidato para ahorros. No hay un número perfecto, solo un colchón que te deje de preocuparte por la próxima cuenta.' },
        { t: 'card', k: 'mistake', x: 'Dejar un saldo grande en cheques durante meses. Casi no gana nada y es fácil gastarlo sin darte cuenta.' },
        { t: 'card', k: 'try', x: 'Mira hoy el saldo de tu cuenta de cheques. Réstale lo que necesitas para el próximo mes. Lo que sobre podría estar en ahorros.' }
      ],
      glossary: [
        ['Cuenta de cheques', 'Una cuenta para gastos diarios, cuentas por pagar y recibir tu pago.'],
        ['Cuenta de ahorros', 'Una cuenta para guardar dinero que no necesitas de inmediato y que paga intereses.'],
        ['Interés', 'Dinero que un banco te paga por mantener tu dinero con ellos.'],
        ['Sobregiro', 'Gastar más de lo que tienes en tu cuenta, lo que suele causar un cargo.']
      ],
      faq: [
        ['¿Necesito las dos cuentas?', 'La mayoría de las personas se benefician de ambas. Cheques maneja la vida diaria, y ahorros mantiene tu colchón aparte para que no se gaste.'],
        ['¿Puedo usar mi cuenta de ahorros para pagar cuentas?', 'Puedes transferir dinero a cheques cuando lo necesites. Mantenerlas separadas solo hace más difícil gastar tu colchón por accidente.']
      ],
      quiz: [
        { p: '¿Para qué sirve principalmente una cuenta de cheques?', o: ['Gastos diarios y cuentas por pagar', 'Inversiones a largo plazo', 'Pedir dinero prestado', 'Construir un puntaje de crédito'], a: 0, why: 'Cheques está diseñada para mover dinero adentro y afuera con facilidad.' },
        { p: '¿Por qué mucha gente prefiere una cuenta de ahorros para su colchón?', o: ['No tiene ninguna regla', 'Paga intereses y es más difícil gastarlo por accidente', 'Reduce tus impuestos', 'Nunca necesita un banco'], a: 1, why: 'Los intereses ayudan a que tu dinero crezca, y la pequeña fricción lo protege de las compras impulsivas.' },
        { p: 'Un saldo grande lleva meses en la cuenta de cheques. ¿Qué es lo sensato?', o: ['Dejarlo, porque está seguro', 'Mover el exceso a ahorros, donde puede ganar intereses', 'Retirarlo todo en efectivo', 'Cerrar la cuenta'], a: 1, why: 'El dinero que no vas a usar pronto trabaja más en ahorros.' },
        { p: '¿Dónde suele llegar tu cheque de pago?', o: ['A una cuenta de corretaje', 'A la cuenta de cheques', 'A ahorros', 'A una tarjeta de crédito'], a: 1, why: 'Una cuenta de cheques está hecha para gastar, así que tu pago, tu tarjeta de débito y el pago de facturas suelen pasar por ella.' },
        { p: '¿Por qué una cuenta de cheques suele pagar poco o nada de interés?', o: ['Es ilegal pagar interés', 'No está asegurada', 'No tiene saldo', 'Está diseñada para mover dinero con facilidad'], a: 3, why: 'La cuenta de cheques está hecha para mover dinero con facilidad, por eso suele pagar poco o nada de interés.' },
        { p: '¿Por qué es más difícil gastar por accidente el dinero de ahorros?', o: ['Las cuentas de ahorro no tienen saldo', 'El banco lo bloquea un año', 'Normalmente no tiene tarjeta de débito', 'El ahorro no se puede usar'], a: 2, why: 'La pequeña fricción de no tener tarjeta de débito es una ventaja.' },
        { p: 'La lección compara la cuenta de cheques y la de ahorros con:', o: ['Una cartera y un colchón', 'Un libro y un lápiz', 'Un carro y una bicicleta', 'Un teléfono y un cargador'], a: 0, why: 'Piensa en la cuenta de cheques como tu cartera y en la de ahorros como tu colchón.' },
        { p: '¿Cuánto conviene mantener en la cuenta de cheques?', o: ['Todo lo que tienes', 'Más o menos un mes de gastos más un pequeño margen', 'Nada', 'Un año de ingresos'], a: 1, why: 'Mantén lo suficiente para facturas y gastos normales hasta el siguiente pago, más un pequeño margen para no sobregirarte.' },
        { p: 'Recibes un pago de $1,800, gastas $1,300 y mueves el resto a ahorros. ¿Cuánto mueves?', o: ['$300', '$400', '$500', '$1,300'], a: 2, why: '$1,800 menos $1,300 son $500, que pasan a ahorros en el ejemplo de la lección.' },
        { p: '¿Cuál es el problema de dejar un saldo grande en la cuenta de cheques durante meses?', o: ['Se grava dos veces', 'Casi no gana nada y es fácil gastarlo sin darte cuenta', 'Cierra la cuenta', 'No es seguro'], a: 1, why: 'Un saldo grande en la cuenta de cheques casi no gana nada y es fácil gastarlo por accidente.' }
      ]
    },
    'banking-2': {
      title: 'Cuentas de ahorros de alto rendimiento',
      blocks: [
        { t: 'p', x: 'No todas las cuentas de ahorros pagan lo mismo. Dos cuentas que se ven idénticas pueden pagar tasas de interés que difieren muchas veces. Una <strong>cuenta de ahorros de alto rendimiento</strong> es simplemente una cuenta de ahorros que paga una tasa mucho mejor, y abrir una toma unos quince minutos.' },
        { t: 'h2', x: 'Por qué las tasas son diferentes' },
        { t: 'p', x: 'Los bancos tradicionales con muchas sucursales tienen costos grandes, y a menudo pagan muy poco por los ahorros. Muchos bancos en línea no tienen sucursales, así que pueden trasladarte ese ahorro en una tasa más alta. Ambos tipos pueden estar asegurados y ser seguros. La diferencia es el interés que ganas.' },
        { t: 'h2', x: 'APY: el número para comparar' },
        { t: 'p', x: '<strong>APY</strong> significa rendimiento porcentual anual. Es lo que ganarías en un año, incluyendo los intereses que se ganan sobre tus intereses. Cuando compares cuentas, compara el APY, no el lenguaje de mercadeo que lo rodea.' },
        { t: 'example', title: 'Ejemplo: $2,000 durante un año con distintas tasas (ilustrativo)', amounts: [['Con 0.5% de APY', '$10'], ['Con 4% de APY', '$80'], ['Diferencia', '$70']] },
        { t: 'card', k: 'insight', x: 'Las tasas de alto rendimiento son variables, es decir, pueden subir y bajar con el tiempo. Compara las tasas actuales antes de abrir una y vuelve a revisar una o dos veces al año.' },
        { t: 'h2', x: 'Qué revisar antes de abrir una' },
        { t: 'p', x: 'Confirma que el banco esté asegurado por la FDIC, o que la cooperativa de crédito esté asegurada por la NCUA. Busca cargos mensuales y saldos mínimos. Asegúrate de poder vincularla fácilmente a tu cuenta de cheques para que las transferencias sean sencillas.' },
        { t: 'card', k: 'mistake', x: 'Perseguir una tasa que es solo una oferta de introducción. Lee si la tasa baja después de unos meses.' },
        { t: 'card', k: 'try', x: 'Busca el APY de tu cuenta de ahorros actual. Luego mira dos bancos en línea y compara. Si el tuyo es mucho más bajo, mover tu colchón vale quince minutos.' }
      ],
      glossary: [
        ['Cuenta de ahorros de alto rendimiento', 'Una cuenta de ahorros que paga una tasa de interés mucho más alta que una típica.'],
        ['APY', 'Rendimiento porcentual anual: lo que ganas en un año, incluyendo intereses sobre intereses.'],
        ['Tasa variable', 'Una tasa que puede cambiar con el tiempo.'],
        ['Banco en línea', 'Un banco que opera casi o totalmente en línea, con costos más bajos y a menudo tasas más altas.']
      ],
      faq: [
        ['¿Son seguros los bancos en línea?', 'Si el banco está asegurado por la FDIC, tus depósitos están protegidos hasta el límite, igual que en un banco con sucursales. Confirma siempre el seguro antes de depositar.'],
        ['¿Pago impuestos sobre mis intereses?', 'Sí. Los intereses que ganas generalmente son ingreso sujeto a impuestos, aunque para quienes empiezan las cantidades suelen ser pequeñas.']
      ],
      quiz: [
        { p: '¿Qué te dice el APY?', o: ['Cuánto cobra un banco en cargos', 'Lo que ganarías en un año, incluyendo intereses sobre intereses', 'Tu puntaje de crédito', 'Los depósitos totales del banco'], a: 1, why: 'El APY es el número estándar para comparar tasas de ahorro.' },
        { p: '¿Por qué los bancos en línea pueden pagar tasas más altas?', o: ['No tienen seguro', 'Suelen tener costos más bajos y los trasladan a los clientes', 'Solo prestan a los deudores más riesgosos', 'No están regulados'], a: 1, why: 'Menos sucursales significa costos más bajos, que pueden financiar mejores tasas.' },
        { p: '¿Qué debes confirmar antes de abrir una cuenta de alto rendimiento?', o: ['Que esté asegurada por la FDIC o la NCUA', 'Que tenga una sucursal cerca', 'Que ofrezca talonario de cheques en papel', 'Que el logotipo se vea profesional'], a: 0, why: 'El seguro de depósitos es lo que protege tu dinero si la institución quiebra.' },
        { p: '¿Qué es una cuenta de ahorros de alto rendimiento?', o: ['Una cuenta de cheques con tarjeta de débito', 'Un fondo de acciones', 'Una cuenta de ahorros que paga una tasa mucho mejor', 'Un préstamo'], a: 2, why: 'Es simplemente una cuenta de ahorros que paga una tasa mucho mejor.' },
        { p: '¿Qué tipo de banco suele pagar más por los ahorros?', o: ['Los bancos sin seguro', 'Los bancos en línea sin sucursales', 'Los bancos que cobran cargos', 'Los bancos con más sucursales'], a: 1, why: 'Muchos bancos en línea no tienen sucursales, por lo que pueden trasladar el ahorro como una tasa más alta.' },
        { p: '¿Qué incluye el APY?', o: ['Solo el saldo inicial', 'Los impuestos', 'Los cargos de la cuenta', 'Los intereses ganados sobre tus intereses'], a: 3, why: 'El APY es lo que ganarías en un año, incluidos los intereses ganados sobre tus intereses.' },
        { p: '$2,000 al 4% de APY durante un año ganan aproximadamente:', o: ['$8', '$40', '$80', '$400'], a: 2, why: 'El 4% de $2,000 son $80, que son $70 más de lo que ganaría el 0.5%.' },
        { p: 'Las tasas de alto rendimiento son variables. Eso significa que:', o: ['Nunca cambian', 'Pueden subir y bajar con el tiempo', 'Son fijas por diez años', 'Siempre son cero'], a: 1, why: 'Compara las tasas actuales antes de abrir una y revísalas una o dos veces al año.' },
        { p: '¿Qué puede ser una trampa al comparar cuentas?', o: ['Una tasa de introducción que baja después de unos meses', 'Un enlace a la cuenta de cheques', 'Un estado de cuenta mensual', 'Un logotipo de la FDIC'], a: 0, why: 'Lee si la tasa baja después de unos meses.' },
        { p: '¿Qué más debes revisar antes de abrir una?', o: ['El nombre del director', 'Cargos mensuales y saldos mínimos', 'Cuántas sucursales tiene', 'El color del logotipo del banco'], a: 1, why: 'Busca cargos mensuales y saldos mínimos, y asegúrate de que se vincule fácilmente con tu cuenta de cheques.' }
      ]
    },
    'banking-3': {
      title: 'Cargos bancarios y cómo evitarlos',
      blocks: [
        { t: 'p', x: 'Los cargos bancarios parecen pequeños, pero se acumulan. Unos dólares aquí y allá pueden costarte en silencio mucho más de cien dólares al año. La buena noticia es que casi todos los cargos comunes se pueden evitar cuando sabes qué buscar.' },
        { t: 'h2', x: 'Los cargos que sorprenden a la gente' },
        { t: 'p', x: 'Los <strong>cargos mensuales de mantenimiento</strong> se cobran solo por tener la cuenta, a menudo a menos que mantengas un saldo mínimo o configures depósito directo. Los <strong>cargos por sobregiro</strong> se cobran cuando gastas más de lo que tienes. Los <strong>cargos de cajero automático</strong> se cobran por usar una máquina fuera de la red de tu banco. Los <strong>cargos por saldo mínimo</strong> te llegan cuando tu saldo baja de una cantidad establecida.' },
        { t: 'example', title: 'Ejemplo: un año de cargos evitables', amounts: [['Cargo mensual ($8 x 12)', '$96'], ['Dos sobregiros ($30 cada uno)', '$60'], ['Ocho usos de cajero fuera de la red ($4 cada uno)', '$32'], ['Total', '$188']] },
        { t: 'card', k: 'insight', x: 'Muchas cuentas no tienen ningún cargo mensual. Si la tuya lo cobra, vale la pena preguntar si existe una opción gratuita en el mismo banco o en otro.' },
        { t: 'h2', x: 'Cómo evitar cada uno' },
        { t: 'p', x: 'Elige una cuenta sin cargo mensual, o aprende la condición exacta que lo elimina. Activa las alertas de saldo para ver un saldo bajo antes de sobregirarte. Usa los cajeros de tu propio banco, o elige un banco que reembolse los cargos de cajeros fuera de su red. Pregunta a tu banco cómo funciona la protección contra sobregiros y si puedes configurarla para que rechace una compra en vez de cobrarte un cargo.' },
        { t: 'card', k: 'mistake', x: 'No leer nunca la lista de cargos. Cada banco publica una, y te dice exactamente qué te pueden cobrar.' },
        { t: 'h2', x: 'Qué hacer si te cobran' },
        { t: 'p', x: 'Si te cobraron un cargo que no esperabas, llama y pide un reembolso. Los bancos suelen revertir un cargo la primera vez cuando lo pides con amabilidad. No cuesta nada intentarlo.' },
        { t: 'card', k: 'try', x: 'Busca la lista de cargos de tu banco y encuentra el cargo mensual, el cargo por sobregiro y el cargo de cajero fuera de la red. Anota cómo evitar cada uno.' }
      ],
      glossary: [
        ['Cargo de mantenimiento', 'Un cobro mensual por mantener una cuenta abierta.'],
        ['Cargo por sobregiro', 'Un cobro cuando gastas más que tu saldo.'],
        ['Cajero fuera de la red', 'Un cajero automático que no pertenece a tu banco y que puede cobrar un cargo.'],
        ['Lista de cargos', 'La lista oficial del banco de todo lo que te puede cobrar.']
      ],
      faq: [
        ['¿Puedo pedirle a un banco que reembolse un cargo?', 'Sí. Muchos bancos reembolsan un cargo una vez, sobre todo a un cliente al día. Una llamada corta y amable vale la pena.'],
        ['¿Cuál es la forma más simple de evitar cargos?', 'Elige una cuenta sin cargo mensual, activa alertas de saldo bajo y usa cajeros de tu red.']
      ],
      quiz: [
        { p: '¿Qué cargo se cobra por gastar más de lo que tienes?', o: ['Cargo de mantenimiento', 'Cargo por sobregiro', 'Cargo de cajero', 'Cargo por transferencia electrónica'], a: 1, why: 'Un sobregiro ocurre cuando una compra supera tu saldo.' },
        { p: '¿Cuál es un buen primer paso para evitar un cargo mensual de mantenimiento?', o: ['Ignorar el estado de cuenta', 'Elegir una cuenta sin cargo mensual o aprender cómo eliminarlo', 'Mantener tu saldo en cero', 'Usar solo efectivo'], a: 1, why: 'Muchas cuentas no tienen cargo mensual, y otras lo eliminan con condiciones sencillas.' },
        { p: 'Te cobraron un cargo que no esperabas. ¿Qué puedes hacer?', o: ['Nada, es definitivo', 'Llamar y pedir amablemente un reembolso', 'Cerrar la cuenta de inmediato', 'Pagarlo dos veces'], a: 1, why: 'Los bancos suelen revertir un cargo la primera vez cuando se les pide.' },
        { p: '¿Qué cargo se cobra solo por tener una cuenta?', o: ['Cargo por sobregiro', 'Cargo por transferencia bancaria', 'Cargo mensual por mantenimiento', 'Cargo de cajero automático'], a: 2, why: 'Los cargos mensuales por mantenimiento se cobran solo por tener la cuenta, a menudo salvo que mantengas un saldo mínimo o configures depósito directo.' },
        { p: '¿Qué provoca un cargo de cajero automático fuera de la red?', o: ['Usar una máquina fuera de la red de tu banco', 'Revisar tu saldo en línea', 'Abrir una cuenta de ahorros', 'Configurar depósito directo'], a: 0, why: 'Los cargos de cajero se cobran por usar una máquina fuera de la red de tu banco.' },
        { p: 'En el ejemplo de la lección, dos sobregiros de $30 cada uno cuestan:', o: ['$30', '$60', '$96', '$188'], a: 1, why: 'Dos sobregiros de $30 cada uno son $60.' },
        { p: 'Un cargo mensual de $8 cuesta en un año:', o: ['$8', '$64', '$96', '$120'], a: 2, why: '$8 por 12 meses son $96.' },
        { p: '¿Qué te ayuda a ver un saldo bajo antes de sobregirarte?', o: ['Usar más cajeros', 'Cerrar la cuenta', 'Saltarte los estados de cuenta', 'Activar alertas de saldo'], a: 3, why: 'Las alertas de saldo te muestran un saldo bajo antes de que te sobregires.' },
        { p: '¿Qué documento muestra exactamente lo que un banco podría cobrarte?', o: ['Tu talón de pago', 'El logotipo', 'Una declaración de impuestos', 'La lista de cargos'], a: 3, why: 'Todos los bancos publican una lista de cargos, y te dice exactamente lo que podrían cobrarte.' },
        { p: 'Si te cobraron un cargo inesperado por primera vez, ¿qué suele funcionar?', o: ['Cerrar la cuenta de inmediato', 'Ignorarla', 'Pedir amablemente un reembolso', 'Pagar dos veces'], a: 2, why: 'Los bancos suelen revertir un cargo de primera vez si lo pides con amabilidad. No cuesta nada intentarlo.' }
      ]
    },
    'banking-4': {
      title: '¿Está seguro mi dinero?',
      blocks: [
        { t: 'p', x: 'Entregarle tu dinero a un banco requiere algo de confianza. En Estados Unidos, esa confianza está respaldada por un seguro de depósitos del gobierno. Entender cómo funciona te permite mantener tu dinero seguro sin preocuparte.' },
        { t: 'h2', x: 'El seguro de la FDIC' },
        { t: 'p', x: 'La Corporación Federal de Seguro de Depósitos, o <strong>FDIC</strong>, asegura los depósitos en los bancos miembros. La cobertura estándar es de <strong>$250,000 por depositante, por banco asegurado, por cada categoría de titularidad de la cuenta</strong>. Si un banco asegurado quiebra, te devuelven tu dinero hasta ese límite.' },
        { t: 'h2', x: 'Las cooperativas de crédito tienen su propia versión' },
        { t: 'p', x: 'Las cooperativas de crédito están aseguradas por la <strong>NCUA</strong>, la Administración Nacional de Cooperativas de Crédito, con el mismo límite estándar de $250,000 por persona, por cooperativa, por categoría de titularidad. Ambas están respaldadas por el gobierno federal.' },
        { t: 'example', title: 'Ejemplo: qué está cubierto', amounts: [['$20,000 en ahorros en un banco asegurado', 'Totalmente cubiertos'], ['$250,000 en una sola cuenta', 'Totalmente cubiertos'], ['$300,000 en una sola cuenta en un banco', '$50,000 por encima del límite']] },
        { t: 'card', k: 'insight', x: 'El seguro de depósitos cubre el dinero en cuentas de depósito, como cheques y ahorros. No cubre acciones, bonos, fondos mutuos ni criptomonedas, aunque los compres a través de un banco.' },
        { t: 'h2', x: 'Cómo comprobar que una cuenta está asegurada' },
        { t: 'p', x: 'Busca el logotipo de la FDIC o pregunta directamente al banco. Tanto la FDIC como la NCUA tienen herramientas en sus sitios web donde puedes buscar una institución. Hazlo siempre antes de abrir una cuenta en un banco que no conoces.' },
        { t: 'card', k: 'mistake', x: 'Confiar en que una app o empresa de tecnología financiera es un banco. Muchas apps se asocian con un banco asegurado detrás de escena. Comprueba que tu dinero esté en un banco asegurado, no solo en la app.' },
        { t: 'card', k: 'try', x: 'Busca el nombre de la institución que guarda tu cuenta principal. Luego búscala en el sitio de la FDIC o la NCUA para confirmar que está asegurada.' }
      ],
      glossary: [
        ['FDIC', 'La agencia federal que asegura los depósitos en los bancos miembros.'],
        ['NCUA', 'La agencia federal que asegura los depósitos en las cooperativas de crédito.'],
        ['Categoría de titularidad', 'La forma en que se posee una cuenta, como individual, conjunta o de jubilación. Cada categoría tiene su propia cobertura.'],
        ['Cuenta de depósito', 'Una cuenta como cheques o ahorros, a diferencia de una cuenta de inversión.']
      ],
      faq: [
        ['¿Cuál es el límite habitual del seguro?', 'El límite estándar es de $250,000 por depositante, por banco asegurado, por cada categoría de titularidad de la cuenta.'],
        ['¿Son las cooperativas de crédito tan seguras como los bancos?', 'Las cooperativas con seguro federal tienen la misma cobertura estándar de $250,000 a través de la NCUA.']
      ],
      quiz: [
        { p: '¿Cuál es el límite estándar de cobertura de la FDIC?', o: ['$25,000', '$100,000', '$250,000', 'Ilimitado'], a: 2, why: 'El límite estándar es de $250,000 por depositante, por banco, por categoría de titularidad.' },
        { p: '¿Qué agencia asegura los depósitos de las cooperativas de crédito?', o: ['FDIC', 'NCUA', 'IRS', 'SEC'], a: 1, why: 'La NCUA asegura las cooperativas de crédito con seguro federal.' },
        { p: '¿El dinero que inviertes en acciones está cubierto por el seguro de la FDIC?', o: ['Sí, hasta $250,000', 'Sí, si lo vendió el banco', 'No, el seguro de depósitos cubre solo cuentas de depósito', 'Solo los días de semana'], a: 2, why: 'Las inversiones pueden perder valor, y el seguro de depósitos no cubre eso.' },
        { p: '¿Qué significa FDIC?', o: ['Consejo Federal del Índice de Deuda', 'Primera Compañía de Inversión de Depósitos', 'Código de Intereses de Depósitos Financieros', 'Corporación Federal de Seguro de Depósitos'], a: 3, why: 'La Corporación Federal de Seguro de Depósitos (FDIC) asegura los depósitos en los bancos miembros.' },
        { p: '¿Cómo se aplica el límite estándar de $250,000?', o: ['Solo por cuenta', 'Por estado', 'Por sucursal del banco', 'Por depositante, por banco asegurado, por categoría de titularidad'], a: 3, why: 'La cobertura es de $250,000 por depositante, por banco asegurado, por cada categoría de titularidad de cuenta.' },
        { p: 'Tienes $300,000 en una sola cuenta de un banco. ¿Cuánto excede el límite?', o: ['$0', '$50,000', '$250,000', '$300,000'], a: 1, why: '$300,000 menos $250,000 son $50,000 por encima del límite estándar.' },
        { p: '¿Cuál de estos está cubierto por el seguro de depósitos?', o: ['Una cuenta de ahorros', 'Cripto guardada en un banco', 'Bonos', 'Acciones compradas a través de un banco'], a: 0, why: 'El seguro de depósitos cubre cuentas de depósito como cheques y ahorros, no acciones, bonos, fondos mutuos ni cripto.' },
        { p: '¿Cuál es una forma de comprobar que una institución está asegurada?', o: ['Revisar su calificación en la tienda de apps', 'Preguntarle a un amigo', 'Mirar sus anuncios', 'Buscarla en el sitio web de la FDIC o la NCUA'], a: 3, why: 'La FDIC y la NCUA tienen herramientas en sus sitios web para buscar una institución.' },
        { p: 'Una app fintech dice que guarda tu dinero. ¿Qué debes verificar?', o: ['Que sea gratis', 'Que la app tenga buen diseño', 'Que el dinero esté en un banco asegurado detrás de la app', 'Que tenga muchos usuarios'], a: 2, why: 'Muchas apps se asocian con un banco asegurado. Verifica que tu dinero esté en un banco asegurado, no solo en la app.' },
        { p: 'Las cooperativas de crédito están aseguradas por:', o: ['La NCUA', 'Nadie', 'El IRS', 'Solo la FDIC'], a: 0, why: 'Las cooperativas de crédito están aseguradas por la NCUA, con el mismo límite estándar de $250,000.' }
      ]
    },
    'banking-5': {
      title: 'Cómo detectar estafas y proteger tus cuentas',
      blocks: [
        { t: 'p', x: 'Las estafas funcionan porque parecen reales y urgentes, no porque las personas que caen sean descuidadas. Cualquiera puede equivocarse en un día ocupado. Unos pocos hábitos sencillos te hacen mucho más difícil de engañar.' },
        { t: 'h2', x: 'Cómo funcionan casi todas las estafas' },
        { t: 'p', x: 'Casi todas las estafas siguen el mismo patrón. Alguien finge ser una persona o empresa de confianza, como tu banco, una agencia del gobierno, un jefe o un reclutador. Crean <strong>urgencia</strong>, con un mensaje como "tu cuenta se cerrará hoy", y te piden actuar rápido: abrir un enlace, compartir un código o enviar dinero. Los mensajes falsos de este tipo se llaman <strong>phishing</strong>.' },
        { t: 'card', k: 'insight', x: 'La urgencia es la señal de alerta más grande. Las organizaciones reales te dan tiempo y te dejan comprobar por tu cuenta.' },
        { t: 'h2', x: 'Reglas que detienen casi todas las estafas' },
        { t: 'p', x: 'Nunca compartas un código de un solo uso, una contraseña ni un PIN con nadie, aunque digan que trabajan para tu banco. Tu banco no te los pedirá. Si una llamada, mensaje o correo te preocupa, cuelga y comunícate con la organización usando el número de tu tarjeta o de su app oficial, no el número del mensaje.' },
        { t: 'p', x: 'Ten cuidado con cualquier pedido de pagar con tarjetas de regalo, transferencias bancarias o apps de efectivo. Las empresas y agencias reales no exigen tarjetas de regalo, y los pagos enviados por apps suelen ser muy difíciles de recuperar.' },
        { t: 'example', title: 'Ejemplo: una oferta de trabajo falsa', amounts: [['Un desconocido te envía un cheque por', '$2,000'], ['Tú devuelves el "extra"', '$1,500'], ['El cheque rebota y pierdes', '$1,500']] },
        { t: 'card', k: 'mistake', x: 'Confiar en un cheque porque el dinero aparece en tu cuenta. Los bancos pueden liberar los fondos antes de que el cheque se haya procesado por completo, y un cheque falso puede rebotar días después.' },
        { t: 'h2', x: 'Protege tus cuentas' },
        { t: 'p', x: 'Usa una contraseña larga y distinta para cada cuenta importante, y un administrador de contraseñas para recordarlas. Activa la <strong>autenticación de dos factores</strong>, que pide una segunda prueba, como un código de una app, para que una contraseña robada no baste. Activa alertas de actividad en tus tarjetas y cuentas para notar problemas a tiempo.' },
        { t: 'p', x: 'También puedes poner un <strong>congelamiento de crédito</strong> en cada una de las tres agencias de crédito. Es gratis y evita que casi cualquiera abra cuentas nuevas a tu nombre. Puedes quitarlo cuando necesites solicitar crédito.' },
        { t: 'h2', x: 'Si te pasa a ti' },
        { t: 'p', x: 'Actúa rápido. Comunícate de inmediato con tu banco o emisor de la tarjeta, cambia las contraseñas afectadas y denuncia la estafa en ReportFraud.ftc.gov. En las tarjetas de crédito, la ley federal limita a $50 como máximo lo que te pueden hacer pagar por cargos no autorizados, y es una razón por la que muchas personas usan una tarjeta de crédito para las compras en línea.' },
        { t: 'card', k: 'try', x: 'Activa hoy la autenticación de dos factores en tu correo y en tu banco. Empieza por el correo, porque se puede usar para restablecer tus otras cuentas.' }
      ],
      glossary: [
        ['Phishing', 'Un mensaje falso que finge venir de alguien de confianza y busca robar tu información o tu dinero.'],
        ['Autenticación de dos factores', 'Una segunda prueba de identidad, como un código de una app, que se pide además de tu contraseña.'],
        ['Congelamiento de crédito', 'Un bloqueo gratuito de tus informes de crédito que impide abrir cuentas nuevas a tu nombre.'],
        ['Administrador de contraseñas', 'Una app que crea y guarda una contraseña segura distinta para cada cuenta.']
      ],
      faq: [
        ['¿Mi banco me pedirá alguna vez mi contraseña?', 'No. Un banco puede hacerte preguntas de seguridad cuando lo llamas, pero no te pedirá tu contraseña, tu PIN ni un código de un solo uso que acaba de enviarte.'],
        ['¿Puedo seguir revisando mi propio crédito con un congelamiento?', 'Sí. Un congelamiento impide que nuevos prestamistas vean tu informe, pero tú puedes ver tu propio informe y tus cuentas existentes siguen funcionando.']
      ],
      quiz: [
        { p: '¿Qué es el phishing?', o: ['Un tipo de cuenta de ahorros', 'Un tipo de préstamo', 'Un formulario de impuestos', 'Un mensaje falso que finge venir de alguien de confianza'], a: 3, why: 'El phishing es un mensaje falso que finge venir de una persona o empresa de confianza para robar tu información o tu dinero.' },
        { p: '¿Cuál es la señal de alerta más grande de una estafa?', o: ['Un mensaje largo', 'La urgencia', 'El nombre de una empresa', 'Un tono amable'], a: 1, why: 'Los estafadores crean urgencia para que actúes antes de pensar. Las organizaciones reales te dan tiempo para comprobar.' },
        { p: 'Un mensaje dice que tu cuenta se cierra hoy si no abres un enlace. ¿Cuál es la mejor acción?', o: ['Responder con tu contraseña', 'Comunicarte con el banco usando el número de tu tarjeta o de su app oficial', 'Reenviarlo a tus amigos', 'Abrir el enlace rápido'], a: 1, why: 'Comunícate tú con la organización usando un número en el que ya confías, no el del mensaje.' },
        { p: '¿Qué nunca debes compartir con nadie?', o: ['La ciudad donde vives', 'Tu color favorito', 'Un código de un solo uso', 'Tu nombre de pila'], a: 2, why: 'Tu banco no te pedirá códigos de un solo uso, contraseñas ni PIN, así que quien los pida es una señal de alerta.' },
        { p: '¿Qué pedido de pago es una señal de alerta clásica?', o: ['Pagar con tarjeta en un sitio conocido', 'Pagar con tarjetas de regalo', 'Pagar con un cheque de tu propio banco', 'Pagar en la caja de una tienda'], a: 1, why: 'Las empresas y agencias reales no exigen tarjetas de regalo.' },
        { p: 'Un desconocido envía un cheque, te pide devolver una parte y el cheque rebota. ¿Qué pasa?', o: ['Nada', 'El desconocido pierde el dinero', 'El banco te paga extra', 'Pierdes el dinero que enviaste'], a: 3, why: 'El dinero que enviaste es real, y el cheque falso rebota días después.' },
        { p: '¿Qué agrega la autenticación de dos factores?', o: ['Una contraseña más larga', 'Una segunda prueba además de tu contraseña', 'Un límite de crédito', 'Un cargo bancario'], a: 1, why: 'Una contraseña robada no basta cuando se exige una segunda prueba, como un código de una app.' },
        { p: '¿Qué hace un congelamiento de crédito?', o: ['Evita que se abran cuentas nuevas a tu nombre', 'Cancela tus tarjetas', 'Sube tu puntaje', 'Baja tus tasas de interés'], a: 0, why: 'Un congelamiento es gratis y evita que casi cualquiera abra cuentas nuevas a tu nombre. Puedes quitarlo cuando solicites crédito.' },
        { p: 'Según la ley federal, lo máximo que te pueden hacer pagar por cargos no autorizados en una tarjeta de crédito es:', o: ['$500', 'Todo', '$5,000', '$50'], a: 3, why: 'La ley federal limita tu responsabilidad por cargos no autorizados en tarjetas de crédito a $50 como máximo.' },
        { p: '¿Qué cuenta debes proteger primero, porque puede restablecer las demás?', o: ['Tu correo electrónico', 'Una cuenta de juegos', 'Un carnet de biblioteca', 'Una tarjeta de lealtad de tienda'], a: 0, why: 'El correo puede usarse para restablecer tus otras cuentas, así que protégelo primero.' }
      ]
    },
    'saving-1': {
      title: 'El fondo de emergencia',
      blocks: [
        { t: 'p', x: 'Un fondo de emergencia es dinero que apartas para imprevistos, de modo que una llanta ponchada o un turno perdido no se convierta en un saldo de tarjeta de crédito. Es lo más protector que puedes construir, y es más fácil empezarlo de lo que la gente cree.' },
        { t: 'h2', x: 'Qué cuenta como emergencia' },
        { t: 'p', x: 'Una emergencia es algo inesperado, necesario y urgente: una reparación del carro que necesitas para llegar al trabajo, una cuenta médica urgente, una pérdida repentina de ingresos. Una oferta, un viaje o un teléfono nuevo no es una emergencia, aunque se sienta urgente.' },
        { t: 'h2', x: 'Qué tan grande debe ser' },
        { t: 'p', x: 'Empieza con un pequeño <strong>fondo inicial</strong>, como un mes de gastos esenciales o incluso unos cientos de dólares. Luego avanza hacia <strong>tres a seis meses</strong> de gastos esenciales. Esenciales significa alquiler, comida, servicios, transporte y pagos mínimos de deudas, no todo lo que normalmente gastas.' },
        { t: 'example', title: 'Ejemplo: gastos esenciales de $1,800 al mes', amounts: [['Fondo inicial (un mes)', '$1,800'], ['Tres meses', '$5,400'], ['Seis meses', '$10,800']] },
        { t: 'card', k: 'insight', x: 'No necesitas llegar a la cantidad completa para que el fondo empiece a funcionar. Incluso un colchón pequeño cambia cómo se siente un mal mes.' },
        { t: 'h2', x: 'Dónde guardarlo' },
        { t: 'p', x: 'Guárdalo en un lugar seguro, separado y fácil de alcanzar: una cuenta de ahorros de alto rendimiento es una opción común. No lo inviertas en acciones, porque quizá lo necesites cuando el mercado esté a la baja. Mantenerlo aparte de tu cuenta de cheques hace más difícil gastarlo por accidente.' },
        { t: 'card', k: 'mistake', x: 'Usar el fondo para cosas que no son emergencias. Si lo usas, vuelve a llenarlo antes de empezar otras metas.' },
        { t: 'card', k: 'try', x: 'Suma un mes de gastos esenciales. Ese número es tu primera meta real.' }
      ],
      glossary: [
        ['Fondo de emergencia', 'Dinero ahorrado para costos inesperados y necesarios.'],
        ['Fondo inicial', 'Un primer colchón pequeño, como un mes de gastos esenciales.'],
        ['Gastos esenciales', 'Los costos que debes pagar para mantener tu vida en marcha, como alquiler, comida y servicios.'],
        ['Líquido', 'Fácil de convertir en efectivo rápidamente sin perder valor.']
      ],
      faq: [
        ['¿Debo armar un fondo de emergencia o pagar deudas primero?', 'Un enfoque común es armar primero un pequeño fondo inicial, luego pagar las deudas con intereses altos y después hacer crecer el fondo hasta un colchón completo.'],
        ['¿Está bien guardarlo en efectivo?', 'Sí. Para este dinero importan más la seguridad y el acceso fácil que el crecimiento.']
      ],
      quiz: [
        { p: '¿Cuál es una emergencia de verdad?', o: ['Una oferta de televisores en días festivos', 'Una reparación del carro que necesitas para llegar al trabajo', 'Un boleto de concierto', 'El lanzamiento de un videojuego'], a: 1, why: 'Las emergencias son inesperadas, necesarias y urgentes.' },
        { p: 'Una meta común a largo plazo para un fondo de emergencia es…', o: ['Una semana de gastos', 'De tres a seis meses de gastos esenciales', 'Un año de todos los gastos', 'Exactamente $1,000 para siempre'], a: 1, why: 'Tres a seis meses de gastos esenciales cubren la mayoría de los trastornos.' },
        { p: '¿Dónde es buen lugar para guardar un fondo de emergencia?', o: ['Una sola acción riesgosa', 'Una cuenta de ahorros segura, separada y de fácil acceso', 'Tu cuenta de cheques con tu dinero de gastos', 'Criptomonedas'], a: 1, why: 'Quieres seguridad y acceso rápido, no crecimiento ni riesgo.' },
        { p: '¿Cuál de estos NO es una emergencia?', o: ['Una reparación del carro que necesitas para llegar al trabajo', 'Una oferta de un teléfono nuevo', 'Una pérdida repentina de ingresos', 'Una factura médica urgente'], a: 1, why: 'Una emergencia es inesperada, necesaria y urgente. Una oferta, un viaje o un teléfono nuevo no lo son, aunque se sientan urgentes.' },
        { p: '¿Cuáles son las tres características de una verdadera emergencia?', o: ['Inesperada, necesaria y urgente', 'Divertida, barata y rápida', 'Popular, nueva y con descuento', 'Planeada, opcional y pequeña'], a: 0, why: 'Una emergencia es algo inesperado, necesario y urgente.' },
        { p: '¿Cuál es una buena primera meta para un principiante?', o: ['Exactamente $1 millón', 'Un fondo inicial de cerca de un mes de gastos esenciales, o incluso unos cientos de dólares', 'Cero', 'Seis años de ingresos'], a: 1, why: 'Empieza con un pequeño fondo inicial y luego avanza hacia de tres a seis meses de gastos esenciales.' },
        { p: '¿Cuál de estos cuenta como gasto esencial?', o: ['Las suscripciones de streaming', 'El alquiler', 'La ropa nueva', 'Los boletos de concierto'], a: 1, why: 'Los gastos esenciales son alquiler, comida, servicios, transporte y pagos mínimos de deudas.' },
        { p: 'Los gastos esenciales mensuales son $1,800. ¿Cuánto son tres meses?', o: ['$1,800', '$3,600', '$5,400', '$10,800'], a: 2, why: '$1,800 por 3 son $5,400.' },
        { p: '¿Por qué un fondo de emergencia no debe invertirse en acciones?', o: ['Las cuentas de ahorro nunca pierden valor', 'Los mercados pueden estar en baja justo cuando necesites el dinero', 'Las acciones son ilegales para quienes ahorran', 'Las acciones no tienen riesgo'], a: 1, why: 'Puede que necesites el dinero cuando los mercados estén bajos, así que guárdalo seguro y fácil de alcanzar.' },
        { p: 'Usas parte del fondo en una emergencia real. ¿Qué sigue?', o: ['Volver a llenarlo antes de empezar otras metas', 'Cerrarlo', 'Gastar el resto', 'No volver a usarlo nunca'], a: 0, why: 'Si lo usas, vuelve a llenarlo antes de empezar otras metas.' }
      ]
    },
    'saving-2': {
      title: 'Ahorrar para metas a corto plazo',
      blocks: [
        { t: 'p', x: 'Una meta a corto plazo es cualquier cosa que quieres pagar en los próximos años: un viaje, una computadora, un depósito de alquiler, el pago inicial de un carro. Ahorrar para estas metas funciona mejor cuando haces un plan en vez de esperar que el dinero aparezca.' },
        { t: 'h2', x: 'Paso 1: Ponle precio y fecha' },
        { t: 'p', x: 'Una meta sin número es solo un deseo. Decide cuánto cuesta y cuándo necesitas el dinero. Ambos números importan, porque juntos te dicen cuánto ahorrar cada mes.' },
        { t: 'h2', x: 'Paso 2: Haz la división' },
        { t: 'example', title: 'Ejemplo: una computadora de $1,200 en 8 meses', amounts: [['Meta', '$1,200'], ['Meses', '8'], ['Ahorra cada mes', '$150']] },
        { t: 'p', x: 'Divide el costo entre los meses. Si el monto mensual te parece muy alto, alarga la fecha o baja la meta. Cualquiera de las dos es mejor que rendirte.' },
        { t: 'card', k: 'insight', x: 'Las metas pequeñas y con nombre son más fáciles de cumplir que un saldo vago de “ahorros”. Ver “Computadora: $600 de $1,200” motiva.' },
        { t: 'h2', x: 'Paso 3: Manténlo seguro y aparte' },
        { t: 'p', x: 'El dinero que necesitas en pocos años no debe estar en el mercado de valores, porque los precios pueden caer justo antes de que lo necesites. Una cuenta de ahorros es el lugar adecuado. Muchos bancos te permiten crear apartados con nombre dentro de una misma cuenta de ahorros.' },
        { t: 'card', k: 'mistake', x: 'Usar tu fondo de emergencia para una meta planificada. Mantén los dos separados para que uno no vacíe al otro.' },
        { t: 'card', k: 'try', x: 'Elige una meta para el próximo año. Anota el precio, la fecha y el monto mensual.' }
      ],
      glossary: [
        ['Meta a corto plazo', 'Algo que planeas pagar en unos pocos años.'],
        ['Apartado de ahorro', 'Una parte con nombre de una cuenta de ahorros reservada para una meta.'],
        ['Horizonte de tiempo', 'Cuánto falta para que necesites el dinero.']
      ],
      faq: [
        ['¿Y si no puedo pagar el monto mensual?', 'Alarga la fecha, baja la meta, o ambas cosas. Un plan más lento que sí cumples vale más que uno rápido que abandonas.'],
        ['¿Debo invertir dinero para una meta que está a dos años?', 'Normalmente no. El mercado puede caer y no recuperarse en una ventana corta, así que un ahorro más seguro es mejor opción.']
      ],
      quiz: [
        { p: 'Quieres $900 en 6 meses. ¿Cuánto debes ahorrar cada mes?', o: ['$100', '$125', '$150', '$180'], a: 2, why: '$900 divididos entre 6 son $150 al mes.' },
        { p: '¿Por qué el mercado de valores es mal lugar para dinero que necesitas en dos años?', o: ['Es ilegal', 'Los precios pueden caer justo antes de que necesites el dinero', 'No paga rendimientos', 'Los bancos lo bloquean'], a: 1, why: 'Los plazos cortos no dejan tiempo para recuperarse de una caída.' },
        { p: '¿Qué hace que una meta sea más fácil de alcanzar?', o: ['Un deseo vago', 'Un precio, una fecha y un monto mensual', 'Esperar a tener dinero extra', 'Esconder el saldo'], a: 1, why: 'Los números concretos convierten un deseo en un plan.' },
        { p: '¿Cuál es una meta a corto plazo?', o: ['El retiro en 40 años', 'Una laptop el próximo año', 'Una casa en 25 años', 'Una pensión en 30 años'], a: 1, why: 'Una meta a corto plazo es algo que quieres pagar en los próximos años.' },
        { p: '¿Qué dos números convierten un deseo en un plan?', o: ['Un color y una marca', 'Un nombre y un lugar', 'Un banco y una tarjeta', 'Un precio y una fecha'], a: 3, why: 'Juntos, el costo y la fecha te dicen cuánto ahorrar cada mes.' },
        { p: 'Una laptop de $1,200 en 8 meses. ¿Cuánto por mes?', o: ['$100', '$120', '$150', '$200'], a: 2, why: '$1,200 entre 8 son $150 por mes.' },
        { p: 'La cantidad mensual parece demasiado alta. ¿Qué es mejor que rendirse?', o: ['Saltarte la meta', 'Pedir prestado el dinero', 'Alargar la fecha o bajar la meta', 'Usar el fondo de emergencia'], a: 2, why: 'Alargar la fecha o bajar la meta es mejor que rendirse.' },
        { p: '¿Por qué las metas con nombre motivan más que un saldo vago?', o: ['Ves el progreso, como "Laptop: $600 de $1,200"', 'Los bancos las exigen', 'Cuestan menos', 'Ganan intereses extra'], a: 0, why: 'Ver el progreso hacia una meta específica motiva.' },
        { p: '¿Dónde debe guardarse el dinero de una meta que llegará en dos años?', o: ['Una tarjeta de crédito', 'Una cuenta de ahorros', 'El mercado de valores', 'Efectivo bajo el colchón'], a: 1, why: 'Los precios pueden bajar justo antes de que necesites el dinero, por eso una cuenta de ahorros es el lugar adecuado.' },
        { p: '¿Por qué mantener el fondo de emergencia separado de los ahorros para metas?', o: ['Gana más', 'Es una regla legal', 'Para que uno no vacíe al otro', 'Baja los cargos'], a: 2, why: 'Usar el fondo de emergencia para una meta planeada te deja expuesto a emergencias reales.' }
      ]
    },
    'saving-3': {
      title: 'Automatizar tus ahorros',
      blocks: [
        { t: 'p', x: 'El mejor hábito de ahorro es el que no tienes que recordar. La automatización mueve dinero a ahorros antes de que tengas oportunidad de gastarlo, y funciona mejor que la fuerza de voluntad para casi todos.' },
        { t: 'h2', x: 'Págate a ti primero' },
        { t: 'p', x: 'La mayoría ahorra lo que queda a fin de mes, y a menudo no queda nada. <strong>Pagarte a ti primero</strong> invierte el orden: los ahorros salen primero de tu cuenta, y gastas el resto.' },
        { t: 'h2', x: 'Cómo configurarlo' },
        { t: 'p', x: 'Programa una transferencia automática de cheques a ahorros para el día siguiente al día de pago. Muchos empleadores también dividen tu depósito directo entre dos cuentas, para que una cantidad fija vaya directo a ahorros y nunca toque tu cuenta de cheques.' },
        { t: 'example', title: 'Ejemplo: $50 por pago, cobrando cada dos semanas', amounts: [['Por pago', '$50'], ['Pagos en un año', '26'], ['Ahorrado en un año', '$1,300']] },
        { t: 'card', k: 'insight', x: 'Empieza con poco. Una transferencia que casi no notas es más fácil de mantener que una grande que cancelas en el segundo mes.' },
        { t: 'h2', x: 'Auméntala con el tiempo' },
        { t: 'p', x: 'Cada vez que recibas un aumento o termines de pagar una cuenta, sube el monto automático. No extrañarás un dinero que nunca llegó a tu cuenta de gastos.' },
        { t: 'card', k: 'mistake', x: 'Fijar un monto tan alto que sobregires tu cuenta de cheques. Elige un número que encaje con tu presupuesto real.' },
        { t: 'card', k: 'try', x: 'Configura hoy una pequeña transferencia automática, aunque sean $10. Puedes cambiar el monto después.' }
      ],
      glossary: [
        ['Automatización', 'Configurar una transferencia o pago para que ocurra solo, según un calendario.'],
        ['Págate a ti primero', 'Ahorrar al inicio del mes en lugar de lo que quede al final.'],
        ['Depósito directo', 'Que tu pago se envíe electrónicamente directo a tu cuenta.']
      ],
      faq: [
        ['¿Cuánto debo automatizar?', 'Empieza con un monto que no notes, y súbelo cada vez que aumenten tus ingresos.'],
        ['¿Y si necesito el dinero de vuelta?', 'Puedes transferirlo de regreso. La meta es que ahorrar sea lo predeterminado, no encerrar el dinero.']
      ],
      quiz: [
        { p: '¿Qué significa “págate a ti primero”?', o: ['Gastar en ti antes que en las cuentas', 'Ahorrar antes de gastar el resto', 'Pagar primero todas las deudas', 'Pedir un préstamo'], a: 1, why: 'Los ahorros salen primero de tu cuenta, así que de verdad ocurren.' },
        { p: '$50 ahorrados de cada uno de 26 pagos suman…', o: ['$650', '$1,000', '$1,300', '$2,600'], a: 2, why: '$50 por 26 son $1,300.' },
        { p: '¿Por qué empezar con un monto automático pequeño?', o: ['Los montos pequeños ganan más intereses', 'Es más probable que lo mantengas', 'Los bancos lo exigen', 'Evita impuestos'], a: 1, why: 'Un hábito que mantienes vale más que uno grande que cancelas.' },
        { p: '¿Qué cambia pagarte primero a ti mismo?', o: ['Tu banco', 'Tu tramo de impuestos', 'El orden: primero salen los ahorros, luego gastas el resto', 'Tu puntaje de crédito'], a: 2, why: 'La mayoría ahorra lo que sobra, y a menudo no sobra nada. Pagarte primero invierte el orden.' },
        { p: '¿Cuándo conviene programar la transferencia automática?', o: ['El último día del mes', 'Cualquier día al azar', 'El día siguiente al de pago', 'Nunca'], a: 2, why: 'Programa una transferencia de la cuenta de cheques a ahorros para el día siguiente al de pago.' },
        { p: '¿Qué pueden hacer muchos empleadores con el depósito directo?', o: ['Dividirlo entre dos cuentas', 'Retrasarlo', 'Duplicarlo', 'Cancelarlo'], a: 0, why: 'Muchos empleadores dividen tu depósito directo para que una cantidad fija vaya directo a ahorros.' },
        { p: '$25 ahorrados de cada uno de 26 cheques suman:', o: ['$260', '$500', '$650', '$1,300'], a: 2, why: '$25 por 26 son $650.' },
        { p: '¿Por qué empezar con una transferencia automática pequeña?', o: ['Baja los impuestos', 'Las cantidades pequeñas ganan más', 'Es más fácil de mantener que una grande que cancelas en el segundo mes', 'Los bancos lo exigen'], a: 2, why: 'Empieza con poco. Una transferencia que casi no notas es más fácil de mantener.' },
        { p: '¿Cuándo puedes aumentar la cantidad automática?', o: ['Después de un aumento o al terminar de pagar una cuenta', 'Solo después de un préstamo', 'Nunca', 'Solo en diciembre'], a: 0, why: 'Cada vez que recibas un aumento o termines de pagar una cuenta, sube la cantidad automática.' },
        { p: '¿Cuál es el riesgo de poner la transferencia demasiado alta?', o: ['Pagar menos impuestos', 'Un puntaje de crédito más alto', 'Sobregirar tu cuenta de cheques', 'Ganar demasiados intereses'], a: 2, why: 'Elige una cantidad que encaje con tu presupuesto real para no sobregirar la cuenta de cheques.' }
      ]
    },
    'credit-1': {
      title: 'Qué es un puntaje de crédito',
      blocks: [
        { t: 'p', x: 'Un puntaje de crédito es un número que les dice a los prestamistas qué tan probable es que devuelvas el dinero que te prestan. Afecta si puedes obtener un préstamo o una tarjeta de crédito, qué tasa de interés te ofrecen y, a veces, si un casero te alquila.' },
        { t: 'h2', x: 'El rango' },
        { t: 'p', x: 'Los puntajes más comunes van de <strong>300 a 850</strong>. Más alto es mejor. Los prestamistas suelen agrupar los puntajes en rangos como malo, regular, bueno, muy bueno y excepcional. Un puntaje en el rango bueno o superior abre la mayoría de las puertas con mejores tasas.' },
        { t: 'h2', x: 'Qué influye en él' },
        { t: 'p', x: 'El modelo de puntaje más conocido pondera cinco cosas. Las dos más grandes son el <strong>historial de pagos</strong> (si pagas a tiempo) y los <strong>montos adeudados</strong> (qué parte de tu crédito disponible estás usando). El resto es la antigüedad del historial, el crédito nuevo y la mezcla de tipos de crédito.' },
        { t: 'example', title: 'Cómo se ponderan aproximadamente los cinco factores', bar: [[35, 'navy'], [30, 'azure'], [15, 'sky'], [10, 'navy'], [10, 'sky']], amounts: [['Historial de pagos', '35%'], ['Montos adeudados', '30%'], ['Antigüedad del historial', '15%'], ['Crédito nuevo', '10%'], ['Mezcla de crédito', '10%']] },
        { t: 'card', k: 'insight', x: 'Dos hábitos hacen la mayor parte del trabajo: paga cada cuenta a tiempo y mantén tus saldos bajos en comparación con tus límites.' },
        { t: 'h2', x: 'Qué no influye' },
        { t: 'p', x: 'Tus ingresos, el saldo de tu banco, tu edad y dónde vives no forman parte de tu puntaje de crédito. Consultar tu propio puntaje tampoco lo baja.' },
        { t: 'card', k: 'mistake', x: 'Pensar que un puntaje es permanente. Los puntajes cambian cuando cambian tus hábitos, y pueden mejorar de forma constante.' },
        { t: 'card', k: 'try', x: 'Revisa si la app de tu banco o tarjeta muestra un puntaje de crédito gratis. Anótalo como tu punto de partida.' }
      ],
      glossary: [
        ['Puntaje de crédito', 'Un número que estima qué tan confiablemente devuelves el dinero prestado.'],
        ['Prestamista', 'Un banco o empresa que te presta dinero.'],
        ['Historial de pagos', 'Tu registro de pagar las cuentas a tiempo.'],
        ['Mezcla de crédito', 'La variedad de crédito que usas, como tarjetas y préstamos.']
      ],
      faq: [
        ['¿Consultar mi propio puntaje lo daña?', 'No. Consultar tu propio puntaje es una revisión suave y no lo baja.'],
        ['¿Mis ingresos afectan mi puntaje?', 'No. Los ingresos no son parte del puntaje, aunque los prestamistas pueden preguntarlos por separado.']
      ],
      quiz: [
        { p: '¿Cuál es el rango habitual de un puntaje de crédito?', o: ['0 a 100', '100 a 500', '300 a 850', '500 a 1,000'], a: 2, why: 'Los modelos de puntaje comunes van de 300 a 850.' },
        { p: '¿Qué factor importa más?', o: ['El historial de pagos', 'Tus ingresos', 'Tu edad', 'El saldo de tu banco'], a: 0, why: 'Pagar a tiempo es la parte más grande del puntaje.' },
        { p: '¿Consultar tu propio puntaje lo baja?', o: ['Sí, mucho', 'Sí, un poco', 'No', 'Solo los fines de semana'], a: 2, why: 'Mirar tu propio puntaje es una revisión suave sin efecto.' },
        { p: '¿Qué le dice un puntaje de crédito a los prestamistas?', o: ['Dónde vives', 'Qué edad tienes', 'Qué tan probable es que pagues el dinero prestado', 'Cuánto ganas'], a: 2, why: 'Un puntaje de crédito es un número que indica a los prestamistas qué tan probable es que pagues el dinero prestado.' },
        { p: 'Un puntaje de crédito más alto es:', o: ['Mejor', 'Peor', 'Solo para propietarios', 'Irrelevante'], a: 0, why: 'Los puntajes van de 300 a 850, y más alto es mejor.' },
        { p: '¿Qué factor tiene el mayor peso en el desglose del ejemplo?', o: ['El crédito nuevo', 'El historial de pagos', 'La antigüedad del historial', 'La mezcla de crédito'], a: 1, why: 'El historial de pagos pesa cerca de 35%, la parte más grande.' },
        { p: '"Montos adeudados" mide principalmente:', o: ['Tu factura de impuestos', 'Tu salario', 'Cuánto de tu crédito disponible estás usando', 'Tus ahorros totales'], a: 2, why: 'Los montos adeudados miran cuánto de tu crédito disponible estás usando.' },
        { p: '¿Cuál de estos NO forma parte de tu puntaje de crédito?', o: ['El historial de pagos', 'El crédito nuevo', 'Tus ingresos', 'La antigüedad del historial de crédito'], a: 2, why: 'Tus ingresos, saldo bancario, edad y lugar de residencia no forman parte de tu puntaje de crédito.' },
        { p: '¿Qué dos hábitos hacen la mayor parte del trabajo para un buen puntaje?', o: ['Revisar tu puntaje a diario y evitar el crédito', 'Abrir muchas tarjetas y cerrarlas', 'Pagar a tiempo y mantener saldos bajos en comparación con los límites', 'Mantener un saldo grande'], a: 2, why: 'Paga todas tus cuentas a tiempo y mantén tus saldos bajos en comparación con tus límites.' },
        { p: '"Mi puntaje es permanente." ¿Por qué es incorrecto?', o: ['Solo los bancos pueden cambiarlos', 'Se reinician cada mes', 'Los puntajes nunca cambian', 'Los puntajes cambian cuando cambian tus hábitos'], a: 3, why: 'Los puntajes cambian cuando cambian los hábitos, y pueden mejorar de forma constante.' }
      ]
    },
    'credit-2': {
      title: 'Cómo leer tu informe de crédito',
      blocks: [
        { t: 'p', x: 'Tu puntaje de crédito sale de tu informe de crédito, un registro detallado de cómo has usado el crédito. Leerlo una vez al año te ayuda a detectar errores y señales de fraude antes de que te cuesten.' },
        { t: 'h2', x: 'Quién hace los informes' },
        { t: 'p', x: 'Tres empresas guardan informes de crédito en Estados Unidos: <strong>Equifax, Experian y TransUnion</strong>. Cada una puede tener información un poco distinta, así que tu puntaje puede variar levemente entre ellas. Puedes obtener tus informes gratis en AnnualCreditReport.com, el sitio oficial.' },
        { t: 'h2', x: 'Qué hay en un informe' },
        { t: 'p', x: 'Tus datos personales, una lista de tus cuentas de crédito con saldos e historial de pagos, cualquier cuenta enviada a cobranza y un registro de quién ha consultado tu crédito. Esas consultas se llaman <strong>consultas de crédito</strong>.' },
        { t: 'example', title: 'Qué buscar', amounts: [['Cuentas que no reconoces', 'Posible fraude'], ['Un pago atrasado que sí hiciste a tiempo', 'Posible error'], ['Nombre o dirección incorrectos', 'Corrige el registro']] },
        { t: 'card', k: 'insight', x: 'Los errores en los informes de crédito son lo bastante comunes como para que valga la pena revisar. Tienes derecho a disputar cualquier cosa inexacta.' },
        { t: 'h2', x: 'Cómo disputar un error' },
        { t: 'p', x: 'Comunícate con la agencia de crédito que muestra el error, explica qué está mal e incluye las pruebas que tengas. Guarda copias de todo lo que envíes. La agencia debe investigar y responder.' },
        { t: 'card', k: 'mistake', x: 'Usar un sitio que no es el oficial y pagar por algo que es gratis. Ve directo a AnnualCreditReport.com.' },
        { t: 'card', k: 'try', x: 'Solicita uno de tus informes gratuitos y léelo de principio a fin. Busca cualquier cuenta que no reconozcas.' }
      ],
      glossary: [
        ['Informe de crédito', 'Un registro detallado de tus cuentas de crédito y tu historial de pagos.'],
        ['Agencia de crédito', 'Una empresa que reúne y vende información de crédito, como Equifax, Experian o TransUnion.'],
        ['Consulta de crédito', 'Un registro de que alguien revisó tu crédito.'],
        ['Disputa', 'Una solicitud formal para corregir información que crees que es incorrecta.']
      ],
      faq: [
        ['¿Con qué frecuencia puedo revisar mis informes?', 'Puedes revisarlos con regularidad en AnnualCreditReport.com. Revisar tu propio informe no afecta tu puntaje.'],
        ['¿Por qué mis tres puntajes son diferentes?', 'Cada agencia puede tener información un poco distinta, y los diferentes modelos de puntaje la usan de forma distinta.']
      ],
      quiz: [
        { p: '¿Cuál es una fuente oficial de informes de crédito gratuitos?', o: ['AnnualCreditReport.com', 'Cualquier sitio que prometa un puntaje gratis', 'Tu compañía de teléfono', 'Un anuncio en redes sociales'], a: 0, why: 'AnnualCreditReport.com es el sitio oficial para informes gratuitos.' },
        { p: '¿Qué es una consulta de crédito?', o: ['Un cargo bancario', 'Un registro de que alguien revisó tu crédito', 'Un tipo de préstamo', 'Un formulario de impuestos'], a: 1, why: 'Las consultas muestran quién ha mirado tu crédito.' },
        { p: 'Encuentras una cuenta que no reconoces. ¿Qué debes hacer?', o: ['Ignorarla', 'Disputarla e investigar un posible fraude', 'Pagarla de todos modos', 'Cerrar tu cuenta bancaria'], a: 1, why: 'Las cuentas desconocidas pueden significar fraude, y debes disputarlas pronto.' },
        { p: '¿Qué tres empresas mantienen informes de crédito en Estados Unidos?', o: ['FDIC, NCUA e IRS', 'Equifax, Experian y TransUnion', 'Visa, Mastercard y Amex', 'Chase, Wells Fargo y Citi'], a: 1, why: 'Equifax, Experian y TransUnion mantienen los informes de crédito.' },
        { p: '¿Por qué tu puntaje puede variar un poco entre agencias?', o: ['Usan monedas distintas', 'Los puntajes son aleatorios', 'Una siempre está equivocada', 'Cada una puede tener información ligeramente distinta'], a: 3, why: 'Cada agencia puede tener información ligeramente distinta.' },
        { p: '¿Qué son las consultas?', o: ['Tus pagos de préstamos', 'Tus cargos por pagos tardíos', 'Revisiones de tu crédito hechas por otros', 'Tus registros de ingresos'], a: 2, why: 'El registro de quién ha revisado tu crédito está formado por consultas.' },
        { p: 'Aparece un pago tardío que hiciste a tiempo. Esto es señal de:', o: ['Un cargo bancario normal', 'Una tarjeta nueva', 'Un posible error que disputar', 'Una buena mezcla de crédito'], a: 2, why: 'Un pago tardío que hiciste a tiempo es un posible error, y tienes derecho a disputarlo.' },
        { p: 'Ves una cuenta que no reconoces. ¿Qué puede indicar?', o: ['Un reembolso de impuestos', 'Un puntaje más alto', 'Un posible fraude', 'Un bono de ahorro'], a: 2, why: 'Las cuentas que no reconoces son una posible señal de fraude.' },
        { p: '¿Cómo disputas un error?', o: ['Lo ignoras', 'Llamas a un amigo', 'Contactas a la agencia que muestra el error, lo explicas y adjuntas pruebas', 'Cierras todas tus tarjetas'], a: 2, why: 'Contacta a la agencia de crédito que muestra el error, explica qué está mal e incluye las pruebas que tengas.' },
        { p: '¿Qué debes hacer con los documentos que envías en una disputa?', o: ['Tirarlos', 'Enviar solo originales', 'Guardar copias de todo', 'Publicarlos en línea'], a: 2, why: 'Guarda copias de todo lo que envíes. La agencia debe investigar y responder.' }
      ]
    },
    'credit-3': {
      title: 'Tarjetas de crédito sin caer en la trampa',
      blocks: [
        { t: 'p', x: 'Una tarjeta de crédito es una herramienta. Bien usada, construye tu crédito y te da protección cuando compras. Mal usada, es una de las formas más caras de pedir prestado. La diferencia está en unos pocos hábitos sencillos.' },
        { t: 'h2', x: 'Cómo funciona una tarjeta de crédito' },
        { t: 'p', x: 'Cuando pasas la tarjeta, estás pidiendo prestado el dinero del banco. Cada mes recibes un estado de cuenta. Si pagas el <strong>saldo total del estado de cuenta</strong> antes de la fecha de vencimiento, no pagas intereses. Si arrastras un saldo, el banco te cobra intereses sobre él.' },
        { t: 'h2', x: 'El APR y por qué importa' },
        { t: 'p', x: 'El <strong>APR</strong> es la tasa de interés anual sobre lo que debes. Los APR de las tarjetas de crédito suelen superar el 20%. Es muy alto comparado con casi cualquier otro préstamo, y por eso arrastrar un saldo se vuelve caro rápidamente.' },
        { t: 'example', title: 'Ejemplo: un saldo de $1,000 con 24% de APR', amounts: [['Interés al año (aprox.)', '$240'], ['Interés al mes (aprox.)', '$20'], ['Si pagas el total cada mes', '$0 de interés']] },
        { t: 'card', k: 'insight', x: 'La regla más simple: carga solo lo que podrías pagar completo desde tu cuenta de cheques este mes.' },
        { t: 'h2', x: 'La trampa' },
        { t: 'p', x: 'Pagar solo el <strong>pago mínimo</strong> mantiene tu cuenta al día, pero la mayor parte se va en intereses y el saldo casi no baja. Puede tomar años pagar una compra pequeña de esta manera.' },
        { t: 'card', k: 'mistake', x: 'Tratar el límite de crédito como ingreso extra. Un límite es lo máximo que el banco te prestará, no lo que puedes pagar.' },
        { t: 'h2', x: 'Hábitos que te mantienen a salvo' },
        { t: 'p', x: 'Activa el pago automático del saldo total del estado de cuenta, para nunca perder una fecha de vencimiento ni pagar intereses. Vigila tus gastos con alertas. Revisa tu estado de cuenta por si hay cargos que no reconoces.' },
        { t: 'card', k: 'try', x: 'Si tienes una tarjeta, busca su APR y su fecha de vencimiento. Si no la tienes, anota qué debes mirar cuando solicites una.' }
      ],
      glossary: [
        ['APR', 'Tasa de interés anual: el costo anual de pedir prestado, expresado como tasa de interés.'],
        ['Saldo del estado de cuenta', 'La cantidad que debes al cierre de tu ciclo de facturación.'],
        ['Pago mínimo', 'La cantidad más pequeña que debes pagar antes de la fecha de vencimiento para estar al día.'],
        ['Límite de crédito', 'Lo máximo que una compañía de tarjetas te deja pedir prestado.']
      ],
      faq: [
        ['¿Pago intereses si pago el total?', 'Por lo general no. Si pagas el saldo total del estado de cuenta antes de la fecha de vencimiento, evitas los intereses sobre las compras.'],
        ['¿Alcanza con el pago mínimo?', 'Mantiene la cuenta al día, pero la mayor parte se va en intereses. Pagar más, idealmente el total, te ahorra mucho.']
      ],
      quiz: [
        { p: '¿Cómo evitas pagar intereses en una tarjeta de crédito?', o: ['Pagar el mínimo', 'Pagar el saldo total del estado de cuenta antes de la fecha de vencimiento', 'Pagar una vez al año', 'Cerrar la tarjeta'], a: 1, why: 'Pagar a tiempo el saldo total del estado de cuenta evita los intereses sobre las compras.' },
        { p: '¿Qué mide el APR?', o: ['Tu puntaje de crédito', 'El costo anual de pedir prestado', 'Tu límite de crédito', 'La cantidad de tarjetas que tienes'], a: 1, why: 'El APR es la tasa de interés anual sobre el dinero prestado.' },
        { p: '¿Por qué es arriesgado pagar solo el mínimo?', o: ['Es ilegal', 'La mayor parte se va en intereses y el saldo casi no baja', 'Cierra tu cuenta', 'Sube tu límite'], a: 1, why: 'Los pagos mínimos pueden alargar un saldo pequeño durante años.' },
        { p: 'Si pagas el saldo completo del estado de cuenta antes de la fecha de vencimiento, pagas:', o: ['Interés sobre el mínimo', 'Un cargo fijo', 'Ningún interés', 'El doble de interés'], a: 2, why: 'Pagar el saldo completo del estado de cuenta antes de la fecha de vencimiento significa cero intereses.' },
        { p: 'Las tasas APR de las tarjetas de crédito suelen superar:', o: ['2%', '5%', '10%', '20%'], a: 3, why: 'Las tasas APR de las tarjetas suelen superar el 20%, muy altas en comparación con la mayoría de los otros préstamos.' },
        { p: 'Un saldo de $1,000 con APR de 24% cuesta aproximadamente cuánto interés por año?', o: ['$24', '$120', '$240', '$2,400'], a: 2, why: 'El 24% de $1,000 son unos $240 al año, o $20 al mes.' },
        { p: '¿Por qué pagar solo el mínimo te mantiene en deuda durante años?', o: ['Elimina el interés', 'Sube tu límite', 'La mayor parte va a intereses y el saldo casi no baja', 'Cancela la tarjeta'], a: 2, why: 'La mayor parte del pago mínimo va a intereses, por eso una compra pequeña puede tardar años en pagarse.' },
        { p: '¿Cuál es la regla más sencilla para usar la tarjeta?', o: ['Cargar hasta tu límite', 'Usarla para todos los deseos', 'Pagar solo el mínimo', 'Cargar solo lo que podrías pagar completo desde la cuenta de cheques este mes'], a: 3, why: 'Si solo cargas lo que podrías pagar completo, evitas el interés.' },
        { p: '¿Qué es un límite de crédito?', o: ['Lo máximo que el banco te prestará', 'Lo que puedes costear', 'Tu ingreso extra', 'Tu pago mensual'], a: 0, why: 'Un límite es lo máximo que el banco te prestará, no lo que puedes costear.' },
        { p: '¿Qué evita el pago automático del saldo completo del estado de cuenta?', o: ['Fechas de vencimiento perdidas e intereses', 'Recibir estados de cuenta', 'Revisiones de crédito', 'Ganar recompensas'], a: 0, why: 'El pago automático del saldo completo significa que nunca pierdes una fecha de vencimiento ni pagas intereses.' }
      ]
    },
    'credit-4': {
      title: 'Cómo construir crédito desde cero',
      blocks: [
        { t: 'p', x: 'Si nunca has pedido prestado, no tienes historial de crédito, lo que puede dificultar que te aprueben cualquier cosa. La buena noticia es que puedes construir crédito de forma segura, empezando poco a poco y sin endeudarte más de lo necesario.' },
        { t: 'h2', x: 'Por qué es un problema no tener historial' },
        { t: 'p', x: 'Los prestamistas miran cómo has manejado el crédito antes. Sin registro, no pueden evaluarte, así que pueden rechazarte u ofrecerte peores condiciones. Un registro corto de pagos a tiempo cambia eso.' },
        { t: 'h2', x: 'Formas de empezar' },
        { t: 'p', x: 'Una <strong>tarjeta de crédito para estudiantes</strong> tiene condiciones pensadas para principiantes. Una <strong>tarjeta de crédito garantizada</strong> pide un depósito que se convierte en tu límite de crédito, lo que facilita la aprobación. Ser <strong>usuario autorizado</strong> en la tarjeta de una persona de confianza puede sumar su historial al tuyo, si el emisor lo reporta. Algunos bancos también ofrecen <strong>préstamos para construir crédito</strong>.' },
        { t: 'example', title: 'Un plan sencillo con una tarjeta', amounts: [['Pon una cuenta pequeña en la tarjeta', 'Un servicio de video'], ['Activa el pago automático', 'Saldo total del estado de cuenta'], ['Resultado', 'Pagos a tiempo todos los meses']] },
        { t: 'card', k: 'insight', x: 'Una sola tarjeta, usada poco y pagada completa, basta para construir un puntaje sólido con el tiempo.' },
        { t: 'h2', x: 'Ten paciencia' },
        { t: 'p', x: 'Toma varios meses de actividad tener un puntaje, y unos años construir uno fuerte. No abras muchas cuentas a la vez. Cada solicitud puede causar una pequeña baja temporal.' },
        { t: 'card', k: 'mistake', x: 'Abrir varias tarjetas rápido para acelerar el proceso. Puede salir mal y tentarte a gastar de más.' },
        { t: 'card', k: 'try', x: 'Decide qué opción para principiantes te conviene más. Si eliges una tarjeta, planea la cuenta pequeña que vas a pasarle.' }
      ],
      glossary: [
        ['Tarjeta garantizada', 'Una tarjeta de crédito respaldada por un depósito que le das al emisor.'],
        ['Usuario autorizado', 'Alguien añadido a la cuenta de tarjeta de otra persona.'],
        ['Préstamo para construir crédito', 'Un préstamo pequeño diseñado para ayudarte a establecer un historial de pagos.'],
        ['Historial de crédito', 'El registro de cómo has pedido prestado y devuelto.']
      ],
      faq: [
        ['¿Necesito una tarjeta de crédito para construir crédito?', 'No, pero es la forma más común. Los préstamos para construir crédito son otra opción.'],
        ['¿Cuánto tarda en aparecer un puntaje?', 'Normalmente después de varios meses de actividad reportada en la cuenta.']
      ],
      quiz: [
        { p: '¿Qué es una tarjeta garantizada?', o: ['Una tarjeta sin límite', 'Una tarjeta respaldada por un depósito', 'Una tarjeta que nunca cobra intereses', 'Una tarjeta de débito'], a: 1, why: 'Tu depósito funciona como tu límite de crédito y reduce el riesgo del prestamista.' },
        { p: '¿Cuál es la mejor manera de usar una tarjeta de inicio?', o: ['Llevarla al límite', 'Usarla poco y pagar el total', 'No usarla nunca', 'Abrir cinco a la vez'], a: 1, why: 'El uso ligero y los pagos completos a tiempo construyen un crédito sólido.' },
        { p: '¿Por qué evitar abrir muchas cuentas a la vez?', o: ['Cada solicitud puede causar una pequeña baja y tentarte a gastar de más', 'No está permitido', 'Los bancos las cerrarán', 'Baja tus ingresos'], a: 0, why: 'Despacio y con constancia se construye un historial más sólido.' },
        { p: '¿Por qué es un problema no tener historial de crédito?', o: ['Los prestamistas no pueden evaluarte, así que pueden rechazarte u ofrecerte peores condiciones', 'Bloquea las cuentas de ahorros', 'Hace gratis las tarjetas', 'Te da un puntaje perfecto'], a: 0, why: 'Sin historial, los prestamistas no pueden evaluarte, así que pueden rechazarte u ofrecerte peores condiciones.' },
        { p: '¿Qué opción pide un depósito que se convierte en tu límite de crédito?', o: ['Usuario autorizado', 'Tarjeta para estudiantes', 'Préstamo para construir crédito', 'Tarjeta de crédito garantizada'], a: 3, why: 'Una tarjeta garantizada pide un depósito que se convierte en tu límite, lo que facilita la aprobación.' },
        { p: '¿Qué es un usuario autorizado?', o: ['La persona que fija tu límite', 'Un cofirmante de una casa', 'Alguien agregado a la tarjeta de una persona de confianza, lo que puede sumar su historial al tuyo', 'El dueño del banco'], a: 2, why: 'Ser usuario autorizado puede sumar su historial al tuyo, si el emisor lo reporta.' },
        { p: 'Un plan sencillo con una tarjeta es:', o: ['Poner una cuenta pequeña y pagar el saldo completo con pago automático', 'Llevarla al límite cada mes', 'Usarla para compras grandes', 'Abrir cinco tarjetas'], a: 0, why: 'Una cuenta pequeña con pago automático del saldo completo construye pagos puntuales.' },
        { p: '¿Cuánto tarda en existir un puntaje?', o: ['Diez años', 'Una compra', 'Un día', 'Varios meses de actividad'], a: 3, why: 'Se necesitan varios meses de actividad para tener un puntaje, y unos años para construir uno sólido.' },
        { p: '¿Por qué no abrir varias tarjetas rápidamente?', o: ['Cada solicitud puede causar una pequeña baja y tentarte a gastar de más', 'Siempre sube tu puntaje', 'Los bancos lo prohíben', 'Las tarjetas son ilegales en cantidad'], a: 0, why: 'Cada solicitud puede causar una pequeña baja temporal, y más tarjetas pueden tentarte a gastar de más.' },
        { p: 'Una sola tarjeta, poco usada y pagada completa, es:', o: ['Inútil', 'Un problema de impuestos', 'Suficiente para construir un puntaje sólido con el tiempo', 'Arriesgada para tus ahorros'], a: 2, why: 'Una sola tarjeta, usada con moderación y pagada completa, basta para construir un puntaje sólido con el tiempo.' }
      ]
    },
    'credit-5': {
      title: 'Utilización del crédito',
      blocks: [
        { t: 'p', x: 'La utilización del crédito suena técnica, pero la idea es simple: es cuánto de tu crédito disponible estás usando. Es una de las palancas más rápidas que tienes para mejorar tu puntaje.' },
        { t: 'h2', x: 'La fórmula' },
        { t: 'p', x: 'Divide tu saldo entre tu límite de crédito. Si debes $300 en una tarjeta con un límite de $1,000, tu utilización es de <strong>30%</strong>. Más bajo es mejor.' },
        { t: 'example', title: 'Ejemplo: un límite de $1,000', bar: [[30, 'azure'], [70, 'sky']], amounts: [['Saldo', '$300'], ['Límite', '$1,000'], ['Utilización', '30%']] },
        { t: 'card', k: 'insight', x: 'Una guía muy citada es mantener la utilización por debajo de aproximadamente 30%, y más baja todavía es mejor.' },
        { t: 'h2', x: 'Cuándo se reporta' },
        { t: 'p', x: 'Los emisores de tarjetas suelen reportar tu saldo una vez al mes, a menudo en la fecha de tu estado de cuenta. Eso significa que puedes pagar parte del saldo antes de que cierre el estado de cuenta y mostrar una utilización más baja, aunque pagues el resto después.' },
        { t: 'h2', x: 'Formas de reducirla' },
        { t: 'p', x: 'Paga saldos, paga más de una vez al mes o pide un límite de crédito más alto manteniendo tu gasto igual. No cierres tarjetas antiguas, porque eso reduce tu crédito total disponible y puede subir tu utilización.' },
        { t: 'card', k: 'mistake', x: 'Llevar una tarjeta al máximo y pagarla a fin de mes. El puntaje puede calcularse mientras el saldo está alto.' },
        { t: 'card', k: 'try', x: 'Divide el saldo de cada tarjeta entre su límite. Anota las que pasan del 30%.' }
      ],
      glossary: [
        ['Utilización del crédito', 'La parte de tu crédito disponible que estás usando.'],
        ['Fecha del estado de cuenta', 'El día en que cierra tu ciclo de facturación y se registra tu saldo.'],
        ['Límite de crédito', 'Lo máximo que puedes pedir prestado en una tarjeta.']
      ],
      faq: [
        ['¿Es mejor una utilización de cero?', 'Baja es buena, y algo de uso está bien. Tener una tarjeta que nunca usas puede dejarte con poca actividad que reportar.'],
        ['¿La utilización tiene memoria?', 'Suele basarse en saldos recientes, así que puede mejorar rápido cuando tus saldos bajan.']
      ],
      quiz: [
        { p: 'Debes $200 con un límite de $1,000. ¿Cuál es tu utilización?', o: ['2%', '10%', '20%', '200%'], a: 2, why: '$200 divididos entre $1,000 es 20%.' },
        { p: '¿Qué acción puede subir tu utilización?', o: ['Pagar parte de un saldo', 'Cerrar una tarjeta antigua', 'Pagar a principios de mes', 'Pedir un límite más alto'], a: 1, why: 'Cerrar una tarjeta reduce tu crédito total disponible.' },
        { p: 'Una guía común para la utilización es…', o: ['Por debajo de aproximadamente 30%', 'Exactamente 100%', 'Más de 80%', 'No importa'], a: 0, why: 'Mantenerla por debajo de 30% es una regla práctica común.' },
        { p: '¿Cómo se calcula la utilización del crédito?', o: ['Pagos divididos entre meses', 'Saldo dividido entre límite de crédito', 'Límite dividido entre ingresos', 'Saldo por APR'], a: 1, why: 'Divide tu saldo entre tu límite de crédito.' },
        { p: 'Un saldo de $500 con un límite de $2,000 es qué utilización?', o: ['10%', '20%', '25%', '40%'], a: 2, why: '$500 entre $2,000 es 25%.' },
        { p: '¿Qué pauta de utilización se cita comúnmente?', o: ['Más del 90%', 'Al menos 50%', 'Exactamente 100%', 'Menos de alrededor del 30%'], a: 3, why: 'Una pauta comúnmente citada es menos de alrededor del 30%, y menos es todavía mejor.' },
        { p: '¿Cuándo suelen reportar tu saldo los emisores?', o: ['Una vez al mes, a menudo en la fecha de tu estado de cuenta', 'Cada segundo', 'Una vez por década', 'Solo cuando solicitas crédito'], a: 0, why: 'Los emisores suelen reportar tu saldo una vez al mes, a menudo en la fecha de tu estado de cuenta.' },
        { p: '¿Cómo puedes mostrar menor utilización aunque pagues completo más tarde?', o: ['Solicitando más deuda', 'Cerrando la tarjeta', 'Saltándote la fecha de vencimiento', 'Pagando parte del saldo antes de que cierre el estado de cuenta'], a: 3, why: 'Puedes reducir tu saldo antes de que cierre el estado de cuenta.' },
        { p: '¿Por qué no cerrar tarjetas antiguas?', o: ['Es ilegal', 'Baja el crédito total disponible y puede subir la utilización', 'Elimina tu límite', 'Borra tu historial'], a: 1, why: 'Cerrar tarjetas antiguas reduce tu crédito total disponible y puede aumentar tu utilización.' },
        { p: '¿Por qué es un error llevar una tarjeta al límite y pagarla a fin de mes?', o: ['Baja tu límite', 'Sube tu APR', 'El puntaje puede calcularse mientras el saldo está alto', 'Cancela tu tarjeta'], a: 2, why: 'Si el puntaje se calcula con el saldo alto, la utilización se ve mal.' }
      ]
    },
    'debt-1': {
      title: 'Cómo funcionan los intereses',
      blocks: [
        { t: 'p', x: 'El interés es el precio de usar el dinero de otra persona. Cuando pides prestado, lo pagas. Cuando ahorras o inviertes, lo ganas. Entender cómo se calcula es el primer paso para que no trabaje en tu contra.' },
        { t: 'h2', x: 'Capital, tasa y tiempo' },
        { t: 'p', x: 'El <strong>capital</strong> es la cantidad que pediste prestada. La <strong>tasa de interés</strong> es el precio anual, expresado como porcentaje. Mientras más tardes en pagar, más intereses pagas en total.' },
        { t: 'example', title: 'Ejemplo: $5,000 prestados al 10% durante un año', amounts: [['Capital', '$5,000'], ['Interés del año', '$500'], ['Total a pagar', '$5,500']] },
        { t: 'h2', x: 'Interés simple vs. interés compuesto' },
        { t: 'p', x: 'El <strong>interés simple</strong> se cobra solo sobre el capital original. El <strong>interés compuesto</strong> se cobra sobre el capital más los intereses ya acumulados. Las tarjetas de crédito capitalizan, y por eso un saldo puede crecer aunque dejes de gastar.' },
        { t: 'card', k: 'insight', x: 'La capitalización te ayuda cuando ahorras y te perjudica cuando debes. Las mismas matemáticas funcionan en ambas direcciones.' },
        { t: 'h2', x: 'Por qué la tasa importa más' },
        { t: 'p', x: 'Unos puntos porcentuales suenan a poco, pero con los años se convierten en dinero real. Cuando tienes más de una deuda, la de la tasa más alta es la que más te cuesta cada mes.' },
        { t: 'card', k: 'mistake', x: 'Fijarte solo en el pago mensual. Un pago más bajo puede significar un préstamo más largo y muchos más intereses en total.' },
        { t: 'card', k: 'try', x: 'Haz una lista de cada deuda con su saldo y su tasa de interés. Encierra en un círculo la tasa más alta.' }
      ],
      glossary: [
        ['Capital', 'La cantidad original que pediste prestada.'],
        ['Tasa de interés', 'El costo anual de pedir prestado, como porcentaje.'],
        ['Interés simple', 'Interés que se cobra solo sobre el capital.'],
        ['Interés compuesto', 'Interés que se cobra sobre el capital y sobre los intereses ya agregados.']
      ],
      faq: [
        ['¿Es más barato un préstamo más largo?', 'Baja el pago mensual pero normalmente sube el total de intereses que pagas.'],
        ['¿Cuál es la diferencia entre tasa de interés y APR?', 'El APR incluye la tasa de interés más ciertos cargos, así que refleja mejor el costo anual real.']
      ],
      quiz: [
        { p: '¿Qué es el capital?', o: ['Los intereses que pagas', 'La cantidad que pediste prestada originalmente', 'El pago mensual', 'Tu límite de crédito'], a: 1, why: 'El capital es la cantidad original prestada.' },
        { p: '¿Qué hace diferente al interés compuesto del simple?', o: ['Se cobra sobre intereses ya agregados', 'Siempre es más bajo', 'Solo se aplica a los ahorros', 'Es ilegal'], a: 0, why: 'La capitalización cobra intereses también sobre los intereses anteriores.' },
        { p: '¿Por qué un pago mensual más bajo puede costar más en total?', o: ['Termina el préstamo antes', 'El préstamo dura más, así que se acumulan más intereses', 'Los bancos agregan una multa', 'Baja tu puntaje de crédito'], a: 1, why: 'Un plazo más largo da más tiempo para que se acumulen los intereses.' },
        { p: 'El interés se describe mejor como:', o: ['Un regalo del banco', 'Un cargo de la cuenta de ahorros', 'El precio de usar el dinero de otra persona', 'Un tipo de impuesto'], a: 2, why: 'El interés es el precio de usar el dinero de otra persona. Lo pagas cuando pides prestado y lo ganas cuando ahorras o inviertes.' },
        { p: 'La tasa de interés suele mostrarse como:', o: ['Un puntaje de crédito', 'Una cantidad fija en dólares', 'Un porcentaje anual', 'Un cargo diario'], a: 2, why: 'La tasa de interés es el precio anual, mostrado como un porcentaje.' },
        { p: '$5,000 prestados al 10% por un año cuestan cuánto en intereses?', o: ['$50', '$250', '$500', '$5,000'], a: 2, why: 'El 10% de $5,000 son $500, así que el total a pagar es $5,500.' },
        { p: '¿Sobre qué cobra interés el interés compuesto?', o: ['Solo sobre el capital', 'Sobre nada', 'Solo sobre los pagos', 'Sobre el capital más los intereses ya acumulados'], a: 3, why: 'El interés compuesto se cobra sobre el capital más el interés que ya se ha acumulado.' },
        { p: '¿Por qué un saldo de tarjeta puede crecer aunque dejes de gastar?', o: ['El banco agrega cargos nuevos', 'Las tarjetas de crédito capitalizan', 'El APR se reinicia a diario', 'El límite sube'], a: 1, why: 'Las tarjetas de crédito capitalizan, por lo que se cobra interés sobre el interés.' },
        { p: 'La capitalización te ayuda cuando:', o: ['Nunca', 'Siempre', 'Debes, y te perjudica cuando ahorras', 'Ahorras, y te perjudica cuando debes'], a: 3, why: 'La misma matemática funciona en ambas direcciones.' },
        { p: 'Con varias deudas, ¿cuál te cuesta más cada mes?', o: ['La más antigua', 'La que tiene la tasa más alta', 'La que elegiste primero', 'La que tiene el saldo más bajo'], a: 1, why: 'Cuando tienes más de una deuda, la de tasa más alta es la que más te cuesta cada mes.' }
      ]
    },
    'debt-2': {
      title: 'Préstamos estudiantiles',
      blocks: [
        { t: 'p', x: 'Para muchos estudiantes, un préstamo es la deuda más grande que tendrán. Conocer lo básico antes de pedir prestado, y qué opciones tienes después, puede ahorrarte miles de dólares.' },
        { t: 'h2', x: 'Federales vs. privados' },
        { t: 'p', x: 'Los <strong>préstamos federales</strong> vienen del gobierno. Suelen tener tasas fijas y ofrecer protecciones como planes de pago y, en algunos casos, programas de condonación. Los <strong>préstamos privados</strong> vienen de bancos y prestamistas, y ofrecen menos protecciones. En general, usa primero los préstamos federales.' },
        { t: 'h2', x: 'El primer paso: llena el FAFSA' },
        { t: 'p', x: 'El FAFSA es el formulario gratuito que determina si calificas para ayuda federal, incluyendo becas y subsidios que nunca tienes que devolver. Siempre llénalo, aunque creas que no calificarás.' },
        { t: 'card', k: 'insight', x: 'Pide prestado solo lo que necesitas, no el máximo que te ofrecen. Cada dólar que pides prestado es un dólar que devuelves con intereses.' },
        { t: 'h2', x: 'El pago está cambiando' },
        { t: 'p', x: 'Las reglas federales de pago están cambiando. Para los préstamos hechos a partir del 1 de julio de 2026, los nuevos prestatarios eligen entre un <strong>Plan Estándar Escalonado</strong> de pago fijo y un plan basado en ingresos llamado <strong>Plan de Asistencia de Pago (RAP)</strong>. El RAP basa tu pago en tus ingresos, generalmente de alrededor de 1% a 10%, con un pago mensual mínimo pequeño. Los detalles pueden cambiar, así que consulta studentaid.gov para ver las reglas vigentes antes de pedir prestado.' },
        { t: 'example', title: 'Por qué existen los planes basados en ingresos', amounts: [['Un pago fijo', 'La misma cantidad cada mes'], ['Un pago basado en ingresos', 'Sube y baja con tu sueldo']] },
        { t: 'card', k: 'mistake', x: 'Ignorar tus préstamos después de graduarte. Conoce a tu administrador, tu saldo y tu primera fecha de pago.' },
        { t: 'card', k: 'try', x: 'Entra a studentaid.gov, o busca cómo funciona, y anota los tipos de préstamo y las tasas que tienes.' }
      ],
      glossary: [
        ['FAFSA', 'La Solicitud Gratuita de Ayuda Federal para Estudiantes.'],
        ['Préstamo federal', 'Un préstamo del gobierno de Estados Unidos con protecciones estándar.'],
        ['Administrador del préstamo', 'La empresa que cobra tus pagos y administra tu cuenta.'],
        ['Plan basado en ingresos', 'Un plan de pago en el que tu cuota depende de tus ingresos.']
      ],
      faq: [
        ['¿Debo elegir préstamos federales o privados?', 'Primero los federales. Tienen más protecciones y opciones de pago que la mayoría de los privados.'],
        ['¿Dónde encuentro las reglas vigentes?', 'La fuente oficial es studentaid.gov, ya que las reglas de pago están cambiando.']
      ],
      quiz: [
        { p: '¿Qué tipo de préstamo suele tener más protecciones?', o: ['Los privados', 'Los federales', 'Los adelantos de tarjeta de crédito', 'Los préstamos de día de pago'], a: 1, why: 'Los préstamos federales vienen con planes de pago y otras protecciones.' },
        { p: '¿Qué determina el FAFSA?', o: ['Tu puntaje de crédito', 'Si calificas para ayuda federal', 'Tu tramo de impuestos', 'Tu carrera'], a: 1, why: 'Es el formulario que decide si calificas para ayuda federal.' },
        { p: '¿Cuál es un buen hábito al pedir prestado?', o: ['Pedir el máximo que ofrecen', 'Pedir solo lo que necesitas', 'Pedir extra para invertir', 'Ignorar los intereses'], a: 1, why: 'Cada dólar prestado debe devolverse con intereses.' },
        { p: '¿Qué préstamos suelen tener tasas fijas y protecciones de pago?', o: ['Los préstamos privados', 'Los préstamos de día de pago', 'El crédito de tiendas', 'Los préstamos federales'], a: 3, why: 'Los préstamos federales suelen tener tasas fijas y protecciones como planes de pago.' },
        { p: '¿Quién emite los préstamos estudiantiles privados?', o: ['El gobierno', 'El IRS', 'Solo las universidades', 'Bancos y prestamistas'], a: 3, why: 'Los préstamos privados vienen de bancos y prestamistas y ofrecen menos protecciones.' },
        { p: '¿Qué beneficio tiene completar la FAFSA?', o: ['Agrega intereses', 'Puede abrir la puerta a becas y subvenciones que no devuelves', 'Baja tu puntaje de crédito', 'Garantiza un préstamo'], a: 1, why: 'La FAFSA determina la elegibilidad para ayuda federal, incluidas subvenciones que nunca se devuelven.' },
        { p: '¿Debes completar la FAFSA si crees que no calificarás?', o: ['Solo si eres rico', 'No', 'Solo en diciembre', 'Sí, siempre'], a: 3, why: 'Complétala siempre, aunque creas que no calificarás.' },
        { p: '¿Por qué pedir prestado solo lo que necesitas?', o: ['Baja tu puntaje', 'Cada dólar prestado se devuelve con intereses', 'Los bancos rechazan cantidades grandes', 'Es ilegal pedir el máximo'], a: 1, why: 'Cada dólar que pides prestado es un dólar que devuelves con intereses.' },
        { p: '¿En qué basa el RAP tu pago?', o: ['En tu edad', 'En tu escuela', 'En tu promedio de notas', 'En tus ingresos'], a: 3, why: 'El Plan de Asistencia de Pago (RAP) basa tu pago en tus ingresos, generalmente entre el 1% y el 10%.' },
        { p: '¿Cuál es un buen primer paso al graduarte?', o: ['Conocer tu administrador, saldo y primera fecha de pago', 'Esperar una carta', 'Cerrar tu banco', 'Ignorar los préstamos'], a: 0, why: 'Ignorar tus préstamos después de graduarte es un error. Conoce tu administrador, tu saldo y tu primera fecha de pago.' }
      ]
    },
    'debt-3': {
      title: 'Avalancha vs. bola de nieve',
      blocks: [
        { t: 'p', x: 'Si debes dinero en varias cuentas, el orden en que las pagas importa. Dos estrategias populares funcionan bien, y la mejor depende de si necesitas las matemáticas o la motivación.' },
        { t: 'h2', x: 'Paso 0: paga el mínimo de todas' },
        { t: 'p', x: 'Ambos métodos empiezan igual. Paga el mínimo de cada deuda para que nada se atrase. Luego pon cada dólar extra en una deuda objetivo.' },
        { t: 'h2', x: 'La avalancha' },
        { t: 'p', x: 'Ataca primero la deuda con la <strong>tasa de interés más alta</strong>. Es la que menos intereses te cuesta en total, así que en papel es el método más barato.' },
        { t: 'h2', x: 'La bola de nieve' },
        { t: 'p', x: 'Ataca primero la deuda con el <strong>saldo más pequeño</strong>. Puede que pagues un poco más de intereses, pero eliminas cuentas rápido, y cada triunfo te mantiene motivado.' },
        { t: 'example', title: 'Ejemplo: tres deudas', amounts: [['Tarjeta A: $300 al 18%', 'La bola de nieve empieza aquí'], ['Tarjeta B: $2,000 al 24%', 'La avalancha empieza aquí'], ['Préstamo C: $4,000 al 6%', 'Último en ambas']] },
        { t: 'card', k: 'insight', x: 'El mejor método es el que de verdad vas a terminar. Un plan que sigues vale más que un plan perfecto que abandonas.' },
        { t: 'card', k: 'mistake', x: 'Saltarte los pagos mínimos de las otras deudas mientras persigues una sola. Los cargos por pagos atrasados y el daño al crédito pueden anular tu progreso.' },
        { t: 'card', k: 'try', x: 'Escribe tus deudas en una lista. Marca la tasa más alta y el saldo más pequeño, y elige qué método te conviene.' }
      ],
      glossary: [
        ['Método avalancha', 'Pagar extra primero la deuda con el interés más alto.'],
        ['Método bola de nieve', 'Pagar extra primero el saldo más pequeño.'],
        ['Pago mínimo', 'El pago más pequeño exigido en una deuda.']
      ],
      faq: [
        ['¿Qué método ahorra más dinero?', 'La avalancha, porque reduce primero la deuda más cara.'],
        ['¿Cuál es más fácil de mantener?', 'Para mucha gente, la bola de nieve, porque los triunfos rápidos dan impulso.']
      ],
      quiz: [
        { p: '¿Qué deuda ataca primero el método avalancha?', o: ['La de saldo más pequeño', 'La de tasa de interés más alta', 'La deuda más nueva', 'La de tasa más baja'], a: 1, why: 'Primero la tasa más alta reduce al mínimo el total de intereses.' },
        { p: '¿Qué deuda ataca primero el método bola de nieve?', o: ['La de saldo más pequeño', 'La de tasa más alta', 'La deuda más antigua', 'La de saldo más grande'], a: 0, why: 'El saldo más pequeño primero crea triunfos rápidos.' },
        { p: '¿Qué debes hacer con las deudas que no son tu objetivo?', o: ['Dejar de pagarlas', 'Pagar al menos el mínimo', 'Pagar el doble', 'Cerrar las cuentas'], a: 1, why: 'Los mínimos mantienen las cuentas al día.' },
        { p: '¿Qué hacen primero ambas estrategias?', o: ['Dejan de pagar todas menos una', 'Cierran cada cuenta', 'Piden más prestado', 'Pagan el mínimo de cada deuda'], a: 3, why: 'Ambas empiezan pagando el mínimo de cada deuda para que nada se atrase.' },
        { p: '¿Qué método es el más barato en papel?', o: ['Bola de nieve', 'Avalancha', 'Saltarse pagos', 'Ninguno'], a: 1, why: 'La avalancha ataca la tasa más alta y cuesta menos interés en total.' },
        { p: '¿Por qué elegir la bola de nieve?', o: ['Ignora los saldos', 'Liquidas cuentas rápido y cada logro te mantiene motivado', 'Elimina el interés', 'Cuesta menos interés'], a: 1, why: 'Puede que pagues un poco más de interés, pero los logros rápidos te mantienen motivado.' },
        { p: 'En el ejemplo, ¿qué deuda ataca primero la avalancha?', o: ['Préstamo C: $4,000 al 6%', 'Tarjeta A: $300 al 18%', 'Tarjeta B: $2,000 al 24%', 'Ninguna'], a: 2, why: 'La Tarjeta B tiene la tasa más alta, así que la avalancha empieza ahí.' },
        { p: 'En el ejemplo, ¿qué deuda ataca primero la bola de nieve?', o: ['Préstamo C: $4,000 al 6%', 'Tarjeta B: $2,000 al 24%', 'Ninguna', 'Tarjeta A: $300 al 18%'], a: 3, why: 'La Tarjeta A tiene el saldo más pequeño, así que la bola de nieve empieza ahí.' },
        { p: '¿Cuál es el mejor método en general?', o: ['Siempre la bola de nieve', 'El que de verdad vas a terminar', 'El que elijan los bancos', 'Siempre la avalancha'], a: 1, why: 'Un plan que sigues vale más que uno perfecto que abandonas.' },
        { p: '¿Por qué es un error saltarse los mínimos de las otras deudas?', o: ['Baja tu saldo', 'Sube tu límite', 'Los cargos por mora y el daño al crédito pueden anular tu progreso', 'Es obligatorio'], a: 2, why: 'Los cargos por mora y el daño al crédito pueden anular tu progreso.' }
      ]
    },
    'debt-4': {
      title: 'Deuda buena vs. deuda mala',
      blocks: [
        { t: 'p', x: 'La gente suele decir que cierta deuda es buena y otra mala. La verdad es más útil: la deuda es una herramienta, y la pregunta es si aquello por lo que pides prestado probablemente valdrá más de lo que cuesta.' },
        { t: 'h2', x: 'Deuda que puede rendir' },
        { t: 'p', x: 'Pedir prestado puede tener sentido cuando construye algo duradero o que aumenta de valor, como una educación razonable, una casa que puedas pagar o una herramienta que te permita ganar más. Incluso entonces, el costo debe ser manejable.' },
        { t: 'h2', x: 'Deuda que normalmente no rinde' },
        { t: 'p', x: 'Pedir prestado con una tasa alta para cosas que pierden valor o se gastan, como los gastos diarios, las vacaciones o las compras por impulso, suele costarte más de lo que te da. Los saldos de tarjetas de crédito son el ejemplo más común.' },
        { t: 'example', title: 'Dos preguntas antes de pedir prestado', amounts: [['¿Valdrá más de lo que cuesta?', 'Prueba de valor'], ['¿Puedo pagar la cuota con comodidad?', 'Prueba de presupuesto']] },
        { t: 'card', k: 'insight', x: 'La tasa de interés es un buen atajo. Mientras más alta, más tiene que rendirte lo que compraste para que salgas ganando.' },
        { t: 'card', k: 'mistake', x: 'Suponer que la deuda “buena” siempre es segura. Un préstamo para algo valioso aún puede ser demasiado grande para tus ingresos.' },
        { t: 'card', k: 'try', x: 'Mira una deuda que tengas o estés considerando. Hazte las dos preguntas de arriba y anota tu respuesta sincera.' }
      ],
      glossary: [
        ['Activo', 'Algo que posees y que tiene valor.'],
        ['Capacidad de pago', 'Si puedes hacer los pagos sin que te agobien.'],
        ['Relación deuda-ingresos', 'La parte de tus ingresos que se va en pagos de deudas.']
      ],
      faq: [
        ['¿Alguna deuda es realmente buena?', 'La deuda puede ser útil cuando construye valor duradero a un costo manejable. Nunca es gratis, así que debe elegirse con cuidado.'],
        ['¿Un préstamo de carro es deuda buena o mala?', 'Un carro pierde valor, pero quizá lo necesites para trabajar. Mantén el precio y el pago modestos.']
      ],
      quiz: [
        { p: '¿Cuál es una buena prueba antes de pedir prestado?', o: ['¿Valdrá más de lo que cuesta y puedo pagarlo?', '¿Lo hace todo el mundo?', '¿Es amable el prestamista?', '¿Es convincente el anuncio?'], a: 0, why: 'El valor y la capacidad de pago son las dos revisiones clave.' },
        { p: '¿Qué deuda suele ser la más difícil de justificar?', o: ['Un préstamo manejable para educación útil', 'Un saldo de tarjeta con tasa alta para compras por impulso', 'Un préstamo hipotecario razonable', 'Un préstamo pequeño para equipo de trabajo'], a: 1, why: 'Pedir prestado con tasa alta para cosas que pierden valor rara vez rinde.' },
        { p: '¿Puede la deuda “buena” seguir siendo un problema?', o: ['Nunca', 'Sí, si los pagos son demasiado grandes para tus ingresos', 'Solo para negocios', 'Solo con prestamistas privados'], a: 1, why: 'Incluso un préstamo valioso debe caber en tu presupuesto.' },
        { p: 'La deuda se ve mejor como:', o: ['Siempre buena', 'Una falla moral', 'Siempre mala', 'Una herramienta cuyo valor depende de lo que compra'], a: 3, why: 'La deuda es una herramienta, y la pregunta es si lo que compras probablemente valga más de lo que cuesta.' },
        { p: '¿Qué préstamo puede tener sentido?', o: ['Gastos del día a día', 'Una educación razonable', 'Unas vacaciones con tarjeta', 'Compras impulsivas'], a: 1, why: 'Pedir prestado puede tener sentido para cosas que construyen o ganan valor, como una educación razonable o una casa que puedes pagar.' },
        { p: '¿Qué deuda suele costar más de lo que da?', o: ['Un préstamo para una herramienta que te hace ganar más', 'Deuda de tasa alta para cosas que se consumen', 'Un préstamo manejable para una casa', 'Una educación razonable'], a: 1, why: 'Pedir prestado a tasa alta para cosas que pierden valor o se consumen suele costar más de lo que da.' },
        { p: '¿Qué es la "prueba de valor"?', o: ['¿Valdrá esto más de lo que cuesta?', '¿Puedo pagar la cuota cómodamente?', '¿Mi amigo tiene uno?', '¿Está en oferta?'], a: 0, why: 'La prueba de valor pregunta si valdrá más de lo que cuesta.' },
        { p: '¿Qué es la "prueba del presupuesto"?', o: ['¿Valdrá esto más de lo que cuesta?', '¿Puedo pagar la cuota cómodamente?', '¿Tiene logotipo?', '¿Es popular?'], a: 1, why: 'La prueba del presupuesto pregunta si puedes pagar la cuota cómodamente.' },
        { p: 'Cuanto más alta es la tasa de interés:', o: ['Más fácil es ganar', 'Menos importa', 'Más tiene que rendir lo que compraste para que salgas ganando', 'Más baja es tu cuota'], a: 2, why: 'La tasa de interés es un buen atajo. Cuanto más alta, más tiene que rendir lo que compraste.' },
        { p: '¿Por qué la deuda "buena" puede seguir siendo riesgosa?', o: ['Se cancela sola', 'Siempre es gratis', 'El préstamo puede ser demasiado grande para tus ingresos', 'Nunca tiene pagos'], a: 2, why: 'Un préstamo para algo valioso aún puede ser demasiado grande para tus ingresos.' }
      ]
    },
    'debt-5': {
      title: 'Compra ahora, paga después',
      blocks: [
        { t: 'p', x: 'Compra ahora, paga después, conocido como <strong>BNPL</strong> por sus siglas en inglés, te permite dividir una compra en pagos más pequeños. Aparece al pagar en línea y en tiendas, y puede parecer una forma más amable de pagar. Sigue siendo un préstamo, y funciona mejor cuando lo tratas como tal.' },
        { t: 'h2', x: 'Cómo funciona' },
        { t: 'p', x: 'Un plan común divide el precio en cuatro pagos iguales. Pagas el primero al comprar, y los demás se cobran cada dos semanas. Muchos planes cortos no cobran interés si pagas a tiempo. Los planes más largos para compras grandes pueden cobrar interés, a veces con tasas cercanas a las de una tarjeta de crédito.' },
        { t: 'example', title: 'Ejemplo: unos zapatos de $120 en cuatro pagos', amounts: [['Al comprar', '$30'], ['Dos semanas después', '$30'], ['Cuatro semanas después', '$30'], ['Seis semanas después', '$30']] },
        { t: 'card', k: 'insight', x: 'Un pago en el futuro sigue siendo un pago. Pon cada fecha de vencimiento en tu calendario el mismo día que compras.' },
        { t: 'h2', x: 'Dónde se meten en problemas las personas' },
        { t: 'p', x: 'El riesgo pocas veces es un solo plan. Son varios a la vez. Cuatro planes pequeños de cuatro tiendas pueden sumar muchos pagos cada mes, y es fácil perderles la pista. Un pago atrasado puede significar cargos por mora, y cuando el pago se toma de tu cuenta de cheques, un saldo vacío puede significar además cargos por sobregiro.' },
        { t: 'p', x: 'Algunos proveedores reportan a las agencias de crédito, y las reglas todavía están cambiando, así que un pago atrasado de BNPL puede afectar tu crédito aunque el plan se haya sentido pequeño. Las devoluciones también pueden confundir: quizás debas el siguiente pago hasta que la tienda procese tu reembolso.' },
        { t: 'card', k: 'mistake', x: 'Usar BNPL para pagar algo que no podrías pagar de otra forma. Si el precio total no cabe en tu presupuesto, dividirlo no cambia eso.' },
        { t: 'h2', x: 'Una prueba sencilla' },
        { t: 'p', x: 'Antes de elegir BNPL, hazte tres preguntas. ¿Compraría esto si tuviera que pagar el precio completo hoy? ¿Los pagos caben en mi presupuesto sin tocar mis ahorros? ¿Conozco el costo total, con intereses y cargos? Si alguna respuesta es no, espera.' },
        { t: 'card', k: 'try', x: 'Anota cada plan de BNPL que tengas, con la próxima fecha de pago y el monto. Si no tienes ninguno, decide ahora cuál será tu regla.' }
      ],
      glossary: [
        ['BNPL', 'Compra ahora, paga después. Una forma de dividir una compra en pagos más pequeños a lo largo del tiempo.'],
        ['Cuota', 'Uno de los pagos iguales en que se divide una compra.'],
        ['Cargo por mora', 'Un cargo que se suma cuando un pago llega después de su fecha de vencimiento.']
      ],
      faq: [
        ['¿Es mejor el BNPL que una tarjeta de crédito?', 'Depende. Un plan corto sin interés puede costar menos que mantener un saldo en la tarjeta. Pero una tarjeta que pagas completa cada mes no cuesta nada, y el BNPL hace más fácil acumular muchos pagos pequeños.'],
        ['¿El BNPL siempre evita el interés?', 'No. Muchos planes cortos no tienen interés si pagas a tiempo, pero los planes más largos pueden cobrarlo. Revisa el costo total antes de aceptar.']
      ],
      quiz: [
        { p: '¿Qué te permite hacer el BNPL?', o: ['Abrir una cuenta de ahorros', 'No pagar nunca', 'Subir tu puntaje de crédito', 'Dividir una compra en pagos más pequeños'], a: 3, why: 'Compra ahora, paga después divide una compra en pagos más pequeños a lo largo del tiempo. Sigue siendo un préstamo.' },
        { p: '¿Cuál es un plan corto común de BNPL?', o: ['Un solo pago en diez años', 'Cuatro pagos iguales, con el primero al comprar', 'Ningún pago', 'Veinte pagos de $1'], a: 1, why: 'Un plan común divide el precio en cuatro pagos iguales, uno al comprar y los demás cada dos semanas.' },
        { p: 'Una compra de $120 se divide en cuatro pagos iguales. ¿Cuánto es cada uno?', o: ['$24', '$40', '$120', '$30'], a: 3, why: '$120 entre 4 son $30.' },
        { p: '¿Cuándo muchos planes cortos de BNPL no cobran interés?', o: ['Si pagas a tiempo', 'Solo a mayores de 40 años', 'Nunca', 'Solo los fines de semana'], a: 0, why: 'Muchos planes cortos no cobran interés si pagas a tiempo, pero los planes más largos pueden cobrarlo.' },
        { p: '¿Cuál es el mayor riesgo del BNPL?', o: ['Leer los términos', 'Tener varios planes a la vez y perderles la pista', 'Pagar a tiempo', 'Tener un solo plan pequeño'], a: 1, why: 'Varios planes a la vez pueden sumar muchos pagos cada mes que son fáciles de olvidar.' },
        { p: 'Un pago de BNPL se toma de tu cuenta de cheques con saldo vacío. ¿Qué puede pasar además del pago atrasado?', o: ['Un bono', 'Un puntaje más alto', 'Un precio más bajo', 'Cargos por sobregiro'], a: 3, why: 'Un saldo vacío puede significar cargos por sobregiro además de cualquier cargo por mora.' },
        { p: '¿Por qué un pago atrasado de BNPL puede importar para tu crédito?', o: ['Cancela tu deuda', 'Las agencias de crédito nunca lo ven', 'Siempre sube tu puntaje', 'Algunos proveedores reportan a las agencias de crédito'], a: 3, why: 'Algunos proveedores reportan a las agencias de crédito, y las reglas todavía están cambiando.' },
        { p: 'Devuelves un artículo comprado con BNPL. ¿Qué puede seguir siendo cierto?', o: ['Nunca vuelves a deber nada', 'Quizás debas el siguiente pago hasta que se procese el reembolso', 'La tienda te paga el doble', 'El plan se renueva solo'], a: 1, why: 'Las devoluciones pueden confundir, porque quizás debas el siguiente pago hasta que la tienda procese tu reembolso.' },
        { p: '¿Cuál es una de las tres preguntas antes de usar BNPL?', o: ['¿Está en oferta?', '¿Compraría esto si tuviera que pagar el precio completo hoy?', '¿Lo usa mi amigo?', '¿Se ve bonito el logotipo?'], a: 1, why: 'Si no lo comprarías a precio completo hoy, dividir el precio no lo hará asequible.' },
        { p: '¿Qué cambia dividir el precio de algo que no puedes pagar?', o: ['Lo hace gratis', 'Lo hace asequible', 'Nada, sigue sin caber en tu presupuesto', 'Elimina la deuda'], a: 2, why: 'Dividir el precio no cambia si el precio completo cabe en tu presupuesto.' }
      ]
    },
    'taxes-1': {
      title: 'Cómo leer un cheque de pago',
      blocks: [
        { t: 'p', x: 'Tu primer cheque de pago suele ser una sorpresa: la cantidad es menor de lo que esperabas. Aprender a leer un talón de pago explica adónde fue la diferencia y te ayuda a detectar errores.' },
        { t: 'h2', x: 'Bruto vs. neto' },
        { t: 'p', x: 'El <strong>pago bruto</strong> es lo que ganas antes de que se descuente nada. El <strong>pago neto</strong> es lo que llega a tu cuenta bancaria, también llamado pago a casa. La diferencia entre los dos son las deducciones.' },
        { t: 'h2', x: 'Qué se descuenta' },
        { t: 'p', x: 'El impuesto federal sobre los ingresos y, a menudo, impuestos estatales y locales, según dónde vivas. Los impuestos de <strong>FICA</strong>, que financian el Seguro Social y Medicare. Además, los beneficios que elegiste, como seguro médico o aportes de jubilación.' },
        { t: 'example', title: 'Ejemplo: un cheque de $1,000 brutos (ilustrativo)', amounts: [['Pago bruto', '$1,000'], ['Impuesto federal sobre ingresos', '$90'], ['Seguro Social y Medicare', '$77'], ['Impuesto estatal', '$30'], ['Pago neto', '$803']] },
        { t: 'card', k: 'insight', x: 'Los impuestos se retienen de cada cheque como un adelanto de lo que deberás en el año. Al presentar tu declaración, se saldan las diferencias.' },
        { t: 'card', k: 'mistake', x: 'Hacer tu presupuesto con tu pago bruto. Planea siempre con tu pago neto, porque es lo que realmente puedes gastar.' },
        { t: 'card', k: 'try', x: 'Busca un talón de pago, o uno de muestra en línea, y relaciona cada renglón con una de las categorías de arriba.' }
      ],
      glossary: [
        ['Pago bruto', 'Tus ingresos antes de cualquier deducción.'],
        ['Pago neto', 'La cantidad que te llevas a casa después de las deducciones.'],
        ['FICA', 'Impuestos de nómina que financian el Seguro Social y Medicare.'],
        ['Retención', 'Impuesto que se descuenta de cada cheque y se envía al gobierno por ti.']
      ],
      faq: [
        ['¿Por qué mi pago a casa es menor de lo que calculé?', 'Porque los impuestos y los costos de beneficios se descuentan antes del depósito. Haz siempre tu presupuesto con el pago neto.'],
        ['¿FICA es lo mismo que el impuesto sobre los ingresos?', 'No. FICA financia el Seguro Social y Medicare, y es aparte del impuesto federal sobre los ingresos.']
      ],
      quiz: [
        { p: '¿Qué es el pago neto?', o: ['Ingresos antes de deducciones', 'El pago a casa después de deducciones', 'Tu salario anual', 'Tu reembolso de impuestos'], a: 1, why: 'El pago neto es lo que realmente llega a tu cuenta.' },
        { p: '¿Qué financia FICA?', o: ['Las carreteras', 'El Seguro Social y Medicare', 'Los préstamos estudiantiles', 'Los puntajes de crédito'], a: 1, why: 'Los impuestos de FICA sostienen el Seguro Social y Medicare.' },
        { p: '¿Con qué debes hacer tu presupuesto?', o: ['El pago bruto', 'El pago neto', 'Tu cheque más alto', 'Tu reembolso de impuestos'], a: 1, why: 'El pago neto es el dinero que realmente puedes gastar.' },
        { p: '¿Qué es el pago bruto?', o: ['Solo tu bono', 'Lo que llega a tu cuenta bancaria', 'Lo que ganas antes de que se descuente algo', 'Tu factura anual de impuestos'], a: 2, why: 'El pago bruto es lo que ganas antes de que se descuente algo.' },
        { p: 'La diferencia entre el pago bruto y el pago neto se compone de:', o: ['Reembolsos', 'Intereses', 'Deducciones', 'Bonos'], a: 2, why: 'La diferencia entre el pago bruto y el neto son las deducciones.' },
        { p: 'Un cheque bruto de $1,000 tiene $90 de impuesto federal, $77 de FICA y $30 estatal. ¿Cuál es el pago neto?', o: ['$803', '$697', '$893', '$900'], a: 0, why: '$1,000 menos $90, $77 y $30 son $803.' },
        { p: '¿Cuál de estos puede descontarse de tu cheque?', o: ['Las primas del seguro médico que elegiste', 'Tu plan de teléfono', 'Tu alquiler automáticamente', 'Tu cuenta de víveres'], a: 0, why: 'Los beneficios que elegiste, como el seguro médico o aportes al retiro, pueden descontarse.' },
        { p: '¿Por qué se retienen impuestos de cada cheque?', o: ['Para pagar tus facturas', 'Para bajar tu salario', 'Como un adelanto de lo que deberás en el año', 'Como un bono'], a: 2, why: 'Los impuestos se retienen como adelanto de lo que deberás durante el año, y se ajustan al declarar.' },
        { p: '¿Con qué pago debes planear tu presupuesto?', o: ['El pago bruto', 'Tu cheque más alto', 'El pago neto', 'El pago del próximo año'], a: 2, why: 'Planifica siempre con tu pago neto, porque es lo que realmente puedes gastar.' },
        { p: '¿Cuál es una buena forma de aprender a leer un talón de pago?', o: ['Relacionar cada línea con una categoría: pago, impuestos, beneficios', 'Mirar solo la fecha', 'Tirarlo', 'Ignorarlo'], a: 0, why: 'Relacionar cada línea con una categoría explica a dónde fue la diferencia.' }
      ]
    },
    'taxes-2': {
      title: 'W-2, W-4 y la declaración',
      blocks: [
        { t: 'p', x: 'Los papeles de impuestos parecen intimidantes, pero solo hay unos pocos formularios que verás como empleado. Saber qué hace cada uno hace que declarar sea mucho menos estresante.' },
        { t: 'h2', x: 'El W-4: lo que le dices a tu empleador' },
        { t: 'p', x: 'Cuando empiezas un trabajo, llenas un <strong>W-4</strong>. Le dice a tu empleador cuánto impuesto debe retener de cada cheque. Si lo llenas mal, podrías deber dinero o recibir un reembolso muy grande.' },
        { t: 'h2', x: 'El W-2: lo que tu empleador te dice' },
        { t: 'p', x: 'A fines de enero, tu empleador te envía un <strong>W-2</strong>. Informa lo que ganaste y lo que se retuvo durante el año anterior. Lo usas cuando presentas tu declaración.' },
        { t: 'h2', x: 'Presentar la declaración' },
        { t: 'p', x: 'La mayoría presenta su declaración a mediados de abril. Compara lo que se retuvo con lo que realmente debes. Si se retuvo demasiado, recibes un <strong>reembolso</strong>. Si se retuvo muy poco, pagas la diferencia.' },
        { t: 'example', title: 'Reembolso o saldo a pagar', amounts: [['Retenido durante el año', '$3,000'], ['Impuesto que debes', '$2,600'], ['Reembolso', '$400']] },
        { t: 'card', k: 'insight', x: 'Un reembolso grande no es un regalo. Significa que le prestaste tu propio dinero al gobierno todo el año, sin intereses.' },
        { t: 'h2', x: 'Dónde presentarla' },
        { t: 'p', x: 'Mucha gente declara gratis con IRS Free File, o con programas gratuitos de ayuda comunitaria, que a menudo están abiertos a estudiantes y personas de ingresos bajos. Usa solo fuentes oficiales y de confianza.' },
        { t: 'card', k: 'mistake', x: 'Tirar tus formularios de impuestos. Guarda tu W-2 y tu declaración presentada en un lugar seguro durante al menos unos años.' },
        { t: 'card', k: 'try', x: 'Busca cómo luce un W-4 en irs.gov y lee cada sección.' }
      ],
      glossary: [
        ['W-4', 'El formulario que le das a tu empleador para fijar cuánto impuesto se retiene.'],
        ['W-2', 'El formulario que tu empleador te envía con tu pago anual y lo retenido.'],
        ['Declaración de impuestos', 'El formulario que presentas para informar ingresos y saldar lo que debes.'],
        ['Reembolso', 'Dinero que se te devuelve cuando se retuvo más impuesto del que debías.']
      ],
      faq: [
        ['¿Tengo que declarar si gano muy poco?', 'Depende de tus ingresos y de tu situación, así que consulta la guía del IRS. Aun así, quizá te convenga declarar para reclamar un reembolso.'],
        ['¿Es bueno un reembolso grande?', 'Significa que se retuvo demasiado. Mucha gente prefiere ajustar su W-4 para quedarse con más de cada cheque.']
      ],
      quiz: [
        { p: '¿Qué formulario le dice a tu empleador cuánto impuesto retener?', o: ['W-2', 'W-4', '1040', 'FAFSA'], a: 1, why: 'El W-4 fija tu retención.' },
        { p: '¿Qué informa un W-2?', o: ['Tu puntaje de crédito', 'Tus ingresos del año y lo retenido', 'Tus préstamos', 'Tus ahorros'], a: 1, why: 'Los empleadores lo envían después de que termina el año.' },
        { p: 'Un reembolso grande normalmente significa que…', o: ['El gobierno te hizo un regalo', 'Se retuvo demasiado impuesto durante el año', 'Debes más', 'Tu declaración fue rechazada'], a: 1, why: 'Un reembolso es tu propio dinero que vuelve.' },
        { p: '¿Cuándo llenas un W-4?', o: ['Cuando presentas impuestos', 'Cuando dejas un trabajo', 'En diciembre', 'Cuando empiezas un trabajo'], a: 3, why: 'Cuando empiezas un trabajo, llenas un W-4.' },
        { p: '¿Qué puede pasar si el W-4 se llena mal?', o: ['Nunca pagas impuestos', 'Nada', 'Podrías deber dinero o recibir un reembolso grande', 'Se cancela tu trabajo'], a: 2, why: 'Un W-4 incorrecto podría hacer que debas dinero o recibas un reembolso grande.' },
        { p: '¿Para cuándo te envía tu empleador el W-2?', o: ['Nunca llega', 'A fines de junio', 'Para Navidad', 'A fines de enero'], a: 3, why: 'A fines de enero, tu empleador te envía un W-2.' },
        { p: '¿Qué informa un W-2?', o: ['Tu saldo bancario', 'Tu puntaje de crédito', 'Lo que ganaste y lo que se retuvo el año anterior', 'Tu pago futuro'], a: 2, why: 'El W-2 informa los ingresos y las retenciones del año anterior.' },
        { p: 'Se retuvieron $3,000 y debes $2,600. ¿Qué pasa?', o: ['Debes $5,600', 'Recibes un reembolso de $400', 'Nada', 'Debes $400'], a: 1, why: 'Se retuvo de más, así que recibes de vuelta los $400 de diferencia.' },
        { p: 'Un reembolso grande suele significar:', o: ['Debes más', 'Le prestaste tu dinero al gobierno sin intereses', 'Pagaste muy poco', 'Ganaste un bono'], a: 1, why: 'Un reembolso grande no es un bono. Significa que le prestaste tu propio dinero al gobierno durante todo el año sin intereses.' },
        { p: '¿Dónde pueden presentar gratis muchas personas?', o: ['La cuenta de un amigo', 'IRS Free File o programas comunitarios gratuitos de ayuda', 'Un enlace al azar en un mensaje', 'Cualquier sitio que pide una tarifa por adelantado'], a: 1, why: 'Muchas personas presentan gratis con IRS Free File o programas comunitarios gratuitos. Usa solo fuentes confiables y oficiales.' }
      ]
    },
    'taxes-3': {
      title: 'Los tramos de impuestos, explicados',
      blocks: [
        { t: 'p', x: 'El mito más común sobre impuestos es que ganar más puede empujarte a un tramo donde te llevas menos dinero a casa. Así no funciona, y entender por qué te ahorrará algo de preocupación innecesaria.' },
        { t: 'h2', x: 'Tasas marginales de impuestos' },
        { t: 'p', x: 'Estados Unidos usa un sistema <strong>progresivo</strong> con tasas marginales. Tus ingresos se dividen en capas, y cada capa paga su propia tasa. Solo los dólares dentro de una capa más alta pagan la tasa más alta.' },
        { t: 'example', title: 'Un ejemplo simplificado con tres capas', amounts: [['Los primeros $10,000 al 10%', '$1,000'], ['Los siguientes $30,000 al 12%', '$3,600'], ['Los siguientes $10,000 al 22%', '$2,200'], ['Impuesto total sobre $50,000', '$6,800']] },
        { t: 'card', k: 'insight', x: 'Un aumento nunca puede reducir lo que te llevas a casa por culpa de los tramos. Solo los dólares extra pagan la tasa más alta.' },
        { t: 'h2', x: 'Tasa marginal vs. tasa efectiva' },
        { t: 'p', x: 'Tu <strong>tasa marginal</strong> es la tasa sobre tu último dólar. Tu <strong>tasa efectiva</strong> es tu impuesto total dividido entre tus ingresos totales, y siempre es más baja. En el ejemplo, $6,800 sobre $50,000 es una tasa efectiva de 13.6%.' },
        { t: 'p', x: 'Los límites reales de los tramos se ajustan cada año por inflación, así que consulta el sitio del IRS para ver los números vigentes.' },
        { t: 'card', k: 'mistake', x: 'Rechazar horas extra o un aumento por el tramo. Aun así te quedas con la mayor parte del dinero extra.' },
        { t: 'card', k: 'try', x: 'Busca los tramos de este año en irs.gov y recorre un ingreso inventado capa por capa.' }
      ],
      glossary: [
        ['Tramo de impuestos', 'Un rango de ingresos que paga una tasa específica.'],
        ['Tasa marginal', 'La tasa de impuesto sobre tu último dólar de ingreso.'],
        ['Tasa efectiva', 'Tu impuesto total dividido entre tus ingresos totales.'],
        ['Impuesto progresivo', 'Un sistema donde las capas de ingreso más altas pagan tasas más altas.']
      ],
      faq: [
        ['¿Puede un aumento bajar lo que me llevo a casa?', 'No. Solo los dólares extra pagan la tasa más alta.'],
        ['¿Por qué mi tasa efectiva es más baja que mi tramo?', 'Porque tus capas de ingreso más bajas pagan tasas más bajas.']
      ],
      quiz: [
        { p: 'En un sistema marginal, la tasa más alta se aplica a…', o: ['Todos tus ingresos', 'Solo los ingresos dentro del tramo más alto', 'Solo tus ahorros', 'Solo tu primer dólar'], a: 1, why: 'Cada capa de ingreso tiene su propia tasa.' },
        { p: 'Tu tasa efectiva es…', o: ['Siempre más alta que tu tasa marginal', 'El impuesto total dividido entre los ingresos totales', 'Igual que la tasa estatal', 'Fijada por tu empleador'], a: 1, why: 'Muestra qué parte de tus ingresos fue a impuestos en total.' },
        { p: '¿Debes rechazar un aumento para evitar un tramo más alto?', o: ['Sí', 'No, igual te quedas con la mayor parte del dinero extra', 'Solo en diciembre', 'Solo si estás casado'], a: 1, why: 'Los tramos más altos solo gravan los dólares adicionales.' },
        { p: '¿Es progresivo el sistema de impuestos sobre la renta de EE. UU.?', o: ['Solo para jubilados', 'No, hay una sola tasa para todos', 'Sí, con tasas marginales por capas', 'Solo para empresas'], a: 2, why: 'EE. UU. usa un sistema progresivo con tasas marginales, donde el ingreso se divide en capas.' },
        { p: 'En el ejemplo, ¿cuánto impuesto corresponde a los primeros $10,000 al 10%?', o: ['$1,000', '$600', '$10,000', '$100'], a: 0, why: 'El 10% de $10,000 son $1,000.' },
        { p: '¿Cuál es la tasa efectiva en el ejemplo ($6,800 sobre $50,000)?', o: ['6.8%', '13.6%', '22%', '10%'], a: 1, why: '$6,800 entre $50,000 es 13.6%.' },
        { p: 'La tasa marginal es la tasa sobre:', o: ['Tu último dólar', 'Tu reembolso', 'Tus ahorros', 'Tu primer dólar'], a: 0, why: 'Tu tasa marginal es la tasa sobre tu último dólar.' },
        { p: '¿Por qué la tasa efectiva siempre es menor que la marginal?', o: ['Es una estimación', 'Cuenta los reembolsos', 'Las capas más bajas se gravan con tasas más bajas', 'Ignora los impuestos'], a: 2, why: 'Tu ingreso se divide en capas, y las capas más bajas se gravan con tasas más bajas, lo que reduce el promedio.' },
        { p: 'Un aumento te lleva a un tramo más alto. ¿Qué pasa con tu pago neto?', o: ['Se duplica', 'Se queda igual', 'Baja', 'Sigue subiendo, porque solo los dólares extra se gravan más'], a: 3, why: 'Un aumento nunca puede reducir tu pago neto por culpa de los tramos.' },
        { p: '¿Cada cuánto se ajustan los umbrales de los tramos?', o: ['Solo cuando lo pides', 'Cada 50 años', 'Nunca', 'Cada año por inflación'], a: 3, why: 'Los umbrales se ajustan cada año por inflación, así que revisa el sitio del IRS para las cifras actuales.' }
      ]
    },
    'taxes-4': {
      title: 'Deducciones y créditos',
      blocks: [
        { t: 'p', x: 'Dos herramientas pueden bajar el impuesto que debes: deducciones y créditos. A menudo se confunden, pero funcionan distinto, y una es mucho más poderosa que la otra.' },
        { t: 'h2', x: 'Las deducciones bajan tu ingreso sujeto a impuestos' },
        { t: 'p', x: 'Una <strong>deducción</strong> reduce el ingreso sobre el que pagas impuestos. La mayoría de la gente toma la <strong>deducción estándar</strong>, una cantidad fija que depende de tu estado civil para efectos de impuestos. Para 2026, es de $16,100 para una persona soltera y de $32,200 para parejas casadas que declaran en conjunto.' },
        { t: 'example', title: 'Ejemplo: una deducción en acción (persona soltera, 2026)', amounts: [['Ingreso', '$40,000'], ['Deducción estándar', '$16,100'], ['Ingreso sujeto a impuestos', '$23,900']] },
        { t: 'h2', x: 'Los créditos bajan tu impuesto directamente' },
        { t: 'p', x: 'Un <strong>crédito fiscal</strong> reduce el impuesto que debes dólar por dólar. Un crédito de $500 reduce tu cuenta en $500. Por eso los créditos suelen valer más que las deducciones del mismo monto.' },
        { t: 'card', k: 'insight', x: 'Una deducción de $500 podría ahorrarte entre $50 y $120, según tu tramo. Un crédito de $500 te ahorra exactamente $500.' },
        { t: 'h2', x: 'Créditos que conviene conocer' },
        { t: 'p', x: 'Los créditos educativos, como el Crédito de Oportunidad Estadounidense, pueden ayudar con los costos universitarios. El Crédito Tributario por Ingreso del Trabajo ayuda a muchas personas de ingresos bajos y moderados. Se aplican reglas de elegibilidad, así que consulta la guía del IRS para saber si calificas.' },
        { t: 'card', k: 'mistake', x: 'Pagarle a un preparador por encontrar créditos que podrías haber reclamado gratis. Empieza con las opciones oficiales de declaración gratuita.' },
        { t: 'card', k: 'try', x: 'Busca los créditos educativos en irs.gov y lee quién califica.' }
      ],
      glossary: [
        ['Deducción', 'Una cantidad que se resta de tus ingresos antes de calcular el impuesto.'],
        ['Deducción estándar', 'Una deducción fija que la mayoría de los contribuyentes toma en lugar de detallar gastos.'],
        ['Crédito fiscal', 'Una cantidad que se resta directamente del impuesto que debes.'],
        ['Ingreso sujeto a impuestos', 'El ingreso que queda después de las deducciones, que es lo que se grava.']
      ],
      faq: [
        ['¿Es mejor un crédito que una deducción?', 'Dólar por dólar, sí. Un crédito reduce tu impuesto directamente, mientras que una deducción solo reduce el ingreso gravado.'],
        ['¿Elijo entre la deducción estándar y detallar?', 'Sí. La mayoría toma la deducción estándar porque es mayor que sus gastos deducibles individuales.']
      ],
      quiz: [
        { p: '¿Qué reduce una deducción?', o: ['Tu ingreso sujeto a impuestos', 'Tu impuesto directamente', 'Tu pago bruto', 'Tu puntaje de crédito'], a: 0, why: 'Las deducciones bajan el ingreso que se grava.' },
        { p: 'Un crédito fiscal de $500 reduce tu cuenta de impuestos en…', o: ['$50', '$125', '$500', '$1,000'], a: 2, why: 'Los créditos se restan directamente del impuesto que debes.' },
        { p: '¿Cuál es la deducción estándar de 2026 para una persona soltera?', o: ['$6,000', '$12,000', '$16,100', '$32,200'], a: 2, why: '$16,100 es la cifra de 2026 para personas solteras.' },
        { p: '¿Qué reduce una deducción?', o: ['La factura de impuestos dólar por dólar', 'Tu cheque de pago', 'El ingreso sobre el que pagas impuestos', 'Tu puntaje de crédito'], a: 2, why: 'Una deducción reduce el ingreso sobre el que se te cobran impuestos.' },
        { p: '¿Qué reduce un crédito fiscal?', o: ['El impuesto que debes, dólar por dólar', 'Solo tu reembolso', 'Nada', 'Solo tu ingreso'], a: 0, why: 'Un crédito fiscal reduce el impuesto que debes dólar por dólar.' },
        { p: 'En el ejemplo, un ingreso de $40,000 menos la deducción estándar de $16,100 deja:', o: ['$56,100', '$40,000', '$23,900', '$16,100'], a: 2, why: '$40,000 menos $16,100 son $23,900 de ingreso gravable.' },
        { p: 'Deducción estándar de 2026 para parejas casadas que declaran juntas:', o: ['$24,500', '$32,200', '$16,100', '$7,500'], a: 1, why: 'Para 2026, la deducción estándar es de $32,200 para parejas casadas que declaran juntas.' },
        { p: '¿Por qué un crédito de $500 vale más que una deducción de $500?', o: ['Las deducciones son más grandes', 'Son iguales', 'Los créditos pagan impuestos', 'El crédito ahorra $500 y la deducción solo una parte'], a: 3, why: 'Una deducción ahorra entre $50 y $120 según tu tramo, mientras que un crédito ahorra exactamente $500.' },
        { p: '¿Qué crédito ayuda con los costos universitarios?', o: ['FICA', 'La deducción estándar', 'El Crédito de Oportunidad Estadounidense', 'Un W-4'], a: 2, why: 'Los créditos de educación, como el Crédito de Oportunidad Estadounidense, pueden ayudar con los costos universitarios.' },
        { p: '¿Cuál es el error de pagarle a un preparador para encontrar créditos?', o: ['Quizás puedas reclamarlos tú mismo gratis', 'Los créditos siempre se niegan', 'Los preparadores son ilegales', 'Debes más'], a: 0, why: 'Empieza con las opciones oficiales de declaración gratuita en vez de pagar por créditos que podrías reclamar tú mismo.' }
      ]
    },
    'taxes-5': {
      title: 'Ingresos extra y el formulario 1099',
      blocks: [
        { t: 'p', x: 'Los trabajos extra, el trabajo independiente, las tutorías y la venta de cosas en línea pueden traer dinero de verdad. También cambian tus impuestos. Cuando trabajas por tu cuenta, nadie retiene impuestos de tu pago, así que la tarea de apartar dinero es tuya.' },
        { t: 'h2', x: 'Empleado o contratista independiente' },
        { t: 'p', x: 'Un empleado recibe un W-2 y se retiene impuesto de cada cheque. Un <strong>contratista independiente</strong> o freelancer recibe el pago completo y puede recibir un formulario <strong>1099</strong> de las empresas que le pagaron. Aunque nunca recibas un formulario, los ingresos de trabajos extra son gravables y deben ir en tu declaración.' },
        { t: 'h2', x: 'El impuesto de trabajo por cuenta propia' },
        { t: 'p', x: 'Los empleados comparten con su empleador los impuestos del Seguro Social y Medicare. Cuando trabajas por tu cuenta, pagas ambas mitades. Esto se llama <strong>impuesto de trabajo por cuenta propia</strong> y es de cerca del 15.3% de tus ganancias netas. Se aplica cuando ganas $400 o más al año por trabajo por cuenta propia, y se suma al impuesto sobre la renta normal.' },
        { t: 'example', title: 'Ejemplo: un mes de trabajo independiente', amounts: [['Te pagaron', '$1,000'], ['Costos del trabajo', '$200'], ['Ganancia neta', '$800']] },
        { t: 'card', k: 'insight', x: 'El impuesto se basa en la ganancia, que es lo que queda después de los costos del trabajo, no en todo lo que te pagaron.' },
        { t: 'h2', x: 'Paga sobre la marcha: impuestos estimados' },
        { t: 'p', x: 'Como no se retiene nada, el IRS espera que pagues durante el año, normalmente cuatro veces, alrededor de abril, junio, septiembre y enero. Se llaman <strong>impuestos estimados trimestrales</strong>. Un hábito común es mover una parte de cada pago, a menudo entre 25% y 30%, a una cuenta de ahorros aparte el mismo día que te pagan. Tu parte exacta depende de tus ingresos, así que toma ese rango como punto de partida.' },
        { t: 'card', k: 'mistake', x: 'Gastar cada pago y esperar a resolverlo en abril. Una factura de impuestos inesperada es mucho más difícil de pagar de una sola vez.' },
        { t: 'h2', x: 'Lleva registros y anota los costos' },
        { t: 'p', x: 'Lleva un registro sencillo de lo que ganas y lo que gastas en el trabajo, como materiales, software o millas del trabajo. Esos costos pueden reducir tu ganancia, y por tanto tu impuesto. Guarda los recibos y anota para qué sirvió cada uno.' },
        { t: 'card', k: 'try', x: 'Abre una cuenta de ahorros aparte para impuestos y fija una sola regla: de cada pago del trabajo extra, mueve el 25% allí el mismo día.' }
      ],
      glossary: [
        ['1099', 'Un formulario que informa los pagos hechos a un contratista independiente, enviado por las empresas que le pagaron.'],
        ['Contratista independiente', 'Una persona que trabaja por su cuenta y recibe el pago completo, sin impuestos retenidos.'],
        ['Impuesto de trabajo por cuenta propia', 'El impuesto del Seguro Social y Medicare que pagas sobre tus ganancias cuando no tienes empleador, de cerca del 15.3%.'],
        ['Impuestos estimados', 'Pagos que haces durante el año sobre ingresos que no tienen impuestos retenidos.']
      ],
      faq: [
        ['¿Y si solo gano un poco por mi cuenta?', 'Aun así lo declaras. Si tus ganancias netas por trabajo por cuenta propia son $400 o más, generalmente también debes el impuesto de trabajo por cuenta propia.'],
        ['¿Debo apartar la misma parte cada vez?', 'Una parte constante es un buen comienzo. Al final del año, compara lo que ahorraste con lo que debías y ajusta la parte para el próximo año.']
      ],
      quiz: [
        { p: '¿Qué recibe un empleado a fin de año?', o: ['Un préstamo', 'Un W-2', 'Nada', 'Solo un 1099'], a: 1, why: 'Los empleados reciben un W-2 y se les retiene impuesto de cada cheque. Los contratistas independientes pueden recibir un 1099.' },
        { p: 'Ganas dinero con un trabajo extra pero nunca recibes un formulario. ¿Es gravable?', o: ['Solo para mayores de 40 años', 'No, solo cuentan los formularios', 'Solo si pasa de $10,000', 'Sí, y debe ir en tu declaración'], a: 3, why: 'Aunque nunca recibas un formulario, los ingresos de trabajos extra son gravables y deben ir en tu declaración.' },
        { p: '¿Qué paga el impuesto de trabajo por cuenta propia?', o: ['El Seguro Social y Medicare', 'Los impuestos sobre ventas', 'Los impuestos a la propiedad', 'Los préstamos estudiantiles'], a: 0, why: 'Cubre los impuestos del Seguro Social y Medicare que un empleador normalmente compartiría contigo.' },
        { p: '¿De qué tamaño es aproximadamente el impuesto de trabajo por cuenta propia?', o: ['0%', '15.3% de las ganancias netas', '50% de las ganancias netas', '1.5% de las ganancias netas'], a: 1, why: 'Pagas ambas mitades del Seguro Social y Medicare, cerca del 15.3% de tus ganancias netas.' },
        { p: '¿A partir de qué ganancias netas se aplica el impuesto?', o: ['$400,000 o más', '$40,000 o más', '$4 o más', '$400 o más'], a: 3, why: 'Se aplica cuando ganas $400 o más al año por trabajo por cuenta propia.' },
        { p: 'Te pagaron $1,000 y tuviste $200 en costos del trabajo. ¿Cuál es tu ganancia neta?', o: ['$1,200', '$1,000', '$800', '$200'], a: 2, why: '$1,000 menos $200 son $800, y el impuesto se basa en la ganancia.' },
        { p: '¿Cada cuánto suelen pagarse los impuestos estimados trimestrales?', o: ['Todos los días', 'Unas cuatro veces al año', 'Una vez cada diez años', 'Nunca'], a: 1, why: 'El IRS espera pagos durante el año, normalmente cuatro veces, porque no se retiene nada.' },
        { p: '¿Cuál es un hábito común con ingresos por cuenta propia?', o: ['Esconder el ingreso', 'Mover del 25% al 30% de cada pago a una cuenta de ahorros aparte', 'Gastarlo todo y resolverlo después', 'Regalarlo'], a: 1, why: 'Mover una parte de cada pago el día que te pagan te prepara para la factura de impuestos. Toma el rango como punto de partida.' },
        { p: '¿Por qué importan los registros de tus costos?', o: ['Son solo para bancos', 'No sirven', 'Los costos pueden reducir tu ganancia y por tanto tu impuesto', 'Suben tu impuesto'], a: 2, why: 'Materiales, software y millas del trabajo pueden reducir tu ganancia y por tanto tu impuesto. Guarda los recibos.' },
        { p: '¿Cuál es el error de gastar cada pago y esperar a resolverlo en abril?', o: ['Baja tus ingresos', 'Los impuestos desaparecen', 'Una factura de impuestos inesperada es mucho más difícil de pagar de una sola vez', 'El IRS te paga'], a: 2, why: 'Sin apartar dinero, la factura llega toda de golpe.' }
      ]
    },
    'investing-1': {
      title: 'Por qué invertir',
      blocks: [
        { t: 'p', x: 'Ahorrar mantiene tu dinero seguro. Invertir ayuda a que crezca. Ambas cosas importan, pero a largo plazo, solo ahorrar suele quedarse atrás por la inflación.' },
        { t: 'h2', x: 'El problema de solo ahorrar' },
        { t: 'p', x: 'La <strong>inflación</strong> es el aumento lento de los precios con el tiempo. Si tu dinero gana menos que la inflación, cada año compra menos, aunque el número en tu cuenta parezca estable.' },
        { t: 'example', title: 'Ejemplo: $1,000 con 3% de inflación (ilustrativo)', amounts: [['Hoy compra', '$1,000 de valor'], ['En 10 años compra aproximadamente', '$744 de valor'], ['Perdido por la inflación', 'unos $256']] },
        { t: 'h2', x: 'Qué hace invertir' },
        { t: 'p', x: 'Cuando inviertes, eres dueño de una parte de algo que puede crecer, como una empresa. A largo plazo, las inversiones diversificadas históricamente han crecido más rápido que la inflación, aunque no en línea recta y nunca con garantía.' },
        { t: 'card', k: 'insight', x: 'Invertir es para dinero que no vas a necesitar en años. El dinero que necesitas pronto pertenece a una cuenta de ahorros.' },
        { t: 'h2', x: 'Empieza por el orden' },
        { t: 'p', x: 'Un orden común es primero un fondo de emergencia, luego deudas con intereses altos y después invertir. Así, un imprevisto no te obliga a vender inversiones en mal momento.' },
        { t: 'card', k: 'mistake', x: 'Esperar a sentirte experto. Puedes empezar con opciones simples y de bajo costo, y aprender sobre la marcha.' },
        { t: 'card', k: 'try', x: 'Anota una meta que esté al menos a diez años. Esa es la clase de meta para la que sirve invertir.' }
      ],
      glossary: [
        ['Inflación', 'El aumento general de los precios con el tiempo.'],
        ['Invertir', 'Poner dinero en activos que pueden crecer en valor.'],
        ['Rendimiento', 'La ganancia o pérdida de una inversión a lo largo del tiempo.'],
        ['Poder adquisitivo', 'Cuánto puede comprar tu dinero.']
      ],
      faq: [
        ['¿Invertir es lo mismo que apostar?', 'No. La inversión diversificada a largo plazo se basa en poseer activos productivos, aunque tiene riesgo y los resultados nunca están garantizados.'],
        ['¿Cuánto necesito para empezar?', 'Muchas casas de bolsa te dejan empezar con cantidades muy pequeñas.']
      ],
      quiz: [
        { p: '¿Qué le hace la inflación al efectivo con el tiempo?', o: ['Aumenta lo que compra', 'Reduce lo que compra', 'Nada', 'Lo duplica'], a: 1, why: 'El aumento de los precios reduce el poder adquisitivo.' },
        { p: 'Invertir es más adecuado para dinero que…', o: ['Necesitas el próximo mes', 'No vas a necesitar durante muchos años', 'Le debes a alguien', 'Quieres gastar esta semana'], a: 1, why: 'El tiempo ayuda a suavizar las subidas y bajadas.' },
        { p: '¿Cuál es un orden común de prioridades?', o: ['Invertir y luego armar un fondo de emergencia', 'Fondo de emergencia, deudas con intereses altos y luego invertir', 'Solo invertir', 'Solo ahorrar'], a: 1, why: 'Un colchón evita ventas forzadas.' },
        { p: '¿Qué es la inflación?', o: ['Un impuesto sobre los ahorros', 'Una caída de precios', 'El aumento lento de los precios con el tiempo', 'Un cargo bancario'], a: 2, why: 'La inflación es el aumento lento de los precios con el tiempo.' },
        { p: 'Si tu dinero gana menos que la inflación, ¿qué pasa?', o: ['No cambia nada', 'Se duplica', 'Compra más cada año', 'Compra menos cada año'], a: 3, why: 'Compra menos cada año, aunque el número en tu cuenta parezca estable.' },
        { p: 'En el ejemplo, $1,000 con una inflación del 3% compran aproximadamente cuánto después de 10 años?', o: ['$744', '$1,000', '$500', '$1,300'], a: 0, why: 'En 10 años compra cerca de $744, perdiendo unos $256 por la inflación.' },
        { p: 'Cuando inviertes, tú:', o: ['Solo le prestas a un amigo', 'Eres dueño de una parte de algo que puede crecer', 'Abres una cuenta de cheques', 'Pagas un impuesto'], a: 1, why: 'Cuando inviertes, eres dueño de una parte de algo que puede crecer, como una empresa.' },
        { p: '¿Qué afirmación sobre invertir es correcta?', o: ['Nunca pierde', 'Está garantizado', 'Siempre crece cada año', 'No crece en línea recta y no tiene garantía'], a: 3, why: 'Las inversiones diversificadas históricamente han crecido más rápido que la inflación, aunque no en línea recta y nunca con garantía.' },
        { p: 'El dinero que necesitarás pronto pertenece a:', o: ['Acciones', 'Cripto', 'Una sola empresa', 'Ahorros'], a: 3, why: 'Invertir es para dinero que no necesitarás en años. El dinero que necesitas pronto pertenece a los ahorros.' },
        { p: '¿Por qué poner primero el fondo de emergencia?', o: ['Gana más que las acciones', 'Las inversiones son ilegales', 'Los bancos lo exigen', 'Un imprevisto no te obligará a vender inversiones en mal momento'], a: 3, why: 'Así, un imprevisto no te obliga a vender inversiones en un mal momento.' }
      ]
    },
    'investing-2': {
      title: 'Acciones, bonos y fondos',
      blocks: [
        { t: 'p', x: 'Tres palabras cubren casi todo lo que un principiante necesita saber: acciones, bonos y fondos. Cada una cumple un papel distinto en una cartera.' },
        { t: 'h2', x: 'Acciones: propiedad' },
        { t: 'p', x: 'Una <strong>acción</strong> es una pequeña parte de propiedad de una empresa. Si la empresa crece, el valor de tu acción puede subir. Si tiene dificultades, puede bajar. Las acciones tienen mayor rendimiento potencial y mayores vaivenes.' },
        { t: 'h2', x: 'Bonos: préstamos' },
        { t: 'p', x: 'Un <strong>bono</strong> es un préstamo que le haces a una empresa o a un gobierno. A cambio, recibes intereses y te devuelven tu dinero al final del plazo. Los bonos generalmente son más estables que las acciones, con rendimientos esperados más bajos.' },
        { t: 'h2', x: 'Fondos: una canasta' },
        { t: 'p', x: 'Un <strong>fondo</strong> reúne el dinero de muchos inversionistas para comprar muchas acciones, bonos o ambos. Eres dueño de una pequeña parte de todo lo que hay dentro, así que importa menos si una sola empresa fracasa.' },
        { t: 'example', title: 'Los tres de un vistazo', amounts: [['Acción', 'Eres dueño de una parte de una empresa'], ['Bono', 'Prestas dinero a cambio de intereses'], ['Fondo', 'Una canasta de muchas inversiones']] },
        { t: 'card', k: 'insight', x: 'Para la mayoría de los principiantes, un fondo amplio es más simple y seguro que escoger acciones individuales.' },
        { t: 'card', k: 'mistake', x: 'Poner todo en una sola empresa porque te gustan sus productos. Que te guste una marca no es lo mismo que sea una buena inversión.' },
        { t: 'card', k: 'try', x: 'Busca lo que contiene un fondo amplio de acciones y fíjate en cuántas empresas hay dentro.' }
      ],
      glossary: [
        ['Acción', 'Una parte de la propiedad de una empresa.'],
        ['Bono', 'Un préstamo a una empresa o gobierno que paga intereses.'],
        ['Fondo', 'Una inversión conjunta que contiene muchos activos.'],
        ['Cartera', 'Todas tus inversiones juntas.']
      ],
      faq: [
        ['¿Qué es más riesgoso, las acciones o los bonos?', 'Las acciones suelen ser más volátiles y los bonos más estables, aunque ambos tienen riesgo.'],
        ['¿Tengo que escoger acciones individuales?', 'No. Muchos inversionistas usan fondos amplios en su lugar.']
      ],
      quiz: [
        { p: '¿Qué posees cuando compras una acción?', o: ['Un préstamo a una empresa', 'Una parte de una empresa', 'Una cuenta de ahorros', 'Un crédito fiscal'], a: 1, why: 'Las acciones representan propiedad.' },
        { p: '¿Qué es un bono?', o: ['Un préstamo que haces y que paga intereses', 'Una parte de propiedad', 'Un cargo bancario', 'Un tipo de impuesto'], a: 0, why: 'Quienes tienen bonos son prestamistas.' },
        { p: '¿Por qué muchos principiantes prefieren los fondos?', o: ['Garantizan ganancias', 'Reparten el dinero entre muchas inversiones', 'No tienen riesgo', 'Evitan impuestos'], a: 1, why: 'Repartir reduce el daño de cualquier fracaso individual.' },
        { p: 'Una acción es:', o: ['Un impuesto', 'Un préstamo a una empresa', 'Una pequeña parte de propiedad de una empresa', 'Una cuenta bancaria'], a: 2, why: 'Una acción es una pequeña parte de propiedad de una empresa.' },
        { p: 'En comparación con los bonos, las acciones generalmente tienen:', o: ['Menor rendimiento y sin altibajos', 'Ningún riesgo', 'Rendimiento garantizado', 'Mayor rendimiento potencial y más altibajos'], a: 3, why: 'Las acciones tienen mayor rendimiento potencial y mayores altibajos.' },
        { p: 'Un bono es:', o: ['Un cargo', 'Una cuenta de ahorros', 'Una parte de una empresa', 'Un préstamo que haces a una empresa o gobierno'], a: 3, why: 'Un bono es un préstamo que haces a una empresa o a un gobierno.' },
        { p: '¿Qué recibes de un bono?', o: ['Un producto gratis', 'Intereses y tu dinero de vuelta al final del plazo', 'Nada', 'Solo una parte de las ganancias'], a: 1, why: 'Recibes intereses y recuperas tu dinero al final del plazo.' },
        { p: '¿Qué es un fondo?', o: ['Un conjunto de dinero de muchos inversionistas que compra muchas inversiones', 'Una cuenta de cheques', 'Un solo préstamo', 'Una sola acción'], a: 0, why: 'Un fondo reúne dinero de muchos inversionistas para comprar muchas acciones, bonos o ambos.' },
        { p: '¿Por qué importa menos que una empresa quiebre dentro de un fondo?', o: ['El fondo está garantizado', 'Eres dueño de una pequeña parte de todo lo que contiene', 'El fondo no tiene empresas', 'El banco te devuelve el dinero'], a: 1, why: 'Eres dueño de una pequeña parte de todo lo que hay dentro.' },
        { p: '¿Por qué que te guste una marca no es razón para poner todo en ella?', o: ['Las marcas son ilegales', 'Que te guste una marca no significa que sea una buena inversión', 'Las marcas nunca crecen', 'Las marcas no tienen acciones'], a: 1, why: 'Poner todo en una sola empresa porque te gustan sus productos es un error.' }
      ]
    },
    'investing-3': {
      title: 'Fondos indexados y diversificación',
      blocks: [
        { t: 'p', x: 'Dos ideas aparecen en casi todas las guías de inversión para principiantes: la diversificación y los fondos indexados. Están muy relacionadas y, juntas, ofrecen una forma simple de invertir.' },
        { t: 'h2', x: 'Diversificación' },
        { t: 'p', x: '<strong>Diversificar</strong> significa repartir tu dinero entre muchas inversiones para que ninguna pueda hundirte. Es la versión de inversión de no poner todos los huevos en la misma canasta.' },
        { t: 'h2', x: 'Fondos indexados' },
        { t: 'p', x: 'Un <strong>fondo indexado</strong> busca igualar un índice del mercado, como el S&P 500, que sigue a unas 500 grandes empresas de Estados Unidos. Con una sola compra tienes una parte de todas ellas.' },
        { t: 'h2', x: 'Por qué importan los costos' },
        { t: 'p', x: 'Todo fondo cobra una <strong>razón de gastos</strong>, una comisión anual expresada como porcentaje. Los fondos indexados suelen cobrar muy poco, a menudo una pequeña fracción de uno por ciento. Las comisiones más altas se comen tus rendimientos en silencio cada año.' },
        { t: 'example', title: 'Ejemplo: comisiones sobre $10,000 en un año', amounts: [['Con razón de gastos de 0.05%', '$5'], ['Con razón de gastos de 1.00%', '$100'], ['Diferencia cada año', '$95']] },
        { t: 'card', k: 'insight', x: 'No puedes controlar lo que hace el mercado, pero sí lo que pagas. Los costos bajos son una de las pocas ventajas seguras.' },
        { t: 'card', k: 'mistake', x: 'Pensar que más fondos significa más diversificación. Dos fondos que tienen las mismas empresas no están diversificados.' },
        { t: 'card', k: 'try', x: 'Busca la razón de gastos de cualquier fondo que tengas o que te dé curiosidad.' }
      ],
      glossary: [
        ['Diversificación', 'Repartir el dinero entre muchas inversiones para reducir el riesgo.'],
        ['Fondo indexado', 'Un fondo que intenta igualar el rendimiento de un índice del mercado.'],
        ['Razón de gastos', 'La comisión anual que cobra un fondo, como porcentaje de lo que inviertes.'],
        ['S&P 500', 'Un índice de unas 500 grandes empresas de Estados Unidos.']
      ],
      faq: [
        ['¿Elimina el riesgo la diversificación?', 'Reduce el riesgo de que una sola inversión fracase, pero no elimina el riesgo de mercado.'],
        ['¿Son buenos los fondos indexados para principiantes?', 'A muchos principiantes les gustan por su bajo costo y su diversificación incorporada.']
      ],
      quiz: [
        { p: '¿Qué es la diversificación?', o: ['Comprar una sola acción excelente', 'Repartir el dinero entre muchas inversiones', 'Evitar todo riesgo', 'Vender por pánico'], a: 1, why: 'Reduce el daño de cualquier fracaso individual.' },
        { p: '¿Qué intenta hacer un fondo indexado?', o: ['Superar a todos los inversionistas', 'Igualar un índice del mercado', 'Garantizar una ganancia', 'Evitar todas las comisiones'], a: 1, why: 'Sigue un índice como el S&P 500.' },
        { p: '¿Por qué importan las comisiones?', o: ['No importan', 'Reducen tus rendimientos cada año', 'Aumentan tus rendimientos', 'Solo se aplican a los bonos'], a: 1, why: 'Porcentajes pequeños se convierten en costos grandes con el tiempo.' },
        { p: '¿Qué significa diversificación?', o: ['Evitar todo riesgo', 'Comprar una sola acción', 'Repartir tu dinero entre muchas inversiones', 'Tener solo efectivo'], a: 2, why: 'La diversificación significa repartir tu dinero para que ninguna inversión pueda hundirte.' },
        { p: '¿Qué es el S&P 500?', o: ['Solo un tipo de bono', 'Un solo banco', 'Un índice que sigue a unas 500 grandes empresas de EE. UU.', 'Un formulario de impuestos'], a: 2, why: 'El S&P 500 sigue a unas 500 grandes empresas de EE. UU.' },
        { p: '¿Qué muestra la razón de gastos?', o: ['Tu ganancia', 'Una comisión anual expresada como porcentaje', 'El saldo de tu cuenta', 'Un impuesto'], a: 1, why: 'Todo fondo cobra una razón de gastos, una comisión anual expresada como porcentaje.' },
        { p: 'Con $10,000, una razón de gastos de 1.00% cuesta cuánto al año?', o: ['$5', '$50', '$100', '$1,000'], a: 2, why: 'El 1.00% de $10,000 son $100, frente a $5 con 0.05%.' },
        { p: '¿Cuál es la diferencia en comisiones entre 0.05% y 1.00% sobre $10,000?', o: ['$100', '$5', '$1,000', '$95'], a: 3, why: '$100 menos $5 son $95 cada año.' },
        { p: '¿Por qué los costos bajos son una "ventaja segura"?', o: ['No puedes controlar el mercado pero sí lo que pagas', 'Los costos nunca importan', 'Los mercados siempre suben', 'Las comisiones siempre son cero'], a: 0, why: 'No puedes controlar lo que hace el mercado, pero sí lo que pagas.' },
        { p: 'Dos fondos tienen las mismas empresas. ¿Estás diversificado?', o: ['Solo si ambos son fondos indexados', 'No, tener las mismas empresas dos veces no es diversificar', 'Sí, siempre', 'Sí, el doble'], a: 1, why: 'Dos fondos que tienen las mismas empresas no están diversificados.' }
      ]
    },
    'investing-4': {
      title: 'Crecimiento compuesto',
      blocks: [
        { t: 'p', x: 'El crecimiento compuesto es la razón por la que empezar temprano importa tanto. Cuando tus inversiones ganan rendimientos, esos rendimientos pueden ganar rendimientos propios. Con el tiempo, el crecimiento se construye sobre sí mismo.' },
        { t: 'h2', x: 'Cómo funciona' },
        { t: 'p', x: 'Si inviertes $1,000 y ganas 7% en un año, tienes $1,070. Al año siguiente ganas 7% sobre $1,070, no solo sobre $1,000. La diferencia entre crecimiento simple y compuesto empieza pequeña y luego se amplía.' },
        { t: 'example', title: 'Ejemplo: $1,000 con un 7% anual ilustrativo', amounts: [['Después de 10 años', 'unos $1,967'], ['Después de 20 años', 'unos $3,870'], ['Después de 30 años', 'unos $7,612']] },
        { t: 'card', k: 'insight', x: 'La mayor parte del crecimiento llega en los últimos años. El tiempo en el mercado es el ingrediente que no puedes volver a comprar.' },
        { t: 'h2', x: 'La Regla del 72' },
        { t: 'p', x: 'Un atajo rápido: divide 72 entre tu rendimiento anual para estimar cuántos años tarda en duplicarse tu dinero. Con 7%, son unos 10 años.' },
        { t: 'p', x: 'Los rendimientos reales varían de un año a otro, y el 7% de aquí es solo una ilustración, no una promesa.' },
        { t: 'card', k: 'mistake', x: 'Esperar un “mejor momento” para empezar. La demora te cuesta los años en que la capitalización trabaja más.' },
        { t: 'card', k: 'try', x: 'Usa la Regla del 72 con tres tasas de rendimiento distintas y mira qué tan rápido se duplica cada una.' }
      ],
      glossary: [
        ['Crecimiento compuesto', 'Crecimiento en el que las ganancias también generan rendimientos.'],
        ['Regla del 72', 'Un atajo para estimar cuánto tarda en duplicarse el dinero.'],
        ['Horizonte de tiempo', 'El tiempo que planeas mantenerte invertido.']
      ],
      faq: [
        ['¿Están garantizados los rendimientos?', 'No. Los rendimientos reales varían mucho de un año a otro.'],
        ['¿Importa empezar con poco?', 'Sí. Empezar temprano con cantidades pequeñas puede superar a empezar tarde con cantidades mayores.']
      ],
      quiz: [
        { p: '¿Qué hace poderoso al crecimiento compuesto?', o: ['Los rendimientos ganan sus propios rendimientos', 'Evita todo riesgo', 'Está libre de impuestos', 'Está garantizado'], a: 0, why: 'El crecimiento se construye sobre el crecimiento anterior.' },
        { p: 'Con la Regla del 72, ¿cuánto tarda en duplicarse con 8%?', o: ['Unos 5 años', 'Unos 9 años', 'Unos 14 años', 'Unos 20 años'], a: 1, why: '72 dividido entre 8 es 9.' },
        { p: '¿Por qué importa empezar temprano?', o: ['Los bancos lo premian', 'Hay más años para que trabaje la capitalización', 'Baja las comisiones', 'Evita la inflación'], a: 1, why: 'La mayor parte del crecimiento llega en los últimos años.' },
        { p: '$1,000 ganan 7% en un año. ¿Cuánto tienes?', o: ['$1,007', '$1,070', '$1,700', '$7,000'], a: 1, why: '$1,000 más 7% son $1,070.' },
        { p: 'El año siguiente ganas 7% sobre:', o: ['Solo $70', '$1,070, no solo sobre $1,000', 'Solo $1,000', 'Nada'], a: 1, why: 'Eso es la capitalización: ganas rendimientos sobre tus rendimientos anteriores.' },
        { p: 'En el ejemplo, $1,000 al 7% crecen a cerca de cuánto después de 20 años?', o: ['$3,870', '$2,400', '$7,612', '$1,967'], a: 0, why: 'Después de 20 años son unos $3,870.' },
        { p: '¿Cuándo llega la mayor parte del crecimiento?', o: ['En el primer año', 'No llega', 'En los últimos años', 'Por igual cada año'], a: 2, why: 'La mayor parte del crecimiento llega en los últimos años.' },
        { p: 'Con la Regla del 72, ¿cuánto tarda en duplicarse al 6%?', o: ['Unos 72 años', 'Unos 6 años', 'Unos 12 años', 'Unos 20 años'], a: 2, why: '72 dividido entre 6 son 12 años.' },
        { p: 'Con la Regla del 72, ¿cuánto tarda en duplicarse al 9%?', o: ['Unos 8 años', 'Unos 9 años', 'Unos 6 años', 'Unos 12 años'], a: 0, why: '72 dividido entre 9 son 8 años.' },
        { p: 'El 7% del ejemplo es:', o: ['Una tasa de impuestos', 'Una tasa bancaria', 'Una ilustración, no una promesa', 'Una garantía'], a: 2, why: 'Los rendimientos reales varían de un año a otro, y el 7% es solo una ilustración.' }
      ]
    },
    'investing-5': {
      title: 'Riesgo y horizonte de tiempo',
      blocks: [
        { t: 'p', x: 'Toda inversión implica riesgo. La meta no es evitarlo, sino asumir la cantidad adecuada para tu situación. Dos cosas lo determinan: cuánto tiempo puedes esperar y cuánta caída puedes tolerar.' },
        { t: 'h2', x: 'La volatilidad es normal' },
        { t: 'p', x: 'Los mercados suben y bajan. Las acciones pueden caer fuerte en un solo año. Históricamente, los mercados se han recuperado a lo largo de períodos largos, pero no hay garantía y las recuperaciones pueden tardar años.' },
        { t: 'h2', x: 'Horizonte de tiempo' },
        { t: 'p', x: 'Tu <strong>horizonte de tiempo</strong> es cuánto falta para que necesites el dinero. Mientras más largo, más tiempo tienes para recuperarte de una caída, así que puedes tener más acciones. Mientras más corto, más debes inclinarte hacia inversiones más seguras.' },
        { t: 'example', title: 'Cómo combinar el dinero con el tiempo', amounts: [['Lo necesitas en menos de 2 años', 'Cuenta de ahorros'], ['Lo necesitas en 5 a 10 años', 'Una mezcla de acciones y bonos'], ['Lo necesitas en más de 20 años', 'Sobre todo acciones, si te sientes cómodo']] },
        { t: 'h2', x: 'Tolerancia al riesgo' },
        { t: 'p', x: 'La <strong>tolerancia al riesgo</strong> es cómo manejas ver caer tu saldo. Un plan que te hace vender por pánico es peor que un plan más tranquilo que puedes sostener durante una caída.' },
        { t: 'card', k: 'insight', x: 'Vender después de una caída convierte una pérdida temporal en una permanente. Un plan constante te ayuda a evitarlo.' },
        { t: 'card', k: 'mistake', x: 'Revisar tu saldo todos los días. Revisar con frecuencia tiende a causar estrés y decisiones impulsivas.' },
        { t: 'card', k: 'try', x: 'Pregúntate: si mis inversiones cayeran 20%, ¿qué haría? Anota tu respuesta sincera.' }
      ],
      glossary: [
        ['Volatilidad', 'Cuánto y qué tan rápido suben y bajan los precios.'],
        ['Horizonte de tiempo', 'Cuánto falta para que necesites tu dinero.'],
        ['Tolerancia al riesgo', 'Cuánta caída puedes aceptar sin entrar en pánico.'],
        ['Asignación de activos', 'Cómo repartes tu dinero entre acciones, bonos y efectivo.']
      ],
      faq: [
        ['¿Debo vender cuando el mercado cae?', 'Normalmente no, si tu horizonte de tiempo es largo. Vender después de una caída fija la pérdida.'],
        ['¿Cómo elijo mi mezcla de acciones y bonos?', 'Basándote en tu horizonte de tiempo y en cómo manejas las caídas.']
      ],
      quiz: [
        { p: 'El dinero que necesitas en dos años normalmente debe estar…', o: ['Todo en acciones', 'En inversiones más seguras, como ahorros', 'En una sola empresa', 'En criptomonedas'], a: 1, why: 'Los plazos cortos no dejan tiempo para recuperarse de una caída.' },
        { p: '¿Qué es el horizonte de tiempo?', o: ['Cuánto falta para que necesites el dinero', 'El horario de apertura del mercado de valores', 'Tu edad', 'La comisión del fondo'], a: 0, why: 'Guía cuánto riesgo asumir.' },
        { p: '¿Por qué puede hacer daño vender por pánico?', o: ['Fija una pérdida', 'Solo sube los impuestos', 'Cierra tu cuenta', 'Garantiza una ganancia'], a: 0, why: 'Una caída solo se vuelve pérdida permanente cuando vendes.' },
        { p: 'Invertir implica riesgo. ¿Cuál es el objetivo?', o: ['Asumir la cantidad adecuada para tu situación', 'Asumir el máximo posible', 'Ignorarlo', 'Evitar todo riesgo'], a: 0, why: 'El objetivo no es evitar el riesgo sino asumir la cantidad adecuada para tu situación.' },
        { p: '¿Qué significa la volatilidad en los mercados?', o: ['Que nunca se mueven', 'Que son fijos', 'Que solo suben', 'Que suben y bajan'], a: 3, why: 'Los mercados suben y bajan, y las acciones pueden caer bruscamente en un solo año.' },
        { p: 'Un horizonte de tiempo más largo te permite:', o: ['Tener solo efectivo', 'Evitar invertir', 'Tener más acciones, porque tienes tiempo para recuperarte', 'Pagar menos impuestos'], a: 2, why: 'Cuanto más largo es tu horizonte, más tiempo tienes para recuperarte de una caída.' },
        { p: 'El dinero que necesitarás en 5 a 10 años encaja mejor en:', o: ['Solo cripto', 'Solo una acción', 'Solo una cuenta de ahorros', 'Una mezcla de acciones y bonos'], a: 3, why: 'En el ejemplo de la lección, de 5 a 10 años encaja con una mezcla de acciones y bonos.' },
        { p: '¿Qué es la tolerancia al riesgo?', o: ['Tu tramo de impuestos', 'Cuánto ganas', 'Cómo manejas ver bajar tu saldo', 'Tu puntaje de crédito'], a: 2, why: 'La tolerancia al riesgo es cómo manejas ver bajar tu saldo.' },
        { p: '¿Por qué un plan que te hace vender por pánico es peor que uno más tranquilo?', o: ['Vender por pánico es gratis', 'Los planes tranquilos tienen rendimientos garantizados', 'Vender tras una caída convierte una pérdida temporal en permanente', 'Baja las comisiones'], a: 2, why: 'Vender tras una caída convierte una pérdida temporal en una permanente.' },
        { p: '¿Por qué revisar tu saldo a diario es un error?', o: ['Tiene un costo', 'Es ilegal', 'Baja tu saldo', 'Suele causar estrés y decisiones impulsivas'], a: 3, why: 'Revisar con frecuencia tiende a causar estrés y decisiones impulsivas.' }
      ]
    },
    'investing-6': {
      title: 'Cómo abrir tu primera cuenta de inversión',
      blocks: [
        { t: 'p', x: 'Abrir una cuenta de inversión es más fácil de lo que mucha gente espera. Suele tomar unos quince minutos en línea. Las decisiones importantes son qué tipo de cuenta abrir y qué poner en ella.' },
        { t: 'h2', x: 'Elige el tipo de cuenta' },
        { t: 'p', x: 'Una <strong>cuenta de corretaje</strong> es una cuenta de inversión normal. Puedes agregar y retirar dinero cuando quieras, y pagas impuestos sobre las ganancias y los dividendos. Una <strong>Roth IRA</strong> es una cuenta de jubilación. Inviertes dinero sobre el que ya pagaste impuestos, crece libre de impuestos y puedes hacer retiros calificados en la jubilación sin pagar impuestos. Necesitas ingresos por trabajo para aportar, y hay límites cada año.' },
        { t: 'card', k: 'insight', x: 'Si tu meta está a décadas de distancia, como la jubilación, una cuenta con beneficios fiscales suele ser el mejor lugar. Para dinero que podrías necesitar pronto, una cuenta de corretaje normal es más flexible.' },
        { t: 'h2', x: 'Lo que necesitarás' },
        { t: 'p', x: 'Las casas de corretaje deben verificar quién eres, así que ten a mano tu número de Seguro Social, una identificación oficial, tu dirección y los datos de la cuenta bancaria desde la que la vas a fondear. También responderás algunas preguntas sobre tus metas y tu experiencia.' },
        { t: 'h2', x: 'Cómo elegir una casa de corretaje' },
        { t: 'p', x: 'Busca comisiones bajas, sin mínimos de apertura y una buena variedad de fondos indexados de bajo costo. La mayoría de las grandes casas de corretaje ya no cobran comisión por operar acciones y ETF, así que compara los costos de los fondos mismos, que se muestran como el <strong>índice de gastos</strong>.' },
        { t: 'example', title: 'Ejemplo: costos sobre $10,000 en un año', amounts: [['Fondo con índice de gastos de 0.05%', '$5'], ['Fondo con índice de gastos de 1.00%', '$100']] },
        { t: 'h2', x: 'Fondear e invertir' },
        { t: 'p', x: 'Abrir una cuenta no invierte nada. Primero debes agregar dinero y luego comprar algo con él. Muchas personas empiezan con un fondo indexado amplio y de bajo costo y programan un aporte mensual automático, para que invertir se vuelva un hábito y no una decisión que repetir.' },
        { t: 'card', k: 'mistake', x: 'Dejar el dinero en la cuenta como efectivo después de fondearla. Hasta que compres una inversión, tu dinero no está invertido.' },
        { t: 'card', k: 'try', x: 'Compara dos casas de corretaje en comisiones, mínimos y fondos que ofrecen. Anota qué tipo de cuenta encaja con tu meta y con qué monto mensual podrías empezar.' }
      ],
      glossary: [
        ['Cuenta de corretaje', 'Una cuenta de inversión normal donde puedes comprar y vender inversiones y retirar dinero en cualquier momento.'],
        ['Roth IRA', 'Una cuenta de jubilación que se fondea con dinero sobre el que ya pagaste impuestos, que crece y puede retirarse libre de impuestos en la jubilación.'],
        ['Índice de gastos', 'El costo anual que cobra un fondo, mostrado como porcentaje del dinero invertido.'],
        ['Fondo indexado', 'Un fondo que tiene muchas inversiones para igualar un índice del mercado.']
      ],
      faq: [
        ['¿Necesito mucho dinero para empezar?', 'No. Muchas casas de corretaje no tienen mínimo y a menudo puedes comprar cantidades pequeñas. Empezar poco y ser constante importa más que el primer monto.'],
        ['¿Puedo sacar dinero de una Roth IRA?', 'Puedes retirar lo que aportaste en cualquier momento sin impuestos ni multa, pero retirar las ganancias antes de tiempo puede traer impuestos y multas. Revisa las reglas actuales antes de retirar.']
      ],
      quiz: [
        { p: '¿Qué cuenta es una cuenta de inversión normal a la que puedes agregar y de la que puedes retirar en cualquier momento?', o: ['Cuenta de corretaje', 'Una hipoteca', 'Solo una Roth IRA', 'Una línea de crédito'], a: 0, why: 'Una cuenta de corretaje es una cuenta de inversión normal sin restricciones para retirar, aunque pagas impuestos sobre ganancias y dividendos.' },
        { p: '¿Cómo se fondea una Roth IRA?', o: ['Con tarjetas de regalo', 'Con un préstamo', 'Con dinero sobre el que ya pagaste impuestos', 'Solo con cheques antes de impuestos'], a: 2, why: 'Una Roth IRA se fondea con dinero ya gravado, crece libre de impuestos y permite retiros calificados sin impuestos en la jubilación.' },
        { p: '¿Qué necesitas para aportar a una Roth IRA?', o: ['Ingresos por trabajo', 'Un carro', 'Una hipoteca', 'Un título universitario'], a: 0, why: 'Necesitas ingresos por trabajo para aportar, y hay límites cada año.' },
        { p: 'Para una meta a décadas de distancia, como la jubilación, ¿qué cuenta suele ser mejor?', o: ['Una con beneficios fiscales', 'Un frasco de ahorros', 'Un préstamo', 'Una tarjeta de regalo'], a: 0, why: 'Las cuentas con beneficios fiscales suelen servir para metas largas. Una cuenta de corretaje normal es más flexible para dinero que podrías necesitar pronto.' },
        { p: '¿Qué suele hacer falta para abrir una cuenta?', o: ['Un carnet de biblioteca', 'El título de un carro', 'Una licencia de mascota', 'Número de Seguro Social e identificación oficial'], a: 3, why: 'Las casas de corretaje deben verificar quién eres, así que necesitas tu SSN, una identificación, tu dirección y datos bancarios.' },
        { p: '¿Qué es un índice de gastos?', o: ['El costo anual de un fondo, como porcentaje de tu dinero', 'Tu límite de crédito', 'Tu tasa de impuestos', 'Una comisión por operar'], a: 0, why: 'El índice de gastos se muestra como un porcentaje del dinero que has invertido.' },
        { p: 'Sobre $10,000, ¿cuánto cuesta en un año un fondo con índice de gastos de 1.00%?', o: ['$10', '$1,000', '$100', '$1'], a: 2, why: 'El 1% de $10,000 son $100.' },
        { p: '¿Por qué comparar los costos de los fondos mismos?', o: ['La mayoría de las grandes casas ya no cobran comisión por operar acciones y ETF', 'Los costos no importan', 'Los costos son ilegales', 'Los fondos nunca cobran'], a: 0, why: 'Las comisiones casi desaparecieron, así que los costos se ven en el índice de gastos del fondo.' },
        { p: 'Después de abrir y fondear una cuenta, ¿qué debes hacer todavía?', o: ['Nada, se invierte sola', 'Comprar una inversión con el dinero', 'Esperar un año', 'Cerrar la cuenta'], a: 1, why: 'Abrir una cuenta no invierte nada. Hasta que compres una inversión, tu dinero no está invertido.' },
        { p: '¿Qué hábito ayuda a invertir de forma constante?', o: ['Un aporte mensual automático', 'Revisar precios cada minuto', 'Esperar el día perfecto', 'Pedir prestado para invertir'], a: 0, why: 'Un aporte automático convierte invertir en un hábito y no en una decisión que repetir.' }
      ]
    },
    'retirement-1': {
      title: 'El 401(k) y la igualación del empleador',
      blocks: [
        { t: 'p', x: 'Un 401(k) es una cuenta de jubilación que ofrece un empleador. Es una de las herramientas financieras más útiles para un empleado nuevo, sobre todo por una característica: la igualación.' },
        { t: 'h2', x: 'Cómo funciona' },
        { t: 'p', x: 'Eliges un porcentaje de cada cheque para aportar, y el dinero va a inversiones dentro de la cuenta. Con un 401(k) tradicional, los aportes salen antes del impuesto sobre los ingresos, lo que baja tu ingreso gravable hoy. Pagas impuestos cuando retiras en la jubilación.' },
        { t: 'h2', x: 'La igualación del empleador' },
        { t: 'p', x: 'Muchos empleadores <strong>igualan</strong> una parte de lo que aportas. Una oferta común es igualar el 50% o el 100% de tus aportes hasta cierto porcentaje de tu sueldo. Es compensación extra por ahorrar.' },
        { t: 'example', title: 'Ejemplo: igualación del 100% hasta el 4% con un sueldo de $40,000', amounts: [['Tú aportas el 4%', '$1,600'], ['El empleador agrega', '$1,600'], ['Se suma a tu cuenta', '$3,200']] },
        { t: 'card', k: 'insight', x: 'No aprovechar la igualación completa es dejar parte de tu pago sobre la mesa. Suele ser el primer lugar donde poner dinero para la jubilación.' },
        { t: 'h2', x: 'Límites y reglas' },
        { t: 'p', x: 'Para 2026, puedes aportar hasta $24,500 de tu propio dinero a un 401(k). Retirar antes de los 59 años y medio normalmente causa impuestos y una multa, con algunas excepciones. Las igualaciones suelen <strong>adquirirse</strong> con el tiempo, es decir, quizá debas quedarte cierto período para conservarlas.' },
        { t: 'card', k: 'mistake', x: 'Saltarte el 401(k) porque la jubilación se siente lejana. Tus primeros años tienen más tiempo para crecer.' },
        { t: 'card', k: 'try', x: 'Averigua si tu empleador ofrece igualación y qué porcentaje necesitas aportar para recibirla completa.' }
      ],
      glossary: [
        ['401(k)', 'Una cuenta de jubilación que se ofrece a través de un empleador.'],
        ['Igualación del empleador', 'Dinero que tu empleador agrega cuando tú aportas.'],
        ['Adquisición de derechos (vesting)', 'El tiempo que debes permanecer en un trabajo para que los aportes del empleador sean totalmente tuyos.'],
        ['Límite de aportes', 'Lo máximo que puedes poner en una cuenta en un año.']
      ],
      faq: [
        ['¿Cuál es el límite del 401(k) en 2026?', 'Para 2026, el límite de aportes del empleado es de $24,500.'],
        ['¿Puedo sacar el dinero antes de tiempo?', 'Normalmente con impuestos y una multa antes de los 59 años y medio, salvo algunas excepciones.']
      ],
      quiz: [
        { p: '¿Qué es la igualación del empleador?', o: ['Una cuenta de impuestos', 'Dinero extra que tu empleador agrega cuando aportas', 'Un préstamo', 'Un cargo'], a: 1, why: 'Es una forma de pago adicional por ahorrar.' },
        { p: '¿Cuál es el límite de aportes del empleado al 401(k) en 2026?', o: ['$7,500', '$16,100', '$24,500', '$50,000'], a: 2, why: '$24,500 es el límite del empleado en 2026.' },
        { p: '¿Qué significa la adquisición de derechos (vesting)?', o: ['Retirar antes de tiempo', 'El tiempo necesario para que los aportes del empleador sean totalmente tuyos', 'Un crédito fiscal', 'Un tipo de fondo'], a: 1, why: 'Los calendarios de vesting premian que te quedes con el empleador.' },
        { p: '¿Qué es un 401(k)?', o: ['Una cuenta de cheques', 'Una cuenta de jubilación ofrecida a través de un empleador', 'Un formulario de impuestos', 'Una tarjeta de crédito'], a: 1, why: 'Un 401(k) es una cuenta de jubilación ofrecida a través de un empleador.' },
        { p: 'Con un 401(k) tradicional, ¿cuándo pagas impuesto sobre la renta de ese dinero?', o: ['Solo cuando aportas', 'Cuando lo retiras en la jubilación', 'Nunca', 'Todos los meses'], a: 1, why: 'Los aportes salen antes del impuesto sobre la renta ahora, y pagas impuesto cuando retiras en la jubilación.' },
        { p: 'En el ejemplo (igualación del 100% hasta el 4% con un sueldo de $40,000), ¿cuánto añade el empleador?', o: ['$800', '$1,600', '$3,200', '$4,000'], a: 1, why: 'El 4% de $40,000 son $1,600, y el empleador lo iguala con otros $1,600.' },
        { p: '¿Por qué es tan valiosa la igualación del empleador?', o: ['Es compensación extra por ahorrar', 'Baja tu salario', 'Es un préstamo', 'Es un cargo'], a: 0, why: 'La igualación es compensación extra por ahorrar, así que no aprovecharla deja parte de tu pago sin cobrar.' },
        { p: '¿Qué significa que la igualación se adquiera con el tiempo (vesting)?', o: ['Se grava dos veces', 'Debes devolverla', 'Desaparece cada año', 'Quizás debas permanecer cierto periodo para conservarla'], a: 3, why: 'Las igualaciones suelen adquirirse con el tiempo, lo que significa que quizás debas permanecer cierto periodo para conservarlas.' },
        { p: '¿Qué suele pasar si retiras antes de los 59 años y medio?', o: ['Nada', 'Una igualación del empleador', 'Impuestos y una multa, con pocas excepciones', 'Un bono'], a: 2, why: 'Retirar antes de los 59 años y medio suele provocar impuestos y una multa, con algunas excepciones.' },
        { p: '¿Por qué es un error omitir el 401(k) porque la jubilación parece lejana?', o: ['Los empleadores cancelan la igualación', 'Tus primeros años tienen más tiempo para crecer', 'La jubilación nunca llega', 'Es ilegal'], a: 1, why: 'Tus primeros años tienen más tiempo para crecer.' }
      ]
    },
    'retirement-2': {
      title: 'IRA Roth vs. IRA tradicional',
      blocks: [
        { t: 'p', x: 'Una IRA es una cuenta individual de jubilación que abres tú mismo, sin necesidad de un empleador. Los dos tipos principales difieren en cuándo pagas el impuesto, y esa elección puede importar mucho.' },
        { t: 'h2', x: 'IRA tradicional' },
        { t: 'p', x: 'Los aportes pueden ser deducibles de impuestos ahora, según tu situación. Tu dinero crece con impuestos diferidos y pagas impuesto sobre los ingresos cuando retiras en la jubilación.' },
        { t: 'h2', x: 'IRA Roth' },
        { t: 'p', x: 'Aportas dinero sobre el que ya pagaste impuestos. Tu dinero crece libre de impuestos, y los retiros calificados en la jubilación también están libres de impuestos. Las IRA Roth tienen límites de ingresos, así que consulta la guía del IRS para tu situación.' },
        { t: 'example', title: 'El intercambio central', amounts: [['Tradicional', 'Ventaja fiscal ahora, impuestos después'], ['Roth', 'Impuestos ahora, libre de impuestos después']] },
        { t: 'card', k: 'insight', x: 'Si esperas ganar más en el futuro que ahora, pagar impuestos a la tasa más baja de hoy con una Roth suele tener sentido. Muchos jóvenes encajan en esa descripción.' },
        { t: 'h2', x: 'El límite' },
        { t: 'p', x: 'Para 2026, puedes aportar hasta $7,500 a una IRA, contando todas tus IRA juntas. También necesitas ingresos del trabajo al menos iguales a lo que aportes.' },
        { t: 'card', k: 'mistake', x: 'Abrir una IRA y nunca invertir el dinero. La cuenta es solo un contenedor, así que debes elegir inversiones dentro de ella.' },
        { t: 'card', k: 'try', x: 'Compara los dos tipos en el sitio de una casa de bolsa y anota cuál encaja con tus ingresos actuales.' }
      ],
      glossary: [
        ['IRA', 'Una cuenta individual de jubilación que abres por tu cuenta.'],
        ['IRA Roth', 'Una IRA financiada con dinero ya gravado, que crece y se retira libre de impuestos.'],
        ['IRA tradicional', 'Una IRA donde los aportes pueden ser deducibles y los retiros se gravan.'],
        ['Impuestos diferidos', 'Crecimiento que no se grava hasta que retiras.']
      ],
      faq: [
        ['¿Cuál es el límite de la IRA en 2026?', 'Para 2026, el límite es de $7,500 entre todas tus IRA.'],
        ['¿Tengo que escoger una?', 'Puedes tener las dos, pero tu aporte anual total no puede pasar el límite.']
      ],
      quiz: [
        { p: '¿Cómo se gravan las IRA Roth?', o: ['Se gravan al retirar', 'Los aportes ya pagaron impuestos y los retiros calificados están libres de impuestos', 'Nunca pagan impuestos por nada', 'Se gravan dos veces'], a: 1, why: 'Pagas el impuesto ahora y lo evitas después.' },
        { p: '¿Cuándo puede ser especialmente atractiva una Roth?', o: ['Cuando esperas que tus ingresos suban', 'Cuando no tienes ingresos', 'Cuando estás jubilado', 'Nunca'], a: 0, why: 'Pagar impuestos con una tasa menor ahora puede superar pagar una tasa mayor después.' },
        { p: '¿Cuál es el límite de aportes a la IRA en 2026?', o: ['$2,000', '$5,000', '$7,500', '$24,500'], a: 2, why: '$7,500 es el límite de 2026.' },
        { p: '¿Qué es una IRA?', o: ['Solo un plan del empleador', 'Una tarjeta de crédito', 'Un préstamo bancario', 'Una cuenta de jubilación individual que abres tú mismo'], a: 3, why: 'Una IRA es una cuenta de jubilación individual que abres tú mismo, sin necesidad de un empleador.' },
        { p: '¿Cómo se grava una IRA tradicional?', o: ['Nunca se grava', 'Tributas ahora, libre de impuestos después', 'Se grava cada mes', 'Beneficio fiscal ahora, tributas al retirar'], a: 3, why: 'Los aportes pueden ser deducibles ahora, y pagas impuesto sobre la renta cuando retiras.' },
        { p: '¿Cómo se grava una Roth IRA?', o: ['Se grava en cada operación', 'Nunca se grava', 'Tributas ahora, los retiros calificados son libres de impuestos', 'Beneficio fiscal ahora, tributas después'], a: 2, why: 'Aportas dinero sobre el que ya pagaste impuestos, y los retiros calificados no pagan impuestos.' },
        { p: '¿Por qué una Roth puede convenirle a quien espera ganar más después?', o: ['No tiene reglas', 'Elimina el riesgo', 'Garantiza rendimientos', 'Paga impuestos a la tasa más baja de hoy'], a: 3, why: 'Pagar impuestos a la tasa más baja de hoy mediante una Roth suele tener sentido si esperas ganar más.' },
        { p: '¿Cuál es el límite de aporte a una IRA en 2026?', o: ['$24,500', '$50,000', '$7,500', '$2,500'], a: 2, why: 'Para 2026, puedes aportar hasta $7,500 a una IRA, contando todas tus IRA juntas.' },
        { p: '¿Qué necesitas para aportar a una IRA?', o: ['Ingresos del trabajo al menos iguales a lo que aportas', 'Un saldo grande', 'Una pareja', 'Un título universitario'], a: 0, why: 'También necesitas ingresos del trabajo al menos iguales a lo que aportas.' },
        { p: '¿Cuál es el error de abrir una IRA y no hacer nada más?', o: ['Las IRA caducan', 'Las IRA son dinero gratis', 'La cuenta es solo un contenedor, así que debes elegir inversiones', 'Las IRA pierden todo su valor'], a: 2, why: 'La cuenta es solo un contenedor. Debes elegir inversiones dentro de ella.' }
      ]
    },
    'retirement-3': {
      title: 'Cuánto es suficiente',
      blocks: [
        { t: 'p', x: 'Nadie sabe exactamente cuánto necesitará, pero puedes obtener un estimado útil con reglas simples. El punto no es la precisión. Es convertir una preocupación vaga en una meta.' },
        { t: 'h2', x: 'Piensa en gastos anuales' },
        { t: 'p', x: 'Empieza con cuánto esperas gastar por año en la jubilación. Una suposición común es que necesitarás entre 70% y 80% de lo que gastas ahora, aunque varía mucho.' },
        { t: 'h2', x: 'La regla del 4%' },
        { t: 'p', x: 'Una regla práctica popular dice que puedes retirar cerca del <strong>4%</strong> de tus ahorros el primer año de jubilación, y luego ajustar por inflación, y tu dinero debería durar unos 30 años. Al revés: multiplica tus gastos anuales por 25.' },
        { t: 'example', title: 'Ejemplo: $48,000 de gastos al año', amounts: [['Gastos anuales', '$48,000'], ['Multiplica por 25', '25'], ['Meta aproximada', '$1,200,000']] },
        { t: 'card', k: 'insight', x: 'El número parece enorme, pero se reparte en décadas. Los aportes, la igualación y el crecimiento compuesto hacen parte del trabajo.' },
        { t: 'p', x: 'El Seguro Social reemplazará parte de tus ingresos, pero no es un plan completo, así que trátalo como un extra sobre tu propio ahorro. La regla del 4% es una guía, no una garantía.' },
        { t: 'card', k: 'mistake', x: 'Dejar que un número grande te asuste y no hacer nada. Empezar con un porcentaje pequeño y subirlo con el tiempo es mucho mejor que esperar.' },
        { t: 'card', k: 'try', x: 'Estima tus gastos anuales en la jubilación y multiplícalos por 25. Tómalo como una meta aproximada.' }
      ],
      glossary: [
        ['Regla del 4%', 'Una regla práctica para retirar cerca del 4% de los ahorros el primer año de jubilación.'],
        ['Seguro Social', 'Un programa federal que paga ingresos de jubilación según tu historial de trabajo.'],
        ['Ahorros para la jubilación', 'El total de tus ahorros para el retiro.']
      ],
      faq: [
        ['¿Está garantizada la regla del 4%?', 'No. Es una guía aproximada basada en datos históricos.'],
        ['¿Debo contar con el Seguro Social?', 'Trátalo como un complemento útil, no como todo tu plan.']
      ],
      quiz: [
        { p: 'Para estimar una meta con la regla del 4%, multiplicas los gastos anuales por…', o: ['10', '15', '25', '50'], a: 2, why: 'Dividir entre 4% es lo mismo que multiplicar por 25.' },
        { p: '¿Está garantizado que la regla del 4% funcione?', o: ['Sí, siempre', 'No, es una regla práctica', 'Solo en Estados Unidos', 'Solo para bonos'], a: 1, why: 'Es una guía basada en la historia.' },
        { p: '¿Cuál es una respuesta sana ante una meta grande?', o: ['No hacer nada', 'Empezar poco a poco y subir los aportes con el tiempo', 'Endeudarte', 'Esperar un aumento'], a: 1, why: 'Los aportes constantes y la capitalización hacen gran parte del trabajo.' },
        { p: '¿Qué parte de tu gasto actual podrías necesitar en la jubilación?', o: ['Aproximadamente de 70% a 80%', '10%', '0%', '200%'], a: 0, why: 'Una estimación común es aproximadamente de 70% a 80% de lo que gastas ahora, aunque varía mucho.' },
        { p: '¿Qué sugiere la regla del 4%?', o: ['Ahorrar 4% de tu sueldo para siempre', 'Pagar 4% de impuestos', 'Retirar cerca del 4% el primer año y luego ajustar por inflación', 'Ganar 4% de interés'], a: 2, why: 'Puedes retirar cerca del 4% de tus ahorros el primer año y luego ajustar por inflación.' },
        { p: 'La regla del 4% busca que el dinero dure unos:', o: ['30 años', '100 años', '5 años', '1 año'], a: 0, why: 'El dinero debería durar unos 30 años.' },
        { p: 'Un gasto anual de $60,000 por 25 es:', o: ['$600,000', '$1,200,000', '$1,500,000', '$2,400,000'], a: 2, why: '$60,000 por 25 son $1,500,000.' },
        { p: '¿Cómo debes tratar el Seguro Social?', o: ['Como todo tu plan', 'Como un extra sobre tus propios ahorros', 'Como un préstamo', 'Solo como impuestos'], a: 1, why: 'El Seguro Social reemplazará parte de tus ingresos, pero no es un plan completo.' },
        { p: 'La regla del 4% es:', o: ['Una guía, no una garantía', 'Un impuesto', 'Una ley', 'Una tasa bancaria'], a: 0, why: 'La regla del 4% es una guía, no una garantía.' },
        { p: '¿Por qué un objetivo grande no es razón para no hacer nada?', o: ['Los objetivos no importan', 'Es imposible', 'Los aportes, la igualación y la capitalización hacen parte del trabajo', 'No puedes ahorrar'], a: 2, why: 'La cifra parece enorme, pero se reparte en décadas y varias cosas hacen parte del trabajo.' }
      ]
    },
    'retirement-4': {
      title: 'Empezar a los 20 vs. a los 30',
      blocks: [
        { t: 'p', x: 'Imagina a dos personas que ahorran la misma cantidad cada mes. Una empieza a los 20 y otra a los 30. La única diferencia son diez años. Los resultados no se parecen.' },
        { t: 'h2', x: 'Una comparación lado a lado' },
        { t: 'p', x: 'Supón que cada una invierte $200 al mes y gana un 7% anual ilustrativo hasta los 65 años. Los rendimientos reales variarán, pero el patrón se mantiene.' },
        { t: 'example', title: 'Mismo monto mensual, distinto inicio (ilustrativo)', amounts: [['Empieza a los 20, invierte 45 años', 'unos $760,000'], ['Empieza a los 30, invierte 35 años', 'unos $360,000'], ['Costo de esperar 10 años', 'unos $400,000']] },
        { t: 'card', k: 'insight', x: 'La persona que empezó a los 20 depositó solo $24,000 más, pero terminó con más del doble. La década extra de capitalización hizo el trabajo.' },
        { t: 'h2', x: 'Y si ya vas atrasado' },
        { t: 'p', x: 'Tarde sigue siendo mejor que nunca. Si empiezas más tarde, puedes aportar más, trabajar más años, o ambas cosas. Cada año que esperas sube el costo de esperar, por eso hoy es mejor que mañana.' },
        { t: 'card', k: 'mistake', x: 'Pensar que debes ahorrar una cantidad grande para que importe. Una cantidad pequeña que empieza temprano puede superar a una grande que empieza tarde.' },
        { t: 'card', k: 'try', x: 'Busca una calculadora de interés compuesto y prueba tus propios números con dos edades de inicio distintas.' }
      ],
      glossary: [
        ['Capitalización', 'Crecimiento sobre tu dinero original y sobre el crecimiento anterior.'],
        ['Aporte', 'Dinero que pones en una cuenta.'],
        ['Tiempo en el mercado', 'Cuánto tiempo permanece invertido tu dinero.']
      ],
      faq: [
        ['¿Es demasiado tarde si soy mayor?', 'No. Puedes ahorrar más, trabajar más años, o ambas cosas. Empezar ahora sigue siendo mejor que esperar.'],
        ['¿Están garantizadas estas cifras?', 'No. Son ilustraciones y los rendimientos reales varían.']
      ],
      quiz: [
        { p: '¿Por qué la persona que empieza a los 20 termina con mucho más?', o: ['Gana más', 'Su dinero tiene diez años más para capitalizarse', 'No paga impuestos', 'Evita comisiones'], a: 1, why: 'El tiempo extra deja que el crecimiento se construya sobre sí mismo.' },
        { p: '¿Cuál es una buena respuesta si empiezas tarde?', o: ['Rendirte', 'Empezar ya y aportar lo que puedas', 'Esperar unos años', 'Endeudarte'], a: 1, why: 'Cada año de demora cuesta más.' },
        { p: '¿Están garantizadas las cifras del ejemplo?', o: ['Sí', 'No, los rendimientos varían', 'Solo en cuentas Roth', 'Solo en 401(k)'], a: 1, why: 'Las cifras son ilustraciones.' },
        { p: '¿Cuál es la única diferencia entre los dos ahorradores?', o: ['Uno tiene un título', 'Uno ahorra más cada mes', 'Uno empieza diez años antes', 'Uno gana más'], a: 2, why: 'Ahorran lo mismo cada mes, y la única diferencia son diez años.' },
        { p: '¿Cuánto tiene aproximadamente a los 65 quien empieza a los 20 en el ejemplo?', o: ['$400,000', '$760,000', '$24,000', '$360,000'], a: 1, why: 'Empezar a los 20 durante 45 años crece a cerca de $760,000 en la ilustración.' },
        { p: '¿Cuánto tiene aproximadamente a los 65 quien empieza a los 30?', o: ['$24,000', '$760,000', '$400,000', '$360,000'], a: 3, why: 'Empezar a los 30 durante 35 años crece a cerca de $360,000.' },
        { p: '¿Cuál es el costo de esperar diez años en el ejemplo?', o: ['Cerca de $0', 'Cerca de $400,000', 'Cerca de $10,000', 'Cerca de $24,000'], a: 1, why: 'La diferencia entre ambos es de cerca de $400,000.' },
        { p: '¿Por qué quien empezó a los 20 terminó con más del doble?', o: ['Pagó menos impuestos', 'Ahorró el doble cada mes', 'Tenía un sueldo más alto', 'La década extra de capitalización hizo el trabajo'], a: 3, why: 'Depositó solo $24,000 más, pero la década extra de capitalización hizo el trabajo.' },
        { p: '¿Qué puedes hacer si empiezas más tarde?', o: ['Aportar más, trabajar más años, o ambas', 'Rendirte', 'Dejar de ahorrar', 'Pedir prestado'], a: 0, why: 'Si empiezas más tarde, puedes aportar más, trabajar más años o ambas.' },
        { p: '¿Qué afirmación es cierta?', o: ['Una cantidad pequeña que empieza temprano puede superar una grande que empieza tarde', 'Solo importan las cantidades grandes', 'Empezar temprano cuesta más', 'El tiempo no importa'], a: 0, why: 'Una cantidad pequeña que empieza temprano puede superar a una grande que empieza tarde.' }
      ]
    },
    'insurance-1': {
      title: 'Lo básico del seguro médico',
      blocks: [
        { t: 'p', x: 'El seguro médico es confuso sobre todo por su vocabulario. Cuando conoces cinco términos, casi cualquier plan es fácil de comparar.' },
        { t: 'h2', x: 'Los cinco términos' },
        { t: 'p', x: 'La <strong>prima</strong> es lo que pagas cada mes por tener el plan. El <strong>deducible</strong> es lo que pagas por atención antes de que el seguro empiece a compartir los costos. El <strong>copago</strong> es una tarifa fija por una visita o una receta. El <strong>coseguro</strong> es el porcentaje que pagas después del deducible. El <strong>máximo de gastos de bolsillo</strong> es lo máximo que pagas en un año por atención cubierta.' },
        { t: 'example', title: 'Ejemplo: un deducible de $1,000 y 20% de coseguro', amounts: [['Una cuenta de $3,000: pagas primero', '$1,000'], ['Luego el 20% de los $2,000 restantes', '$400'], ['Tu total', '$1,400']] },
        { t: 'card', k: 'insight', x: 'Una prima baja suele venir con un deducible alto. El plan más barato cada mes no siempre es el más barato si necesitas atención.' },
        { t: 'h2', x: 'Estar en la red importa' },
        { t: 'p', x: 'Los planes tienen una red de médicos y hospitales que cobran tarifas más bajas. Atenderte dentro de la red te cuesta menos. La atención fuera de la red puede costar mucho más o no estar cubierta.' },
        { t: 'h2', x: 'Dónde conseguirlo' },
        { t: 'p', x: 'Las fuentes comunes son un plan del empleador, el plan de uno de tus padres (en el que generalmente puedes permanecer hasta los 26 años), el mercado de seguros médicos o Medicaid si calificas. Compara las opciones antes de elegir.' },
        { t: 'card', k: 'mistake', x: 'Quedarte sin seguro para ahorrar dinero. Un solo accidente grave puede costar más que años de primas.' },
        { t: 'card', k: 'try', x: 'Elige el resumen de cualquier plan y encuentra la prima, el deducible y el máximo de gastos de bolsillo.' }
      ],
      glossary: [
        ['Prima', 'El precio mensual de tener el plan.'],
        ['Deducible', 'Lo que pagas antes de que el plan empiece a compartir los costos.'],
        ['Copago', 'Una tarifa fija que pagas por un servicio.'],
        ['Máximo de gastos de bolsillo', 'Lo máximo que pagas en un año por atención cubierta.']
      ],
      faq: [
        ['¿Puedo seguir en el plan de mis padres?', 'Generalmente sí, hasta que cumplas 26 años.'],
        ['¿Una prima baja siempre es mejor?', 'No necesariamente. A menudo significa un deducible más alto.']
      ],
      quiz: [
        { p: '¿Qué es un deducible?', o: ['Tu pago mensual', 'Lo que pagas antes de que el seguro empiece a compartir los costos', 'Una tarifa fija por visita', 'Un crédito fiscal'], a: 1, why: 'Cubres los costos hasta el deducible primero.' },
        { p: '¿Qué es una prima?', o: ['El precio mensual del plan', 'Una tarifa por visita', 'El tope anual', 'Un descuento'], a: 0, why: 'Pagas las primas uses o no la atención.' },
        { p: '¿Por qué quedarse dentro de la red?', o: ['Cuesta menos', 'Lo exige la ley', 'Es más rápido', 'Evita impuestos'], a: 0, why: 'Los proveedores de la red cobran tarifas negociadas más bajas.' },
        { p: 'Un copago es:', o: ['Una tarifa fija por una visita o receta', 'Un porcentaje después del deducible', 'El precio mensual del plan', 'El máximo anual'], a: 0, why: 'Un copago es una tarifa fija por una visita o una receta.' },
        { p: 'El coseguro es:', o: ['El porcentaje que pagas después del deducible', 'Un impuesto', 'Una tarifa fija por visita', 'El precio mensual'], a: 0, why: 'El coseguro es el porcentaje que pagas después del deducible.' },
        { p: 'El máximo de gastos de bolsillo es:', o: ['Tu primera factura', 'Un cargo de receta', 'Tu precio mensual', 'Lo máximo que pagas en un año por la atención cubierta'], a: 3, why: 'Es lo máximo que pagas en un año por la atención cubierta.' },
        { p: 'En el ejemplo (factura de $3,000, deducible de $1,000, coseguro del 20%), pagas en total:', o: ['$1,400', '$600', '$3,000', '$1,000'], a: 0, why: 'Pagas los primeros $1,000 y luego el 20% de los $2,000 restantes, que son $400, para un total de $1,400.' },
        { p: 'Una prima baja suele venir con:', o: ['Un deducible alto', 'Sin red', 'Un plan gratis', 'Sin deducible'], a: 0, why: 'El plan más barato cada mes no siempre es el más barato si necesitas atención.' },
        { p: '¿Por qué importa estar dentro de la red?', o: ['Cancela el deducible', 'Los proveedores de la red cobran tarifas más bajas', 'Lo exige la ley', 'Elimina la prima'], a: 1, why: 'Estar dentro de la red te cuesta menos, mientras que la atención fuera de la red puede costar mucho más o no estar cubierta.' },
        { p: '¿Hasta qué edad puedes mantenerte generalmente en el plan de tus padres?', o: ['21', '18', '26', '30'], a: 2, why: 'Generalmente puedes permanecer en el plan de tus padres hasta los 26 años.' }
      ]
    },
    'insurance-2': {
      title: 'Seguro de inquilino y de auto',
      blocks: [
        { t: 'p', x: 'Dos tipos de seguro importan a muchos jóvenes adultos desde temprano: el seguro de inquilino para tus pertenencias y el seguro de auto si manejas. Ambos te protegen de gastos que de otro modo podrían ser aplastantes.' },
        { t: 'h2', x: 'Seguro de inquilino' },
        { t: 'p', x: 'El seguro de tu casero cubre el edificio, no tus cosas. El <strong>seguro de inquilino</strong> cubre tus pertenencias si te las roban o se dañan, e incluye cobertura de responsabilidad si alguien se lastima en tu casa. Suele ser económico para la protección que da.' },
        { t: 'h2', x: 'Seguro de auto' },
        { t: 'p', x: 'La mayoría de los estados exigen que los conductores tengan <strong>cobertura de responsabilidad civil</strong>, que paga los daños o lesiones que causes a otros. La <strong>cobertura de colisión</strong> cubre los daños a tu propio carro en un choque. La <strong>cobertura integral</strong> cubre cosas como robo, granizo o un árbol caído.' },
        { t: 'example', title: '¿Qué cobertura paga?', amounts: [['Chocas con otro carro', 'Responsabilidad civil'], ['Chocas con un poste', 'Colisión'], ['Te roban el carro', 'Integral']] },
        { t: 'card', k: 'insight', x: 'Un deducible más alto baja tu prima, pero elige solo uno que puedas pagar de tus ahorros mañana mismo.' },
        { t: 'card', k: 'mistake', x: 'Comprar solo la responsabilidad civil mínima para ahorrar. Un accidente grave puede superar los límites mínimos y dejarte debiendo el resto.' },
        { t: 'card', k: 'try', x: 'Pide cotizaciones a al menos tres aseguradoras. Los precios de la misma cobertura pueden variar mucho.' }
      ],
      glossary: [
        ['Seguro de inquilino', 'Cobertura para tus pertenencias y responsabilidad civil en una vivienda alquilada.'],
        ['Responsabilidad civil', 'Cobertura por daño o lesiones que causas a otros.'],
        ['Colisión', 'Cobertura de auto para los daños a tu carro en un choque.'],
        ['Integral', 'Cobertura de auto para hechos que no son choques, como robo o clima.']
      ],
      faq: [
        ['¿El seguro de mi casero cubre mis cosas?', 'No. Cubre el edificio, así que necesitas tu propia póliza de inquilino.'],
        ['¿Cómo puedo bajar mi prima de auto?', 'Compara cotizaciones, pregunta por descuentos y considera un deducible más alto que puedas pagar.']
      ],
      quiz: [
        { p: '¿Qué cubre principalmente el seguro de inquilino?', o: ['El edificio', 'Tus pertenencias y la responsabilidad civil', 'Tu alquiler', 'Tu carro'], a: 1, why: 'El casero asegura el edificio, no tus cosas.' },
        { p: '¿Qué cobertura de auto paga los daños que causas a otros?', o: ['Colisión', 'Integral', 'Responsabilidad civil', 'Asistencia en carretera'], a: 2, why: 'La responsabilidad civil cubre el daño a otros.' },
        { p: 'Una buena forma de ahorrar en el seguro de auto es…', o: ['No tener cobertura', 'Comparar cotizaciones de varias aseguradoras', 'Comprar la primera oferta', 'Mentir en el formulario'], a: 1, why: 'Los precios varían mucho entre compañías.' },
        { p: '¿Qué cubre el seguro de tu casero?', o: ['Tu salud', 'Tus pertenencias', 'El edificio, no tus cosas', 'Tu carro'], a: 2, why: 'El seguro de tu casero cubre el edificio, no tus cosas.' },
        { p: '¿Con qué ayuda la cobertura de responsabilidad del seguro de inquilino?', o: ['Tu alquiler', 'Si alguien se lesiona en tu hogar', 'La reparación de tu carro', 'Tu puntaje de crédito'], a: 1, why: 'El seguro de inquilino incluye cobertura de responsabilidad si alguien se lesiona en tu hogar.' },
        { p: 'La cobertura de responsabilidad paga:', o: ['Tus visitas al médico', 'El robo de tu carro', 'Los daños a tu propio carro', 'Daños o lesiones que causas a otros'], a: 3, why: 'La responsabilidad paga los daños o lesiones que causas a otros.' },
        { p: 'Tu carro se daña por la caída de un árbol. ¿Qué cobertura ayuda?', o: ['Seguro de inquilino', 'Colisión', 'Cobertura integral', 'Responsabilidad'], a: 2, why: 'La cobertura integral cubre cosas como robo, granizo o la caída de un árbol.' },
        { p: 'Chocas contra un poste. ¿Qué cobertura paga tu propio carro?', o: ['Colisión', 'Cobertura integral', 'Seguro de inquilino', 'Responsabilidad'], a: 0, why: 'La colisión cubre los daños a tu propio carro en un choque.' },
        { p: 'Un deducible más alto en el seguro de auto:', o: ['Elimina el riesgo', 'Sube tu prima', 'Baja tu prima pero debes poder pagarlo', 'Es gratis'], a: 2, why: 'Un deducible más alto baja tu prima, pero elige solo uno que puedas pagar con tus ahorros mañana mismo.' },
        { p: '¿Por qué es un error comprar solo la responsabilidad mínima?', o: ['Es más caro', 'Un accidente grave puede superar los límites mínimos', 'Cubre tu carro', 'Los mínimos son ilegales'], a: 1, why: 'Un accidente grave puede superar los límites mínimos y dejarte debiendo el resto.' }
      ]
    },
    'insurance-3': {
      title: 'Cuándo importa el seguro de vida',
      blocks: [
        { t: 'p', x: 'El seguro de vida paga dinero a las personas que elijas si mueres. No es para ti. Es para quienes dependen de tus ingresos. Esa idea decide si lo necesitas.' },
        { t: 'h2', x: 'Quién lo necesita' },
        { t: 'p', x: 'Si nadie depende de tus ingresos, probablemente todavía no lo necesites. Importa más cuando otros dependen de ti: una pareja, hijos o alguien que se quedaría con deudas compartidas, como un préstamo con codeudor.' },
        { t: 'h2', x: 'Temporal vs. de vida entera' },
        { t: 'p', x: 'El <strong>seguro de vida temporal</strong> te cubre por un período fijo, como 20 años, y suele ser mucho más barato. El <strong>seguro de vida entera</strong> dura toda la vida y acumula valor en efectivo, pero cuesta mucho más. Para la mayoría de las personas que necesitan cobertura, el temporal es la opción más simple.' },
        { t: 'example', title: 'Una forma aproximada de calcular la cobertura', amounts: [['Ingreso anual a reemplazar', '$50,000'], ['Años que tu familia lo necesitaría', '10'], ['Cobertura aproximada necesaria', '$500,000']] },
        { t: 'card', k: 'insight', x: 'Comprarlo cuando eres joven y estás sano suele asegurar precios más bajos.' },
        { t: 'card', k: 'mistake', x: 'Comprar una póliza complicada a alguien que gana comisión. Compara opciones y pregunta cuánto cuesta realmente cada una.' },
        { t: 'card', k: 'try', x: 'Haz una lista de quién depende de tus ingresos. Si la lista está vacía, probablemente puedas esperar.' }
      ],
      glossary: [
        ['Seguro de vida', 'Una póliza que paga a los beneficiarios que elijas si mueres.'],
        ['Beneficiario', 'La persona que recibe el pago.'],
        ['Seguro de vida temporal', 'Cobertura por un número fijo de años.'],
        ['Seguro de vida entera', 'Cobertura de por vida que además acumula valor en efectivo, a un costo mayor.']
      ],
      faq: [
        ['¿Necesito seguro de vida como estudiante?', 'Normalmente no, a menos que alguien dependa de tus ingresos o comparta tus deudas.'],
        ['¿Es mejor el temporal o el de vida entera?', 'El temporal es más barato y se ajusta a la mayoría de las necesidades. El de vida entera cuesta más y sirve para situaciones específicas.']
      ],
      quiz: [
        { p: '¿Para quién es principalmente el seguro de vida?', o: ['Para ti', 'Para las personas que dependen de tus ingresos', 'Para el banco', 'Para tu empleador'], a: 1, why: 'Reemplaza ingresos para quienes dependen de ti.' },
        { p: '¿Cuál suele ser más barato?', o: ['El temporal', 'El de vida entera', 'Cuestan lo mismo', 'Ninguno'], a: 0, why: 'El temporal cubre un período fijo a un precio menor.' },
        { p: '¿Cuándo probablemente puedes esperar para comprarlo?', o: ['Cuando alguien depende de tus ingresos', 'Cuando nadie depende de tus ingresos', 'Cuando tienes hijos', 'Cuando eres codeudor de un préstamo'], a: 1, why: 'La necesidad nace de que otras personas dependan de ti.' },
        { p: '¿Para quién es el seguro de vida?', o: ['Para ti, mientras estás vivo', 'Para las personas que dependen de tus ingresos', 'Para tu empleador', 'Para tu banco'], a: 1, why: 'No es para ti. Es para las personas que dependen de tus ingresos.' },
        { p: '¿Quién podría necesitar un seguro de vida?', o: ['Solo los muy ricos', 'Una persona con hijos o un préstamo con cofirmante', 'Alguien sin dependientes', 'Todos automáticamente'], a: 1, why: 'Importa más cuando otros dependen de ti: tu pareja, tus hijos o alguien que quedaría con deudas compartidas.' },
        { p: 'El seguro de vida temporal te cubre:', o: ['Durante un periodo fijo, como 20 años', 'Para siempre', 'Por un día', 'Solo por accidentes'], a: 0, why: 'El seguro temporal te cubre por un periodo fijo y suele ser mucho más barato.' },
        { p: 'El seguro de vida entera suele:', o: ['Costar menos que el de término', 'No tener valor en efectivo', 'Costar mucho más y acumular valor en efectivo', 'Durar un año'], a: 2, why: 'El seguro de vida entera dura toda la vida y acumula valor en efectivo, pero cuesta mucho más.' },
        { p: 'Reemplazar $50,000 al año durante 10 años. ¿Cobertura aproximada?', o: ['$500,000', '$50,000', '$60,000', '$5,000,000'], a: 0, why: '$50,000 por 10 años son aproximadamente $500,000.' },
        { p: '¿Por qué puede ayudar comprarlo joven y sano?', o: ['Suele asegurar precios más bajos', 'Es gratis', 'Es obligatorio', 'Elimina las primas'], a: 0, why: 'Comprar siendo joven y sano suele asegurar precios más bajos.' },
        { p: '¿Qué debes hacer antes de comprar una póliza complicada a un vendedor?', o: ['No leerla', 'Comparar opciones y preguntar cuánto cuesta realmente cada una', 'Firmar de inmediato', 'Pagar en efectivo'], a: 1, why: 'Comprar una póliza complicada a alguien que gana comisión es un error. Compara opciones.' }
      ]
    }
  }
  };
  var C = window.DM_COURSE;
  if (!C) return;
  C.forEach(function (s) {
    var t = ES.sections[s.id];
    if (t) { s.title = t.title; s.summary = t.summary; }
    s.lessons.forEach(function (l) {
      var e = ES.lessons[l.id];
      if (!e) return;
      l.title = e.title; l.blocks = e.blocks; l.glossary = e.glossary; l.faq = e.faq; l.quiz = e.quiz;
    });
  });
})();
