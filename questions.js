// The question bank. Each question has:
//   id       unique number
//   domain   D1 to D4, the exam domain it belongs to
//   ref      the public AWS documentation page that supports the answer
//   stem     the question, one string per paragraph, in English and Spanish
//   options  every option with its explanation; `ok: true` marks a correct one
window.QUESTIONS = [
  {
    id: 1,
    domain: 'D1',
    ref: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
    stem: {
      en: [
        'An AWS Lambda function reads payment events from an Amazon SQS standard queue and stores each one in an Amazon DynamoDB table with payment_id as the partition key. Sometimes the queue delivers the same event twice, and the second write replaces fields that another process has already updated.',
        'Which change prevents this with the LEAST effort?'
      ],
      es: [
        'Una función de AWS Lambda lee eventos de pago de una cola estándar de Amazon SQS y guarda cada uno en una tabla de Amazon DynamoDB con payment_id como clave de partición. A veces la cola entrega dos veces el mismo evento, y la segunda escritura reemplaza campos que otro proceso ya había actualizado.',
        '¿Qué cambio lo evita con el MENOR esfuerzo?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Add a condition expression with attribute_not_exists(payment_id) to the PutItem request.',
        es: 'Añadir a la solicitud PutItem una expresión de condición con attribute_not_exists(payment_id).',
        why: {
          en: 'DynamoDB writes the item only if that key does not exist yet, so a repeated event is rejected and nothing is replaced.',
          es: 'DynamoDB escribe el elemento solo si esa clave aún no existe, así que un evento repetido se rechaza y no se reemplaza nada.'
        }
      },
      {
        ok: false,
        en: 'Scan the table for the payment_id before every write and skip the event if it is found.',
        es: 'Recorrer la tabla con Scan en busca del payment_id antes de cada escritura y omitir el evento si aparece.',
        why: {
          en: 'A scan reads the whole table every time, and two copies processed together could both pass the check before either one is written.',
          es: 'Un Scan lee toda la tabla cada vez, y dos copias procesadas a la vez podrían superar la comprobación antes de que se escriba ninguna.'
        }
      },
      {
        ok: false,
        en: 'Increase the message retention period of the queue to 14 days.',
        es: 'Aumentar a 14 días el período de retención de mensajes de la cola.',
        why: {
          en: 'Retention sets how long unread messages are kept. It does not stop a message from being delivered more than once.',
          es: 'La retención define cuánto tiempo se guardan los mensajes sin procesar. No impide que un mensaje se entregue más de una vez.'
        }
      },
      {
        ok: false,
        en: 'Enable point-in-time recovery on the table and restore the overwritten items.',
        es: 'Activar la recuperación a un momento dado en la tabla y restaurar los elementos sobrescritos.',
        why: {
          en: 'This repairs damage after it happens, by restoring to a new table. The duplicate writes would continue.',
          es: 'Esto repara el daño cuando ya ocurrió, restaurando en una tabla nueva. Las escrituras duplicadas continuarían.'
        }
      }
    ]
  },
  {
    id: 2,
    domain: 'D1',
    ref: 'https://docs.aws.amazon.com/redshift/latest/dg/loading-data-copy-job.html',
    stem: {
      en: [
        'A supplier drops new CSV files into an Amazon S3 prefix at irregular times. The files must reach an Amazon Redshift table soon after they arrive. The columns already match the table, and the team does not want to maintain any code or orchestration.',
        'Which solution meets these requirements?'
      ],
      es: [
        'Un proveedor deja archivos CSV nuevos en un prefijo de Amazon S3 a horas irregulares. Los archivos deben llegar a una tabla de Amazon Redshift poco después. Las columnas ya coinciden con la tabla y el equipo no quiere mantener código ni orquestación.',
        '¿Qué solución cumple estos requisitos?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Create an S3 event integration and a COPY JOB with AUTO ON for the prefix.',
        es: 'Crear una integración de eventos de S3 y un COPY JOB con AUTO ON para el prefijo.',
        why: {
          en: 'Redshift detects the new files and runs the COPY command for you. The job is defined once and reuses the same parameters.',
          es: 'Redshift detecta los archivos nuevos y ejecuta el comando COPY por ti. El trabajo se define una vez y reutiliza los mismos parámetros.'
        }
      },
      {
        ok: false,
        en: 'Schedule a COPY command for the whole prefix every hour with the Redshift query scheduler.',
        es: 'Programar cada hora un comando COPY de todo el prefijo con el programador de consultas de Redshift.',
        why: {
          en: 'A plain COPY of the prefix loads the old files again on every run, which duplicates rows, and new files can wait up to an hour.',
          es: 'Un COPY normal del prefijo vuelve a cargar los archivos antiguos en cada ejecución, lo que duplica filas, y los nuevos pueden esperar hasta una hora.'
        }
      },
      {
        ok: false,
        en: 'Send S3 event notifications to an AWS Lambda function that inserts the rows one at a time.',
        es: 'Enviar notificaciones de eventos de S3 a una función de AWS Lambda que inserte las filas una por una.',
        why: {
          en: 'The team would have to maintain the function, and single-row inserts are a slow way to load Redshift.',
          es: 'El equipo tendría que mantener la función, y las inserciones fila por fila son una forma lenta de cargar Redshift.'
        }
      },
      {
        ok: false,
        en: 'Create an external table over the prefix with Amazon Redshift Spectrum.',
        es: 'Crear una tabla externa sobre el prefijo con Amazon Redshift Spectrum.',
        why: {
          en: 'Spectrum queries the files where they are. The data never reaches the Redshift table, which is the requirement.',
          es: 'Spectrum consulta los archivos donde están. Los datos nunca llegan a la tabla de Redshift, que es lo que se pide.'
        }
      }
    ]
  },
  {
    id: 3,
    domain: 'D1',
    ref: 'https://docs.aws.amazon.com/glue/latest/dg/about-triggers.html',
    stem: {
      en: [
        'Two AWS Glue crawlers catalog the sales and inventory folders every night. A Glue job that joins both datasets must start only after the two crawlers finish successfully. The team wants to see the whole run in one place and use only AWS Glue features.',
        'Which steps should a data engineer take?'
      ],
      es: [
        'Dos rastreadores (crawlers) de AWS Glue catalogan cada noche las carpetas de ventas e inventario. Un trabajo de Glue que une ambos conjuntos debe empezar solo cuando los dos rastreadores terminen correctamente. El equipo quiere ver toda la ejecución en un solo lugar y usar únicamente funciones de AWS Glue.',
        '¿Qué pasos debe seguir un ingeniero de datos?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Create a Glue workflow that starts both crawlers with a scheduled trigger.',
        es: 'Crear un flujo de trabajo (workflow) de Glue que inicie ambos rastreadores con un desencadenador programado.',
        why: {
          en: 'A workflow groups the crawlers, the job, and the triggers, and shows the progress of the whole run.',
          es: 'Un flujo de trabajo agrupa los rastreadores, el trabajo y los desencadenadores, y muestra el avance de toda la ejecución.'
        }
      },
      {
        ok: true,
        en: 'Add a conditional trigger that starts the job when ALL the watched crawlers have succeeded.',
        es: 'Añadir un desencadenador condicional que inicie el trabajo cuando TODOS los rastreadores vigilados hayan terminado bien.',
        why: {
          en: 'A conditional trigger can wait for all of its conditions, so the job starts only when both datasets are ready.',
          es: 'Un desencadenador condicional puede esperar a que se cumplan todas sus condiciones, así que el trabajo empieza solo cuando ambos conjuntos están listos.'
        }
      },
      {
        ok: false,
        en: 'Add a conditional trigger that starts the job when ANY of the watched crawlers has succeeded.',
        es: 'Añadir un desencadenador condicional que inicie el trabajo cuando ALGUNO de los rastreadores vigilados haya terminado bien.',
        why: {
          en: 'The job would start after the first crawler and could join new sales with an outdated inventory catalog.',
          es: 'El trabajo empezaría tras el primer rastreador y podría unir ventas nuevas con un catálogo de inventario desactualizado.'
        }
      },
      {
        ok: false,
        en: 'Schedule the job 45 minutes after the crawlers, which is longer than they usually take.',
        es: 'Programar el trabajo 45 minutos después de los rastreadores, más de lo que suelen tardar.',
        why: {
          en: 'A fixed wait does not check anything. The job would still run if a crawler failed or took longer than usual.',
          es: 'Una espera fija no comprueba nada. El trabajo se ejecutaría igual si un rastreador fallara o tardara más de lo normal.'
        }
      },
      {
        ok: false,
        en: 'Increase the maximum concurrency of the job to 2.',
        es: 'Aumentar a 2 la simultaneidad máxima del trabajo.',
        why: {
          en: 'This lets two copies of the same job run together. It does not create a dependency on the crawlers.',
          es: 'Esto permite que dos copias del mismo trabajo se ejecuten a la vez. No crea ninguna dependencia de los rastreadores.'
        }
      }
    ]
  },
  {
    id: 4,
    domain: 'D1',
    ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html',
    stem: {
      en: [
        'A weather station uploads one 40 GB file to Amazon S3 every night over an unreliable internet connection. When the connection drops, the upload script starts the file again from the beginning, and some uploads never finish.',
        'What should a data engineer change to make the uploads reliable?'
      ],
      es: [
        'Una estación meteorológica sube cada noche a Amazon S3 un archivo de 40 GB por una conexión a internet inestable. Cuando la conexión se corta, el script vuelve a empezar el archivo desde el principio, y algunas subidas nunca terminan.',
        '¿Qué debe cambiar un ingeniero de datos para que las subidas sean fiables?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Use multipart upload and retry only the parts that fail.',
        es: 'Usar la carga multiparte y reintentar solo las partes que fallen.',
        why: {
          en: 'Each part is uploaded on its own. After an interruption, only the missing parts are sent again.',
          es: 'Cada parte se sube por separado. Tras una interrupción, solo se vuelven a enviar las partes que faltan.'
        }
      },
      {
        ok: false,
        en: 'Send the file in a single PutObject request with a longer client timeout.',
        es: 'Enviar el archivo en una sola solicitud PutObject con un tiempo de espera mayor en el cliente.',
        why: {
          en: 'A single PUT accepts objects of up to 5 GB, and one interruption would still lose all the progress.',
          es: 'Un solo PUT admite objetos de hasta 5 GB, y una interrupción seguiría haciendo perder todo el avance.'
        }
      },
      {
        ok: false,
        en: 'Enable S3 Versioning so that S3 keeps the data of each incomplete attempt.',
        es: 'Activar S3 Versioning para que S3 conserve los datos de cada intento incompleto.',
        why: {
          en: 'Versioning keeps versions of complete objects. A failed PUT does not create a version that you can continue.',
          es: 'El control de versiones conserva versiones de objetos completos. Un PUT fallido no crea una versión que se pueda continuar.'
        }
      },
      {
        ok: false,
        en: 'Upload the file to the S3 Glacier Deep Archive storage class.',
        es: 'Subir el archivo a la clase de almacenamiento S3 Glacier Deep Archive.',
        why: {
          en: 'The storage class changes the price and the retrieval time, not how the file travels over the network.',
          es: 'La clase de almacenamiento cambia el precio y el tiempo de recuperación, no cómo viaja el archivo por la red.'
        }
      }
    ]
  },
  {
    id: 5,
    domain: 'D1',
    ref: 'https://docs.aws.amazon.com/firehose/latest/APIReference/API_BufferingHints.html',
    stem: {
      en: [
        'An Amazon Data Firehose stream receives about 4 MiB of log data per minute and delivers it to Amazon S3. The buffer is set to 5 MiB and 60 seconds, so the bucket fills with thousands of small files. The logs are analyzed once per day.',
        'Which change produces fewer and larger files with the LEAST effort?'
      ],
      es: [
        'Un flujo de Amazon Data Firehose recibe unos 4 MiB de registros por minuto y los entrega en Amazon S3. El búfer está configurado en 5 MiB y 60 segundos, así que el bucket se llena de miles de archivos pequeños. Los registros se analizan una vez al día.',
        '¿Qué cambio produce menos archivos y más grandes con el MENOR esfuerzo?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Increase the buffer size to 128 MiB and the buffer interval to 900 seconds.',
        es: 'Aumentar el tamaño del búfer a 128 MiB y el intervalo a 900 segundos.',
        why: {
          en: 'Firehose delivers when the first of the two limits is reached. At this rate each file would hold about 60 MiB instead of 4 MiB.',
          es: 'Firehose entrega cuando se alcanza el primero de los dos límites. A este ritmo cada archivo tendría unos 60 MiB en vez de 4 MiB.'
        }
      },
      {
        ok: false,
        en: 'Increase the buffer size to 128 MiB and keep the interval at 60 seconds.',
        es: 'Aumentar el tamaño del búfer a 128 MiB y mantener el intervalo en 60 segundos.',
        why: {
          en: 'The interval would still be reached first, so Firehose would keep writing a file of about 4 MiB every minute.',
          es: 'El intervalo se seguiría alcanzando primero, así que Firehose seguiría escribiendo cada minuto un archivo de unos 4 MiB.'
        }
      },
      {
        ok: false,
        en: 'Create a second Firehose stream and divide the log data between the two.',
        es: 'Crear un segundo flujo de Firehose y repartir los registros entre los dos.',
        why: {
          en: 'Each stream would receive less data, which leads to more files that are even smaller.',
          es: 'Cada flujo recibiría menos datos, lo que genera más archivos y todavía más pequeños.'
        }
      },
      {
        ok: false,
        en: 'Run an Amazon EMR cluster every night to merge the files.',
        es: 'Ejecutar cada noche un clúster de Amazon EMR que combine los archivos.',
        why: {
          en: 'It can merge the files, but the team would maintain a cluster and code to fix something that a setting avoids.',
          es: 'Puede combinar los archivos, pero el equipo mantendría un clúster y código para corregir algo que un ajuste evita.'
        }
      }
    ]
  },
  {
    id: 6,
    domain: 'D2',
    ref: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html',
    stem: {
      en: [
        'A ticket application writes a reservation to an Amazon DynamoDB table and immediately reads it back by its primary key. In a few cases the read returns the old value, although the write was successful.',
        'How can a data engineer make sure that this read returns the latest value?'
      ],
      es: [
        'Una aplicación de entradas escribe una reserva en una tabla de Amazon DynamoDB y la lee de inmediato por su clave primaria. En algunos casos la lectura devuelve el valor anterior, aunque la escritura fue correcta.',
        '¿Cómo puede un ingeniero de datos garantizar que esta lectura devuelva el valor más reciente?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Set ConsistentRead to true in the GetItem request on the table.',
        es: 'Definir ConsistentRead como true en la solicitud GetItem sobre la tabla.',
        why: {
          en: 'Reads are eventually consistent by default. A strongly consistent read reflects all the earlier successful writes.',
          es: 'Las lecturas tienen consistencia eventual de forma predeterminada. Una lectura de consistencia fuerte refleja todas las escrituras correctas anteriores.'
        }
      },
      {
        ok: false,
        en: 'Create a global secondary index and read the reservation from it.',
        es: 'Crear un índice secundario global y leer la reserva desde él.',
        why: {
          en: 'Global secondary indexes support only eventually consistent reads, so the old value could still appear.',
          es: 'Los índices secundarios globales solo admiten lecturas de consistencia eventual, así que aún podría aparecer el valor anterior.'
        }
      },
      {
        ok: false,
        en: 'Read the change from DynamoDB Streams instead of the table.',
        es: 'Leer el cambio desde DynamoDB Streams en lugar de la tabla.',
        why: {
          en: 'All reads from a DynamoDB stream are eventually consistent, and a stream is not meant for looking up one item.',
          es: 'Todas las lecturas de un flujo de DynamoDB son de consistencia eventual, y un flujo no está pensado para buscar un elemento.'
        }
      },
      {
        ok: false,
        en: 'Double the provisioned read capacity of the table.',
        es: 'Duplicar la capacidad de lectura aprovisionada de la tabla.',
        why: {
          en: 'More capacity reduces throttling. It does not change the consistency of a read.',
          es: 'Más capacidad reduce las limitaciones de solicitudes. No cambia la consistencia de una lectura.'
        }
      }
    ]
  },
  {
    id: 7,
    domain: 'D2',
    ref: 'https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html',
    stem: {
      en: [
        'Factory machines write plain text logs to Amazon S3. Each line holds a timestamp, a machine code, and a message in a format that the manufacturer invented. An AWS Glue crawler runs on the logs but cannot recognize their columns.',
        'What should a data engineer do so that the crawler creates a table with the correct columns?'
      ],
      es: [
        'Las máquinas de una fábrica escriben registros de texto plano en Amazon S3. Cada línea contiene una fecha y hora, un código de máquina y un mensaje, en un formato que inventó el fabricante. Un rastreador (crawler) de AWS Glue recorre los registros pero no reconoce sus columnas.',
        '¿Qué debe hacer un ingeniero de datos para que el rastreador cree una tabla con las columnas correctas?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Write a custom classifier with a grok pattern and add it to the crawler.',
        es: 'Escribir un clasificador personalizado con un patrón grok y añadirlo al rastreador.',
        why: {
          en: 'A grok pattern describes each line with named expressions. Glue tries custom classifiers before the built-in ones.',
          es: 'Un patrón grok describe cada línea con expresiones con nombre. Glue prueba los clasificadores personalizados antes que los integrados.'
        }
      },
      {
        ok: false,
        en: 'Rename the log files with the .csv extension and run the crawler again.',
        es: 'Cambiar la extensión de los archivos a .csv y volver a ejecutar el rastreador.',
        why: {
          en: 'The crawler looks at the content of the files. A new name does not turn the lines into comma-separated values.',
          es: 'El rastreador examina el contenido de los archivos. Un nombre nuevo no convierte las líneas en valores separados por comas.'
        }
      },
      {
        ok: false,
        en: 'Run the crawler more often so that it can learn the format from more files.',
        es: 'Ejecutar el rastreador con más frecuencia para que aprenda el formato con más archivos.',
        why: {
          en: 'A crawler applies the same classifiers on every run. It does not learn a format over time.',
          es: 'Un rastreador aplica los mismos clasificadores en cada ejecución. No aprende un formato con el tiempo.'
        }
      },
      {
        ok: false,
        en: 'Give the IAM role of the crawler full access to the AWS Glue Data Catalog.',
        es: 'Dar al rol de IAM del rastreador acceso completo al AWS Glue Data Catalog.',
        why: {
          en: 'The crawler already runs. The problem is the unknown format, not missing permissions.',
          es: 'El rastreador ya se ejecuta. El problema es el formato desconocido, no la falta de permisos.'
        }
      }
    ]
  },
  {
    id: 8,
    domain: 'D2',
    ref: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/elasticache-use-cases.html',
    stem: {
      en: [
        'A cycling app shows a live ranking of 2 million riders by distance. Distances change every second, and the app must return the top 10 riders and the position of any rider within a few milliseconds.',
        'Which data store and structure fit this requirement BEST?'
      ],
      es: [
        'Una aplicación de ciclismo muestra una clasificación en vivo de 2 millones de ciclistas por distancia. Las distancias cambian cada segundo, y la aplicación debe devolver los 10 primeros y la posición de cualquier ciclista en unos pocos milisegundos.',
        '¿Qué almacén de datos y qué estructura se ajustan MEJOR a este requisito?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Amazon ElastiCache for Valkey with a sorted set',
        es: 'Amazon ElastiCache for Valkey con un conjunto ordenado (sorted set)',
        why: {
          en: 'A sorted set keeps unique members in order in memory and updates the ranking each time a score changes.',
          es: 'Un conjunto ordenado mantiene en memoria miembros únicos y en orden, y actualiza la clasificación cada vez que cambia una puntuación.'
        }
      },
      {
        ok: false,
        en: 'Amazon Redshift with distance as the sort key',
        es: 'Amazon Redshift con la distancia como clave de ordenación',
        why: {
          en: 'Redshift is a warehouse for large analytical queries, not for constant small updates and millisecond lookups.',
          es: 'Redshift es un almacén para grandes consultas analíticas, no para pequeñas actualizaciones constantes y búsquedas en milisegundos.'
        }
      },
      {
        ok: false,
        en: 'Amazon S3 with one JSON object per rider',
        es: 'Amazon S3 con un objeto JSON por ciclista',
        why: {
          en: 'S3 cannot sort objects by a value inside them. The app would have to read all of them to build the ranking.',
          es: 'S3 no puede ordenar objetos por un valor que contienen. La aplicación tendría que leerlos todos para crear la clasificación.'
        }
      },
      {
        ok: false,
        en: 'Amazon Athena with a table partitioned by rider',
        es: 'Amazon Athena con una tabla particionada por ciclista',
        why: {
          en: 'Athena runs queries over files, which takes far longer than a few milliseconds, and 2 million partitions would slow it further.',
          es: 'Athena ejecuta consultas sobre archivos, lo que tarda mucho más que unos milisegundos, y 2 millones de particiones lo harían aún más lento.'
        }
      }
    ]
  },
  {
    id: 9,
    domain: 'D2',
    ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-time-control.html',
    stem: {
      en: [
        'An insurance company replicates new claim files from an Amazon S3 bucket to a bucket in another AWS Region. A new policy requires the copies to arrive within 15 minutes, backed by a service level agreement, and the company must be able to monitor the delay.',
        'Which solution meets these requirements?'
      ],
      es: [
        'Una aseguradora replica los archivos nuevos de reclamaciones desde un bucket de Amazon S3 a otro bucket en otra región de AWS. Una política nueva exige que las copias lleguen en 15 minutos, con un acuerdo de nivel de servicio que lo respalde, y la empresa debe poder vigilar el retraso.',
        '¿Qué solución cumple estos requisitos?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Enable S3 Replication Time Control (S3 RTC) in the replication rule.',
        es: 'Activar S3 Replication Time Control (S3 RTC) en la regla de replicación.',
        why: {
          en: 'S3 RTC is designed to replicate 99.9% of new objects within 15 minutes, has an SLA, and includes replication metrics and events.',
          es: 'S3 RTC está diseñado para replicar el 99,9 % de los objetos nuevos en 15 minutos, tiene un SLA e incluye métricas y eventos de replicación.'
        }
      },
      {
        ok: false,
        en: 'Keep standard replication and enable S3 Transfer Acceleration on both buckets.',
        es: 'Mantener la replicación estándar y activar S3 Transfer Acceleration en ambos buckets.',
        why: {
          en: 'Transfer Acceleration speeds up transfers between clients and a bucket. It adds no time commitment to replication.',
          es: 'Transfer Acceleration agiliza las transferencias entre los clientes y un bucket. No añade ningún compromiso de tiempo a la replicación.'
        }
      },
      {
        ok: false,
        en: 'Run an S3 Batch Operations copy job once per day.',
        es: 'Ejecutar una vez al día un trabajo de copia de S3 Batch Operations.',
        why: {
          en: 'A daily job can leave a file without a copy for almost 24 hours.',
          es: 'Un trabajo diario puede dejar un archivo sin copia durante casi 24 horas.'
        }
      },
      {
        ok: false,
        en: 'Move the source bucket to the S3 Intelligent-Tiering storage class.',
        es: 'Pasar el bucket de origen a la clase de almacenamiento S3 Intelligent-Tiering.',
        why: {
          en: 'Intelligent-Tiering lowers the storage cost according to use. It has no effect on the replication time.',
          es: 'Intelligent-Tiering reduce el costo de almacenamiento según el uso. No influye en el tiempo de replicación.'
        }
      }
    ]
  },
  {
    id: 10,
    domain: 'D3',
    ref: 'https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html',
    stem: {
      en: [
        'A marketing analyst uses Amazon Athena to count the distinct visitors in a table with 30 billion rows. The query with COUNT(DISTINCT visitor_id) is slow and sometimes runs out of memory. The analyst accepts a small margin of error.',
        'Which change is the MOST suitable?'
      ],
      es: [
        'Una persona de marketing usa Amazon Athena para contar los visitantes distintos de una tabla con 30 mil millones de filas. La consulta con COUNT(DISTINCT visitor_id) es lenta y a veces se queda sin memoria. Se acepta un pequeño margen de error.',
        '¿Qué cambio es el MÁS adecuado?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Replace the expression with approx_distinct(visitor_id).',
        es: 'Reemplazar la expresión por approx_distinct(visitor_id).',
        why: {
          en: 'The approximate function uses much less memory and runs faster, in exchange for a small error that is acceptable here.',
          es: 'La función aproximada usa mucha menos memoria y es más rápida, a cambio de un pequeño error que aquí es aceptable.'
        }
      },
      {
        ok: false,
        en: 'Add ORDER BY visitor_id to the query.',
        es: 'Añadir ORDER BY visitor_id a la consulta.',
        why: {
          en: 'Sorting adds work and memory use. It does not make the count cheaper.',
          es: 'Ordenar añade trabajo y consumo de memoria. No hace que el conteo sea más barato.'
        }
      },
      {
        ok: false,
        en: 'Add LIMIT 1000 to the query.',
        es: 'Añadir LIMIT 1000 a la consulta.',
        why: {
          en: 'The query returns a single number. LIMIT trims the result, not the rows that must be counted.',
          es: 'La consulta devuelve un solo número. LIMIT recorta el resultado, no las filas que se deben contar.'
        }
      },
      {
        ok: false,
        en: 'Convert the table from Apache Parquet to CSV files.',
        es: 'Convertir la tabla de Apache Parquet a archivos CSV.',
        why: {
          en: 'Parquet lets Athena read only the needed column. With CSV it would have to read every row in full.',
          es: 'Parquet permite que Athena lea solo la columna necesaria. Con CSV tendría que leer completa cada fila.'
        }
      }
    ]
  },
  {
    id: 11,
    domain: 'D3',
    ref: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html',
    stem: {
      en: [
        'A data pipeline publishes the number of processed records to Amazon CloudWatch every 5 minutes. The normal volume is high during working hours and low at night and on weekends. An alarm with a fixed threshold sends false alerts every night.',
        'Which solution detects unusual volumes with the LEAST maintenance?'
      ],
      es: [
        'Una canalización de datos publica en Amazon CloudWatch, cada 5 minutos, el número de registros procesados. El volumen normal es alto en horario laboral y bajo por la noche y los fines de semana. Una alarma con un umbral fijo envía avisos falsos todas las noches.',
        '¿Qué solución detecta volúmenes inusuales con el MENOR mantenimiento?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Create an alarm based on CloudWatch anomaly detection for the metric.',
        es: 'Crear una alarma basada en la detección de anomalías de CloudWatch para la métrica.',
        why: {
          en: 'The model learns the hourly, daily, and weekly patterns of the metric, and the alarm compares each value with the expected range.',
          es: 'El modelo aprende los patrones por hora, día y semana de la métrica, y la alarma compara cada valor con el rango esperado.'
        }
      },
      {
        ok: false,
        en: 'Lower the fixed threshold until the alerts at night stop.',
        es: 'Bajar el umbral fijo hasta que dejen de llegar avisos por la noche.',
        why: {
          en: 'A threshold that suits the quiet hours would miss a serious drop in the middle of a working day.',
          es: 'Un umbral adecuado para las horas tranquilas no detectaría una caída grave en plena jornada laboral.'
        }
      },
      {
        ok: false,
        en: 'Create one alarm per hour of the week and adjust the thresholds by hand.',
        es: 'Crear una alarma por cada hora de la semana y ajustar los umbrales a mano.',
        why: {
          en: 'It could work, but someone would have to maintain 168 thresholds as the volume changes.',
          es: 'Podría funcionar, pero alguien tendría que mantener 168 umbrales a medida que cambia el volumen.'
        }
      },
      {
        ok: false,
        en: 'Publish the metric every second instead of every 5 minutes.',
        es: 'Publicar la métrica cada segundo en lugar de cada 5 minutos.',
        why: {
          en: 'More data points give more detail, but the fixed threshold would still be wrong at night.',
          es: 'Más puntos de datos dan más detalle, pero el umbral fijo seguiría siendo incorrecto por la noche.'
        }
      }
    ]
  },
  {
    id: 12,
    domain: 'D3',
    ref: 'https://docs.aws.amazon.com/redshift/latest/dg/r_WF_LAG.html',
    stem: {
      en: [
        'An Amazon Redshift table has one row per store and month with the total revenue. A report must show, on each row, the revenue of that store in the previous month next to the current one. Every store has a row for every month.',
        'Which SQL expression returns the previous value?'
      ],
      es: [
        'Una tabla de Amazon Redshift tiene una fila por tienda y mes con el total de ingresos. Un informe debe mostrar, en cada fila, los ingresos de esa tienda en el mes anterior junto a los del mes actual. Todas las tiendas tienen una fila para cada mes.',
        '¿Qué expresión SQL devuelve el valor anterior?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'LAG(revenue, 1) OVER (PARTITION BY store_id ORDER BY month)',
        es: 'LAG(revenue, 1) OVER (PARTITION BY store_id ORDER BY month)',
        why: {
          en: 'LAG returns the value from an earlier row of the same partition, in this case one month before for the same store.',
          es: 'LAG devuelve el valor de una fila anterior de la misma partición, en este caso un mes antes para la misma tienda.'
        }
      },
      {
        ok: false,
        en: 'LEAD(revenue, 1) OVER (PARTITION BY store_id ORDER BY month)',
        es: 'LEAD(revenue, 1) OVER (PARTITION BY store_id ORDER BY month)',
        why: {
          en: 'LEAD looks at a later row, so it returns the revenue of the next month.',
          es: 'LEAD mira una fila posterior, así que devuelve los ingresos del mes siguiente.'
        }
      },
      {
        ok: false,
        en: 'LAG(revenue, 1) OVER (ORDER BY month)',
        es: 'LAG(revenue, 1) OVER (ORDER BY month)',
        why: {
          en: 'Without PARTITION BY, the earlier row can belong to another store.',
          es: 'Sin PARTITION BY, la fila anterior puede ser de otra tienda.'
        }
      },
      {
        ok: false,
        en: 'FIRST_VALUE(revenue) OVER (PARTITION BY store_id ORDER BY month ROWS UNBOUNDED PRECEDING)',
        es: 'FIRST_VALUE(revenue) OVER (PARTITION BY store_id ORDER BY month ROWS UNBOUNDED PRECEDING)',
        why: {
          en: 'This always returns the first month of the store, not the month before each row.',
          es: 'Esto siempre devuelve el primer mes de la tienda, no el mes anterior a cada fila.'
        }
      }
    ]
  },
  {
    id: 13,
    domain: 'D4',
    ref: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html',
    stem: {
      en: [
        'A company hires an external vendor that monitors data quality for many customers. The vendor needs to read one Amazon S3 bucket from its own AWS account. The company does not want to share long-term credentials or let another customer of the vendor reach its data by mistake.',
        'Which solution is the MOST secure?'
      ],
      es: [
        'Una empresa contrata a un proveedor externo que vigila la calidad de los datos de muchos clientes. El proveedor necesita leer un bucket de Amazon S3 desde su propia cuenta de AWS. La empresa no quiere compartir credenciales de larga duración ni que otro cliente del proveedor llegue a sus datos por error.',
        '¿Qué solución es la MÁS segura?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Create an IAM role with read access to the bucket that trusts the vendor account and requires an external ID.',
        es: 'Crear un rol de IAM con acceso de lectura al bucket que confíe en la cuenta del proveedor y exija un ID externo.',
        why: {
          en: 'The vendor receives temporary credentials, and the external ID ties the role to this customer. This prevents the confused deputy problem.',
          es: 'El proveedor recibe credenciales temporales, y el ID externo vincula el rol a este cliente. Así se evita el problema del suplente confuso (confused deputy).'
        }
      },
      {
        ok: false,
        en: 'Create an IAM user with read access to the bucket and send its access keys to the vendor in an encrypted file.',
        es: 'Crear un usuario de IAM con acceso de lectura al bucket y enviar sus claves de acceso al proveedor en un archivo cifrado.',
        why: {
          en: 'Encryption protects the delivery only. The keys are still long-term credentials in the hands of a third party.',
          es: 'El cifrado solo protege el envío. Las claves siguen siendo credenciales de larga duración en manos de un tercero.'
        }
      },
      {
        ok: false,
        en: 'Create an IAM role with read access to the bucket that any AWS account can assume.',
        es: 'Crear un rol de IAM con acceso de lectura al bucket que pueda asumir cualquier cuenta de AWS.',
        why: {
          en: 'The credentials would be temporary, but anyone who learns the ARN of the role could read the data.',
          es: 'Las credenciales serían temporales, pero cualquiera que conozca el ARN del rol podría leer los datos.'
        }
      },
      {
        ok: false,
        en: 'Make the bucket public and give the vendor a prefix that is hard to guess.',
        es: 'Hacer público el bucket y dar al proveedor un prefijo difícil de adivinar.',
        why: {
          en: 'A hidden name is not access control. Anyone who finds the address could read the files.',
          es: 'Un nombre oculto no es un control de acceso. Cualquiera que encuentre la dirección podría leer los archivos.'
        }
      }
    ]
  },
  {
    id: 14,
    domain: 'D4',
    ref: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html',
    stem: {
      en: [
        'A web application creates a private report in Amazon S3 for each customer. A customer who has signed in to the application must be able to download only that report, for 15 minutes, without an AWS account. The bucket must stay private.',
        'Which solution meets these requirements with the LEAST effort?'
      ],
      es: [
        'Una aplicación web crea en Amazon S3 un informe privado para cada cliente. Un cliente que ya inició sesión en la aplicación debe poder descargar solo ese informe, durante 15 minutos y sin tener una cuenta de AWS. El bucket debe seguir siendo privado.',
        '¿Qué solución cumple estos requisitos con el MENOR esfuerzo?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Have the application generate a presigned URL for the report that expires after 15 minutes.',
        es: 'Hacer que la aplicación genere una URL prefirmada del informe que caduque a los 15 minutos.',
        why: {
          en: 'A presigned URL gives temporary access to one object with the permissions of its creator. The bucket policy does not change.',
          es: 'Una URL prefirmada da acceso temporal a un objeto con los permisos de quien la crea. La política del bucket no cambia.'
        }
      },
      {
        ok: false,
        en: 'Make the report public and delete it from the bucket after 15 minutes.',
        es: 'Hacer público el informe y borrarlo del bucket a los 15 minutos.',
        why: {
          en: 'During that time anyone with the address could open it, and the requirement is to keep the bucket private.',
          es: 'Durante ese tiempo cualquiera con la dirección podría abrirlo, y se pide mantener el bucket privado.'
        }
      },
      {
        ok: false,
        en: 'Create an IAM user for each customer with access to a single object.',
        es: 'Crear un usuario de IAM para cada cliente con acceso a un solo objeto.',
        why: {
          en: 'IAM users are for people and systems that work with the AWS account. Managing one per customer is a lot of work and creates long-term credentials.',
          es: 'Los usuarios de IAM son para personas y sistemas que trabajan con la cuenta de AWS. Administrar uno por cliente es mucho trabajo y crea credenciales de larga duración.'
        }
      },
      {
        ok: false,
        en: 'Encrypt the report with an AWS KMS key and email the key ID to the customer.',
        es: 'Cifrar el informe con una clave de AWS KMS y enviar por correo el ID de la clave al cliente.',
        why: {
          en: 'A key ID grants no permission. The customer still could not download or decrypt the report.',
          es: 'El ID de una clave no concede ningún permiso. El cliente seguiría sin poder descargar ni descifrar el informe.'
        }
      }
    ]
  },
  {
    id: 15,
    domain: 'D4',
    ref: 'https://docs.aws.amazon.com/config/latest/developerguide/remediation.html',
    stem: {
      en: [
        'A governance rule says that every Amazon S3 bucket in an account must have versioning enabled. Teams create buckets often and sometimes forget the setting. The company wants to find those buckets continuously and correct them without manual work or custom code.',
        'Which steps meet these requirements?'
      ],
      es: [
        'Una norma de gobernanza dice que todos los buckets de Amazon S3 de una cuenta deben tener activado el control de versiones. Los equipos crean buckets a menudo y a veces olvidan ese ajuste. La empresa quiere encontrar esos buckets de forma continua y corregirlos sin trabajo manual ni código propio.',
        '¿Qué pasos cumplen estos requisitos?'
      ]
    },
    options: [
      {
        ok: true,
        en: 'Turn on the AWS Config managed rule s3-bucket-versioning-enabled.',
        es: 'Activar la regla administrada de AWS Config s3-bucket-versioning-enabled.',
        why: {
          en: 'The rule evaluates the buckets and marks the ones without versioning as noncompliant.',
          es: 'La regla evalúa los buckets y marca como no conformes los que no tienen control de versiones.'
        }
      },
      {
        ok: true,
        en: 'Associate the rule with automatic remediation through the AWS-ConfigureS3BucketVersioning runbook.',
        es: 'Asociar a la regla una corrección automática con el runbook AWS-ConfigureS3BucketVersioning.',
        why: {
          en: 'AWS Config runs this AWS Systems Manager Automation runbook on noncompliant buckets, and the runbook enables versioning.',
          es: 'AWS Config ejecuta este runbook de AWS Systems Manager Automation en los buckets no conformes, y el runbook activa el control de versiones.'
        }
      },
      {
        ok: false,
        en: 'Ask each team to complete a checklist after it creates a bucket.',
        es: 'Pedir a cada equipo que complete una lista de comprobación después de crear un bucket.',
        why: {
          en: 'This depends on manual work, which is what the company wants to avoid.',
          es: 'Esto depende del trabajo manual, que es lo que la empresa quiere evitar.'
        }
      },
      {
        ok: false,
        en: 'Enable Amazon S3 Storage Lens and review its dashboard every month.',
        es: 'Activar Amazon S3 Storage Lens y revisar su panel cada mes.',
        why: {
          en: 'Storage Lens reports usage and trends. It does not change the settings of a bucket.',
          es: 'Storage Lens informa sobre el uso y las tendencias. No cambia los ajustes de un bucket.'
        }
      },
      {
        ok: false,
        en: 'Enable S3 server access logging on every bucket.',
        es: 'Activar el registro de acceso al servidor de S3 en todos los buckets.',
        why: {
          en: 'These logs record the requests to a bucket. They neither check nor enable versioning.',
          es: 'Estos registros guardan las solicitudes a un bucket. No comprueban ni activan el control de versiones.'
        }
      }
    ]
  }
]
