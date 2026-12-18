# Plan Maestro — Primer Curso de Desarrollo Moderno con IA

## 1. Ficha del curso
- **Público principal:** Principiantes y emprendedores en Venezuela y LATAM que quieren ganar dinero creando y vendiendo software a medida con IA para negocios (público secundario: dueños de negocio que quieren automatizar y crear sus propias herramientas internas).
- **Promesa central:** En 3 semanas aprendes a planificar, construir y publicar aplicaciones web funcionales con IA sin memorizar código — para **generar ingresos** ofreciendo desarrollo a medida a negocios locales o remotos, o **automatizar procesos** en tu propia empresa.
- **Formato:** 100% grabado en cápsulas cortas (10–20 min por video) con liberación semanal (entrega por goteo) + 1 entregable práctico por semana.
- **Herramienta principal:** Antigravity *(+ demostración bonus de OpenCode en el Módulo 2 para mostrar que el método es independiente de la herramienta)*.
- **Proyecto de referencia del instructor:** **Sistema de Reservas + Mini-CRM de clientes**
  - Página pública para que clientes elijan servicio, fecha y hora.
  - Base de datos real con validación de horarios (evitar dobles reservas) e historial de clientes.
  - Panel privado protegido con login para el dueño del negocio.
  - Botón inteligente de confirmación/recordatorio por WhatsApp (`wa.me` dinámico, sin API oficial de Meta).
- **Stack "invisible" sugerido (estandarizado para evitar fricción):** Frontend/Backend web moderno (ej. Next.js o Vite/React) + Supabase (base de datos y autenticación) + Vercel o Cloudflare (despliegue gratuito para empezar).

---

## 2. Temario detallado (3 Módulos / 3 Semanas)

### Módulo 1 (Semana 1): Pensar como desarrollador sin memorizar código
**Objetivo:** Quitar el miedo técnico, entender cómo funciona una app real por dentro y terminar con el plano (Spec) del proyecto y el entorno listo.

1. **El nuevo rol del constructor de software:** Por qué ya no necesitas memorizar sintaxis, pero sí saber leer, dirigir y verificar lo que produce la IA.
2. **Anatomía de una app real (sin jerga):** Frontend, backend, base de datos, APIs y hosting explicados usando el sistema de reservas como mapa.
3. **De idea de negocio a especificación técnica:** Cómo traducir una necesidad real en pantallas, datos y reglas (ej. *no permitir dos citas a la misma hora*).
4. **Tu taller de trabajo:** Instalación y recorrido práctico por Antigravity + lo mínimo indispensable de **Git** (tu botón de "deshacer infinito").
5. **Primera victoria:** Levantar el esqueleto inicial del proyecto en tu computadora y verlo funcionando.

- **Entregable Semana 1:** Especificación (Spec) de 1 página de tu proyecto (propio o adaptación del sistema de reservas) + entorno configurado con el primer prototipo visual corriendo en local.

---

### Módulo 2 (Semana 2): Manos a la acción — Arneses, modelos y construcción iterativa
**Objetivo:** Pasar del *"vibe coding"* caótico a un método repetible para construir por bloques verificables sin que la IA rompa el proyecto.

1. **Modelos vs. Arneses (Harnesses):** Diferencia entre el cerebro (modelo) y las manos (arnés que edita archivos, ejecuta comandos y revisa el navegador). Cuándo usar modelos rápidos vs. modelos de razonamiento.
2. **Contexto y prompting con criterio:** Cómo dar instrucciones claras, usar tu Spec y archivos de reglas, y evitar el "prompt gigante" que lo rompe todo.
3. **Divide y vencerás:** Cómo partir la app en entregas pequeñas e independientes:
   - Catálogo de servicios → Formulario público de reserva → Base de datos e historial de clientes → Panel de administración → Botón de confirmación por WhatsApp (`wa.me`).
4. **Construcción guiada (Datos y lógica real):** Conectar base de datos real y hacer que las reglas del negocio se cumplan.
5. **Verificación, debugging y Git:** Cómo leer un error sin entrar en pánico, pedirle al agente que verifique su propio trabajo (pruebas básicas) y usar commits para nunca perder avances.
6. **Bonus — El método es tuyo, no de la herramienta:** Demostración práctica en **OpenCode** (arnés open source en terminal) aplicando el mismo flujo.

