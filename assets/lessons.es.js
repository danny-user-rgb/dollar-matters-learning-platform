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
        { p: 'Un amigo dice que hacer un presupuesto es solo para quienes tienen mucho dinero. ¿Cuál es la mejor respuesta?', o: ['Tienes razón, espera a ganar más', 'Los hábitos importan más cuando el dinero escasea, porque hay menos margen para imprevistos', 'Solo importa si tienes deudas', 'Los presupuestos no funcionan'], a: 1, why: 'Cuando el dinero escasea, un imprevisto puede causar problemas serios, así que tener un plan importa todavía más.' }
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
        { p: 'Si tu ingreso es menor que tus gastos, ¿qué suele pasar?', o: ['La diferencia se cubre con deudas o ahorros', 'Nada, todo se equilibra solo', 'Tus gastos bajan solos', 'Tu patrimonio neto sube'], a: 0, why: 'La diferencia hay que cubrirla de alguna forma, y normalmente es pidiendo prestado o gastando ahorros.' }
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
        { p: '¿Qué es una concesión?', o: ['Elegir un uso del dinero significa renunciar a otro', 'Un cargo que cobra un banco', 'Vender algo que tienes', 'Un tipo de impuesto'], a: 0, why: 'Como el dinero es limitado, gastar en una cosa significa no gastar en otra.' }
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
        { p: '¿Qué hace que ahorrar sea automático?', o: ['Revisar tu saldo todos los días', 'Programar una transferencia el día de pago', 'Ahorrar lo que sobre a fin de mes', 'Guardar efectivo en casa'], a: 1, why: 'Una transferencia programada mueve el dinero antes de que tengas oportunidad de gastarlo.' }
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
        { p: '¿Qué es la igualación del empleador?', o: ['Dinero extra que tu empleador agrega cuando aportas a una cuenta de jubilación', 'Un préstamo de tu empleador', 'Un impuesto sobre tu pago', 'Un bono anual'], a: 0, why: 'Es pago extra por aportar, y por eso mucha gente aprovecha al menos la igualación completa.' }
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
        { p: 'Gastas de más una semana. ¿Cuál es la mejor respuesta?', o: ['Dejar de hacer presupuestos', 'Ajustar y seguir', 'Saltarte el mes siguiente', 'Esconder los números'], a: 1, why: 'Una semana no decide el mes. Ajusta y continúa.' }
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
        { p: '¿Cuál de estos es el mejor ejemplo de un deseo?', o: ['El pago mínimo de tu préstamo estudiantil', 'El supermercado', 'Una suscripción de video que casi no ves', 'El seguro de inquilino'], a: 2, why: 'Podrías cancelar un servicio de video sin consecuencias reales, así que pertenece al 30%.' }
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
        { p: '¿Con qué frecuencia es un buen hábito una revisión rápida del dinero?', o: ['Una vez al año', 'Una vez por semana', 'Solo cuando estás estresado', 'Nunca'], a: 1, why: 'Una revisión semanal corta te permite notar los problemas a tiempo.' }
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
        { p: '¿Por qué guardar este dinero aparte de tu cuenta diaria?', o: ['Gana más intereses', 'Para que no se gaste por accidente', 'Lo exige la ley', 'Baja tus impuestos'], a: 1, why: 'El dinero que parece disponible tiende a gastarse.' }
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
        { p: 'Un saldo grande lleva meses en la cuenta de cheques. ¿Qué es lo sensato?', o: ['Dejarlo, porque está seguro', 'Mover el exceso a ahorros, donde puede ganar intereses', 'Retirarlo todo en efectivo', 'Cerrar la cuenta'], a: 1, why: 'El dinero que no vas a usar pronto trabaja más en ahorros.' }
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
        { p: '¿Qué debes confirmar antes de abrir una cuenta de alto rendimiento?', o: ['Que esté asegurada por la FDIC o la NCUA', 'Que tenga una sucursal cerca', 'Que ofrezca talonario de cheques en papel', 'Que el logotipo se vea profesional'], a: 0, why: 'El seguro de depósitos es lo que protege tu dinero si la institución quiebra.' }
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
        { p: 'Te cobraron un cargo que no esperabas. ¿Qué puedes hacer?', o: ['Nada, es definitivo', 'Llamar y pedir amablemente un reembolso', 'Cerrar la cuenta de inmediato', 'Pagarlo dos veces'], a: 1, why: 'Los bancos suelen revertir un cargo la primera vez cuando se les pide.' }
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
        { p: '¿El dinero que inviertes en acciones está cubierto por el seguro de la FDIC?', o: ['Sí, hasta $250,000', 'Sí, si lo vendió el banco', 'No, el seguro de depósitos cubre solo cuentas de depósito', 'Solo los días de semana'], a: 2, why: 'Las inversiones pueden perder valor, y el seguro de depósitos no cubre eso.' }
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
        { p: '¿Dónde es buen lugar para guardar un fondo de emergencia?', o: ['Una sola acción riesgosa', 'Una cuenta de ahorros segura, separada y de fácil acceso', 'Tu cuenta de cheques con tu dinero de gastos', 'Criptomonedas'], a: 1, why: 'Quieres seguridad y acceso rápido, no crecimiento ni riesgo.' }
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
        { p: '¿Qué hace que una meta sea más fácil de alcanzar?', o: ['Un deseo vago', 'Un precio, una fecha y un monto mensual', 'Esperar a tener dinero extra', 'Esconder el saldo'], a: 1, why: 'Los números concretos convierten un deseo en un plan.' }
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
        { p: '¿Por qué empezar con un monto automático pequeño?', o: ['Los montos pequeños ganan más intereses', 'Es más probable que lo mantengas', 'Los bancos lo exigen', 'Evita impuestos'], a: 1, why: 'Un hábito que mantienes vale más que uno grande que cancelas.' }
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
        { p: '¿Consultar tu propio puntaje lo baja?', o: ['Sí, mucho', 'Sí, un poco', 'No', 'Solo los fines de semana'], a: 2, why: 'Mirar tu propio puntaje es una revisión suave sin efecto.' }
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
        { p: 'Encuentras una cuenta que no reconoces. ¿Qué debes hacer?', o: ['Ignorarla', 'Disputarla e investigar un posible fraude', 'Pagarla de todos modos', 'Cerrar tu cuenta bancaria'], a: 1, why: 'Las cuentas desconocidas pueden significar fraude, y debes disputarlas pronto.' }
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
        { p: '¿Por qué es arriesgado pagar solo el mínimo?', o: ['Es ilegal', 'La mayor parte se va en intereses y el saldo casi no baja', 'Cierra tu cuenta', 'Sube tu límite'], a: 1, why: 'Los pagos mínimos pueden alargar un saldo pequeño durante años.' }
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
        { p: '¿Por qué evitar abrir muchas cuentas a la vez?', o: ['Cada solicitud puede causar una pequeña baja y tentarte a gastar de más', 'No está permitido', 'Los bancos las cerrarán', 'Baja tus ingresos'], a: 0, why: 'Despacio y con constancia se construye un historial más sólido.' }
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
        { p: 'Una guía común para la utilización es…', o: ['Por debajo de aproximadamente 30%', 'Exactamente 100%', 'Más de 80%', 'No importa'], a: 0, why: 'Mantenerla por debajo de 30% es una regla práctica común.' }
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
        { p: '¿Por qué un pago mensual más bajo puede costar más en total?', o: ['Termina el préstamo antes', 'El préstamo dura más, así que se acumulan más intereses', 'Los bancos agregan una multa', 'Baja tu puntaje de crédito'], a: 1, why: 'Un plazo más largo da más tiempo para que se acumulen los intereses.' }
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
        { p: '¿Cuál es un buen hábito al pedir prestado?', o: ['Pedir el máximo que ofrecen', 'Pedir solo lo que necesitas', 'Pedir extra para invertir', 'Ignorar los intereses'], a: 1, why: 'Cada dólar prestado debe devolverse con intereses.' }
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
        { p: '¿Qué debes hacer con las deudas que no son tu objetivo?', o: ['Dejar de pagarlas', 'Pagar al menos el mínimo', 'Pagar el doble', 'Cerrar las cuentas'], a: 1, why: 'Los mínimos mantienen las cuentas al día.' }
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
        { p: '¿Puede la deuda “buena” seguir siendo un problema?', o: ['Nunca', 'Sí, si los pagos son demasiado grandes para tus ingresos', 'Solo para negocios', 'Solo con prestamistas privados'], a: 1, why: 'Incluso un préstamo valioso debe caber en tu presupuesto.' }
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
        { p: '¿Con qué debes hacer tu presupuesto?', o: ['El pago bruto', 'El pago neto', 'Tu cheque más alto', 'Tu reembolso de impuestos'], a: 1, why: 'El pago neto es el dinero que realmente puedes gastar.' }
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
        { p: 'Un reembolso grande normalmente significa que…', o: ['El gobierno te hizo un regalo', 'Se retuvo demasiado impuesto durante el año', 'Debes más', 'Tu declaración fue rechazada'], a: 1, why: 'Un reembolso es tu propio dinero que vuelve.' }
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
        { p: '¿Debes rechazar un aumento para evitar un tramo más alto?', o: ['Sí', 'No, igual te quedas con la mayor parte del dinero extra', 'Solo en diciembre', 'Solo si estás casado'], a: 1, why: 'Los tramos más altos solo gravan los dólares adicionales.' }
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
        { p: '¿Cuál es la deducción estándar de 2026 para una persona soltera?', o: ['$6,000', '$12,000', '$16,100', '$32,200'], a: 2, why: '$16,100 es la cifra de 2026 para personas solteras.' }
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
        { p: '¿Cuál es un orden común de prioridades?', o: ['Invertir y luego armar un fondo de emergencia', 'Fondo de emergencia, deudas con intereses altos y luego invertir', 'Solo invertir', 'Solo ahorrar'], a: 1, why: 'Un colchón evita ventas forzadas.' }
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
        { p: '¿Por qué muchos principiantes prefieren los fondos?', o: ['Garantizan ganancias', 'Reparten el dinero entre muchas inversiones', 'No tienen riesgo', 'Evitan impuestos'], a: 1, why: 'Repartir reduce el daño de cualquier fracaso individual.' }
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
        { p: '¿Por qué importan las comisiones?', o: ['No importan', 'Reducen tus rendimientos cada año', 'Aumentan tus rendimientos', 'Solo se aplican a los bonos'], a: 1, why: 'Porcentajes pequeños se convierten en costos grandes con el tiempo.' }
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
        { p: '¿Por qué importa empezar temprano?', o: ['Los bancos lo premian', 'Hay más años para que trabaje la capitalización', 'Baja las comisiones', 'Evita la inflación'], a: 1, why: 'La mayor parte del crecimiento llega en los últimos años.' }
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
        { p: '¿Por qué puede hacer daño vender por pánico?', o: ['Fija una pérdida', 'Solo sube los impuestos', 'Cierra tu cuenta', 'Garantiza una ganancia'], a: 0, why: 'Una caída solo se vuelve pérdida permanente cuando vendes.' }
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
        { p: '¿Qué significa la adquisición de derechos (vesting)?', o: ['Retirar antes de tiempo', 'El tiempo necesario para que los aportes del empleador sean totalmente tuyos', 'Un crédito fiscal', 'Un tipo de fondo'], a: 1, why: 'Los calendarios de vesting premian que te quedes con el empleador.' }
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
        { p: '¿Cuál es el límite de aportes a la IRA en 2026?', o: ['$2,000', '$5,000', '$7,500', '$24,500'], a: 2, why: '$7,500 es el límite de 2026.' }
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
        { p: '¿Cuál es una respuesta sana ante una meta grande?', o: ['No hacer nada', 'Empezar poco a poco y subir los aportes con el tiempo', 'Endeudarte', 'Esperar un aumento'], a: 1, why: 'Los aportes constantes y la capitalización hacen gran parte del trabajo.' }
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
        { p: '¿Están garantizadas las cifras del ejemplo?', o: ['Sí', 'No, los rendimientos varían', 'Solo en cuentas Roth', 'Solo en 401(k)'], a: 1, why: 'Las cifras son ilustraciones.' }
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
        { p: '¿Por qué quedarse dentro de la red?', o: ['Cuesta menos', 'Lo exige la ley', 'Es más rápido', 'Evita impuestos'], a: 0, why: 'Los proveedores de la red cobran tarifas negociadas más bajas.' }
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
        { p: 'Una buena forma de ahorrar en el seguro de auto es…', o: ['No tener cobertura', 'Comparar cotizaciones de varias aseguradoras', 'Comprar la primera oferta', 'Mentir en el formulario'], a: 1, why: 'Los precios varían mucho entre compañías.' }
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
        { p: '¿Cuándo probablemente puedes esperar para comprarlo?', o: ['Cuando alguien depende de tus ingresos', 'Cuando nadie depende de tus ingresos', 'Cuando tienes hijos', 'Cuando eres codeudor de un préstamo'], a: 1, why: 'La necesidad nace de que otras personas dependan de ti.' }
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