- **Entregable Semana 2:** Versión funcional (v1) de tu aplicación corriendo en local con base de datos y flujos clave operando.

---

### Módulo 3 (Semana 3): De tu computadora a Internet — Despliegue y seguridad práctica
**Objetivo:** Publicar la app en una URL real de forma segura y mantenible, evitando los errores clásicos del código generado por IA.

1. **Secretos y variables de entorno:** Qué datos nunca deben quedar en el código (claves, accesos a base de datos) y cómo configurarlos correctamente.
2. **Seguridad práctica para código generado por IA:** Los 5 fallos típicos del *vibe coding* (panel de admin sin protección, datos expuestos, inputs sin validar) y cómo usar al propio agente para auditar tu app antes de publicar.
3. **Autenticación y permisos:** Proteger el panel privado del negocio mientras la página de reservas sigue siendo pública.
4. **Despliegue moderno sin dolor:** Publicar la app en producción en una URL real (y conectar dominio propio) + flujo seguro para hacer mejoras sin tumbar lo que ya usan tus clientes.
5. **Vida después del lanzamiento:** Cómo revisar logs cuando algo falla, respaldos básicos y control de costos/límites de planes gratuitos y APIs.

- **Entregable Semana 3:** Aplicación publicada en internet, con su panel privado protegido y lista para mostrar como portafolio o entregar a un cliente real.

---

## 3. Estrategia de negocio y lanzamiento (4 semanas — Adaptado a Venezuela)

### Precios
- **Edición Fundadora / Preventa:** **\$39 – \$49 USD** (cupo o fecha limitada para conseguir los primeros 10–25 alumnos y testimonios reales).
- **Precio oficial posterior:** **\$89 USD**.

### Cobro sin pasarelas tradicionales
- **Métodos de pago:** Pago Móvil (Bs) y Binance Pay / USDT.
- **Flujo de venta asistida:** Landing page con botón **"Reservar cupo por WhatsApp"** (mensaje prellenado) → envías datos de Pago Móvil / Binance Pay → alumno envía comprobante → activas su acceso manualmente.

### Alojamiento del curso (sin comisiones de plataformas)
- **Opción rápida:** Videos en YouTube (ocultos) organizados en Notion o canal privado de Telegram.
- **Opción prueba social:** Mini portal privado de alumnos construido con Antigravity (login manual activado al confirmar pago).

### Plan de ejecución en 4 semanas
1. **Semana 1 — Construcción del imán y la web (sin grabar el curso entero aún):**
   - Construir y publicar el proyecto de referencia (Sistema de Reservas + Mini-CRM).
   - Grabar un video demo de 2–3 minutos mostrando la app real funcionando.
   - Publicar landing simple (hecha con Antigravity) con video demo, temario y botón hacia WhatsApp / lista de espera.
2. **Semanas 2 y 3 — Contenido orgánico y preventa (TikTok ~4k + IG):**
   - Publicar 4–6 videos cortos mostrando resultados reales y dolores concretos:
     - *Cómo pasar de cero a vender tu primer sistema web a un negocio usando agentes de IA.*
     - *Por qué nadie te va a pagar por una app hecha en vibe coding (3 errores de seguridad).*
     - *Cómo dividir un proyecto en Antigravity para que la IA no rompa archivos al crecer.*
   - Llevar interesados a un grupo de WhatsApp de prelanzamiento (solo mensajes de admin) o directo al cierre por WhatsApp.
   - Abrir ventana de preventa (5–7 días) a precio de Edición Fundadora (\$39–\$49).
   - *(Opcional)* Pautar \$5–\$10/día **solo** al video orgánico de TikTok/IG que haya tenido mejor respuesta.
3. **Semana 4 — Producción guiada y entrega:**
   - Con los primeros compradores confirmados, grabar y liberar el **Módulo 1**.
   - Semanas siguientes: liberar **Módulo 2** y **Módulo 3** mientras recopilas dudas y testimonios para la versión oficial de \$89.
