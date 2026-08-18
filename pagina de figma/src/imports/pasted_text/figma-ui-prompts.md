Para balancear de forma perfecta tus 22 pantallas de Figma con la lógica técnica que acabamos de escribir para los Casos de Uso, necesitamos estructurar una guía de diseño de UI basada en prompts. Esto le va a indicar a la IA de Figma (o a vos de forma manual) qué elementos visuales, inputs, botones y flujos de navegación (Atrás / Cerrar Sesión) debe tener cada interfaz para que el prototipo sea un reflejo exacto de la tesis.

A continuación, tenés el desglose de los 22 prompts estructurados por bloques operativos. Están optimizados con terminología de diseño UI/UX para que Figma los procese de manera limpia y ordene los componentes.

Bloque 1: Acceso, Registro y Control Central
Pantalla 1: Login
Elementos obligatorios en la UI:

Caja de texto para el Email corporativo (Input_User).

Caja de texto enmascarada para la Contraseña (Input_Password).

Botón de acción principal destacado: "Ir al Dashboard" (enruta a Pantalla 3).

Botón secundario de texto: "Registrarse" (enruta a Pantalla 2).

Restricción de Flujo: Sin botón Volver.

Prompt para Figma AI:

/generate a professional, clean enterprise login screen for a web app called SIMAPA. Include a central white card over a neutral gray background. Inside the card, place a top header with the app logo, a text input field for "Email Corporativo", an obscured password input field for "Contraseña", and a prominent primary action button labeled "Ir al Dashboard". Below the button, add a secondary plain text link centered that says "Registrarse". Ensure there are no back or return buttons on this interface.

Pantalla 2: Registro de Empresa
Elementos obligatorios en la UI:

Formulario con inputs para: Razón Social (String), CUIT (Integer), Email Corporativo, Teléfono.

Cajas enmascaradas: Contraseña y Confirmar Contraseña.

Botón primario: "Registrar Empresa" (enruta a Pantalla 3).

Botón secundario de cancelación: "Cancelar" (enruta a Pantalla 1).

Restricción de Flujo: Sin botón Volver.

Prompt para Figma AI:

/generate an enterprise registration form layout. Vertical stack containing text fields for "Razón Social", "CUIT (11 dígitos)", "Email Institucional", "Teléfono de Administración", "Contraseña", and "Confirmar Contraseña". At the bottom, place two horizontally aligned actions: a primary filled button on the right labeled "Registrar Empresa" and a secondary outlined button on the left labeled "Cancelar". The interface must not contain any back arrow or top navigation return elements.

Pantalla 3: Dashboard Central
Elementos obligatorios en la UI:

Barra superior (Navbar) con el botón "Cerrar Sesión" (enruta a Pantalla 1) y un contador visual de notificaciones activas (Ícono de campana).

Tarjetas superiores de métricas rápidas (KPIs): Total Nodos (Integer) y Alertas Críticas (Integer).

Grilla central (Grid de 2x5 o 3x4) con 10 botones interactivos de navegación con íconos para cada módulo secundario.

Prompt para Figma AI:

/generate a modern Web App Dashboard layout. Top navigation bar includes an app logo on the left, an interactive bell icon with a red badge notification counter, and a "Cerrar Sesión" flat button on the far right. Below the navbar, feature a KPI summary section with two large data cards: "Nodos Activos en Línea" and "Alertas Críticas del Sistema". The main section must contain a structured grid displaying 10 interactive modular cards acting as navigation buttons, each featuring a specific icon and a clear text label for system modules.

Bloque 2: Gestión de Perfiles, Nodos IoT y Telemetría
Pantalla 4: Perfil de Usuario (PerfilUsuario)
Elementos obligatorios en la UI: Button Volver (va a P3), cajas de edición de datos personales (Nombre, Apellido, Teléfono), inputs de cambio de clave, botón "Guardar Cambios".

Prompt para Figma AI:

/generate a user profile settings page. Top-left features an interactive "Volver" button with a left arrow icon that points to the Dashboard. The main layout is a two-column form layout: left column contains editable fields for "Nombre", "Apellido", and "Teléfono de Contacto"; right column contains fields for "Nueva Contraseña" and "Verificar Contraseña". Include a prominent green primary button at the bottom right corner labeled "Guardar Cambios".

Pantalla 5: Gestión de Nodos (GestionNodos)
Elementos obligatorios en la UI: Button Volver (va a P3), barra de búsqueda/filtrado, tabla o grilla de dispositivos mostrando Alias, MAC Address, Lote asignado y Badge de estado (Online/Offline), botón flotante o destacado "Vincular Nuevo Nodo" (va a P6).

Prompt para Figma AI:

/generate an IoT device inventory management screen. Top bar contains a "Volver" navigation button to the Dashboard and a search input field labeled "Filtrar por dirección MAC o Estado". Below, display a clean datatable with columns: Alias, Dirección MAC, Lote Asignado, and Estado de Red. The state column uses colored pill tags: green for "Online" and red for "Offline". Add a prominent primary action button at the top right labeled "Vincular Nuevo Nodo".

Pantalla 6: Asistente de Nodo (AsistenteNodo)
Elementos obligatorios en la UI: Button Volver (va a P5), formulario secuencial (Stepper o pasos), inputs para Alias, MAC Address y Dropdown selector de Lotes activos. Botón de acción "Registrar e Inicializar Nodo".

Prompt para Figma AI:

/generate a guided wizard form for provisioning a new IoT device. Top-left has a "Volver" link returning to the node list view. Center card features a sequential step form layout. Inputs required: text field for "Alias del Dispositivo", a masked text input for "Dirección MAC (XX:XX:XX:XX:XX:XX)", and a custom dropdown selector element labeled "Asignar a Lote Hidropónico". Bottom action button labeled "Registrar e Inicializar Nodo".

Pantalla 7: Telemetría en Tiempo Real (TelemetriaReal)
Elementos obligatorios en la UI: Button Volver (va a P3), panel de selectores de lote, cuadrícula de componentes visuales tipo "Gauges" (gráficos de aguja o dona) de actualización viva para Temperatura (°C), Humedad (%), pH (Float) y Electroconductividad (mS/cm).

Prompt para Figma AI:

/generate a real-time data monitoring view for environmental sensors. Top-left navbar has a "Volver" button. Include a layout with 4 large grid blocks acting as telemetry panels. Each panel contains a dashboard-style circular gauge and big digital typography displaying values: Temperatura (24.5°C), Humedad Relativa (65%), pH del Sustrato (6.2), and Electroconductividad (1.8 mS/cm). Ensure a modern dark-mode aesthetic for high visibility.

Bloque 3: Módulo Analítico e Infraestructura de Alertas
Pantalla 8: Gráficos Históricos (GraficosHistoricos)
Elementos obligatorios en la UI: Button Volver (va a P3), selectores de rango de fecha (Date Picker), dropdown de Lotes, área central contenedora de un gráfico de líneas continuas (Line Chart) interactivo para series temporales.

Prompt para Figma AI:

/generate a data analytics screen with time-series charts. Top section contains a "Volver" button, a date-range picker filter, and a dropdown menu to select specific cultivation lots. The main body features a large, interactive area displaying a smooth multi-line chart tracking historical temperature and humidity levels over a 30-day timeline with a hover tooltip element.

Pantalla 9: Comparativa de Lotes (ComparativaLotes)
Elementos obligatorios en la UI: Button Volver (va a P3), dos dropdowns paralelos (Selector Lote A y Selector Lote B), selector de variable física, gráfico de líneas superpuestas espejado con dos referencias de color.

Prompt para Figma AI:

/generate a comparative data visualization interface. Includes a top "Volver" button. Below, design a split control bar featuring two identical dropdown menus labeled "Lote de Referencia A" and "Lote de Contraste B", next to a segmented button selector for metrics (pH, EC, Temp). The center layout contains a dual line chart overlaying two contrasting colored curves (e.g., blue curve vs green curve) for variance analysis.

Pantalla 10: Salud del Sustrato (SaludSustrato)
Elementos obligatorios en la UI: Button Volver (va a P3), velocímetro digital central con indicador de porcentaje de estabilidad radicular, cuadro de texto para diagnóstico clínico, gráfico de dispersión de puntos (Scatter Plot) de cuadrantes pH vs EC.

Prompt para Figma AI:

/generate a biochemical health analytics dashboard for crop substrates. Top navigation includes a "Volver" element. Feature a central circular gauge chart showing a percentage index for "Estabilidad Radicular". To its right, place a distinct card block containing diagnostic text and an alert box for agricultural recommendations. Below, insert a small scatter plot diagram representing the cross-analysis of pH versus Electroconductivity.

Pantalla 11: Configuración de Umbrales (ConfiguracionUmbrales)
Elementos obligatorios en la UI: Button Volver (va a P3), lista de variables con inputs numéricos dobles (Mínimo y Máximo) y deslizadores (Sliders) para fijar las tolerancias de control ambiental. Botón "Guardar Configuración".

Prompt para Figma AI:

/generate an threshold configuration management interface. Top-left has a "Volver" action. The main section displays a vertical rows layout for each metric (Temp, Humidity, pH, EC). Each row consists of a title, a horizontal range slider component, and twin numeric input fields for setting the "Límite Mínimo" and "Límite Máximo". Bottom-right features a primary button for "Guardar Configuración de Umbrales".

Pantalla 12: Centro de Notificaciones (CentroNotificaciones)
Elementos obligatorios en la UI: Button Volver (va a P3), barra de herramientas con botón "Marcar todas como leídas", listado cronológico tipo bandeja de entrada con tarjetas de eventos filtradas por colores de severidad (Rojo, Amarillo, Azul).

Prompt para Figma AI:

/generate a clean notification center inbox UI. Top header features a "Volver" navigation command on the left and a utility link button for "Marcar todas como leídas" on the right. Below, display a vertical timeline stream of alert cards. Each card must include a timestamp, descriptive notification text, and an explicit left border color strip based on severity: dark red for critical errors, amber yellow for warnings, and solid blue for system information.

Pantalla 13: Alertas Inteligentes (AlertasInteligentes)
Elementos obligatorios en la UI: Button Volver (va a P3), panel interactivo de tarjetas de desvío activas en color rojo parpadeante o destacado, botón en cada tarjeta "Mitigar Alerta" que despliega un modal web con área de texto para comentarios de acción correctiva.

Prompt para Figma AI:

/generate a critical system alert mitigation screen. Top bar contains a "Volver" button. The workspace renders grid cards representing unresolved environmental anomalies in bold red borders. Every card details the sensor violation data and features a clear button labeled "Mitigar Alerta". Design an overlay modal window component that appears when the button is clicked, showing a textarea input for "Comentario de Acción Correctiva" and a "Confirmar Mitigación" button.

Bloque 4: Inteligencia Artificial y Parámetros Genéticos
Pantalla 14: Recomendaciones Agronómicas (Recomendaciones)
Elementos obligatorios en la UI: Button Volver (va a P3), panel numérico con el valor calculado del VPD (Float), listado de tarjetas interactivas de sugerencias emitidas por el sistema experto con botones para "Marcar como leída".

Prompt para Figma AI:

/generate an expert system agronomic recommendation view. Includes a top "Volver" element. Feature a prominent horizontal analytics banner presenting the current calculated VPD (Vapor Pressure Deficit) value as a floating point number. Underneath, render a sequence of clean text block cards containing machine-generated cultivation suggestions, each finishing with an interactive outline button labeled "Marcar como leída".

Pantalla 15: Retroalimentación de Modelos ML (RetroalimentacionML)
Elementos obligatorios en la UI: Button Volver (va a P3), panel de KPI con porcentaje de precisión de la IA, tabla interactiva de predicciones históricas con interruptores (Toggle Switches) booleanos de validación y área de comentarios de reentrenamiento.

Prompt para Figma AI:

/generate a machine learning model feedback loop dashboard. Includes a top "Volver" link. Top header includes an analytical widget showing the model version name and a big percentage counter for "Tasa de Precisión Algorítmica". The lower space holds a data log table of past predictive events. Each table row features an interactive binary toggle switch for validation (True/False) and an inline text field input for engineer comments.

Pantalla 16: Parámetros de Genética (ParametrosGenetica)
Elementos obligatorios en la UI: Button Volver (va a P3), tabla del catálogo de cepas activas, botón "Agregar Nueva Variedad Genética" que habilita un formulario con campos para Nombre de Cepa (String), inputs flotantes para porcentajes de CBD/THC e input numérico para horas de fotoperiodo.

Prompt para Figma AI:

/generate a botanical strain genetics specification repository screen. Top section contains a "Volver" button and a primary action button labeled "Agregar Nueva Variedad Genética". Center presents a detailed profile list grid showing cataloged strains. Design an inline expansion card form containing data inputs for "Nombre de la Cepa", numeric percentage inputs for "Concentración Objetivo CBD" and "Concentración Objetivo THC", and an integer spinner control for "Horas de Fotoperiodo Requeridas".

Bloque 5: Auditoría y Certificación Documental (Tratamiento Especial P22)
Pantalla 22: Módulo de Auditoría (Auditoria) - Pantalla de Transición
Elementos obligatorios en la UI:

Button Volver (va a P3).

Indicador central gráfico de consistencia (Badge dinámico circular Verde/Rojo).

Menú lateral o de grilla bloqueado dinámicamente que contiene los 5 comandos de enrutamiento hacia los módulos derivados: Libro de Campo (P17), Gestión de Lotes (P18), Configurador de Reportes (P19), Previsualización GlobalG.A.P. (P20) y Exportación de Datos (P21). Los botones cambian visualmente de estado Disabled (atenuado) a Active al dar positivo el chequeo.

Prompt para Figma AI:

/generate an enterprise data audit control interface that acts as a transition and routing dashboard. Top left contains a "Volver" element to the Dashboard. The upper center features a large circular status verification badge (renders in glowing green for success or dark red for error). Below this panel, layout an exclusive vertical sidebar menu block or button stack containing 5 distinct navigation items: "Libro de Campo Digital", "Gestión Operativa de Lotes", "Configurador de Reportes", "Previsualización GlobalG.A.P.", and "Exportación Consolidada de Datos". Show these navigation elements in a semi-transparent disabled state UI overlay until the main status badge confirms data integrity.

Pantalla 17: Libro de Campo Digital (LibroCampo)
Elementos obligatorios en la UI: Button Volver (va a P22), visualizador tipo hoja de documento legal con el registro cronológico de intervenciones botánicas, botón destacado "Cerrar y Firmar Libro de Campo" que despliega un modal de ingreso de contraseña criptográfica.

Prompt para Figma AI:

/generate a regulatory logbook document interface representing a digital farm book. Top bar holds a "Volver" button linked back to the Audit view. The body renders a clean layout styled like an official legal paper document, listing chronological data rows of crop interventions with timestamps and staff names. The footer contains a bold accent button centered labeled "Cerrar y Firmar Libro de Campo" which triggers a password confirmation modal overlay.

Pantalla 18: Gestión de Lotes (GestionLotes)
Elementos obligatorios en la UI: Button Volver (va a P22), grilla segmentada de campañas operativas (Activas/Cerradas). Cada fila activa posee el comando "Finalizar Lote por Cosecha" que abre un prompt modal para ingresar el peso en gramos de la biomasa (Integer).

Prompt para Figma AI:

/generate a cultivation lot lifecycle management screen. Top bar includes a "Volver" element returning to the Audit dashboard. Design a dual-tab selector dividing workspaces into "Lotes Activos en Producción" and "Historial de Lotes Finalizados". Rows under active lots must feature a prominent button action for "Finalizar Lote por Cosecha", which overlay a dialogue box requiring an integer text input for entering "Masa Total Cosechada (Gramos)".

Pantalla 19: Configurador de Reportes (ConfiguradorReportes)
Elementos obligatorios en la UI: Button Volver (va a P22), grupo de casillas de verificación (Checkboxes) para seleccionar qué variables incluir en el informe, botones de opción (Radio Buttons) para el tipo de archivo (Excel, CSV, PDF), botón "Guardar Plantilla de Reporte".

Prompt para Figma AI:

/generate a custom report parameter configuration form view. Top includes a "Volver" action. Main interface is an advanced card form featuring a column group of modern checkboxes to select included metrics (Temperatura, Humedad, pH, EC, Alertas). Below, add a horizontal radio button group row for selecting the output format (PDF, Excel, CSV). Complete the layout with a secondary button for "Guardar Plantilla de Reporte".

Pantalla 20: Previsualización GlobalG.A.P. (PrevisualizacionGlobalGAP)
Elementos obligatorios en la UI: Button Volver (va a P22), maqueta interactiva simulación de reporte internacional dividida por capítulos de conformidad regulativa, paneles desplegables (Accordions) con indicadores de strings de cumplimiento.

Prompt para Figma AI:

/generate an international agricultural quality standard preview dashboard for GlobalG.A.P. regulations. Top navigation features a "Volver" step-back element. The screen represents a rich documentation layout structured into drop-down accordion rows for each chapter of the compliance checklist. Each row includes compliance status text badges (e.g., green "CONFORME" text label pills) and clear summaries of data logs.

Pantalla 21: Exportación de Datos (ExportacionDatos)
Elementos obligatorios en la UI: Button Volver (va a P22), panel de botones gráficos con íconos de formato de archivo de gran escala (Excel, CSV, PDF), botón de acción de alta prioridad "Iniciar Descarga de Archivo Consolidado" que simula bloqueo de interfaz con un Spinner de carga.

Prompt para Figma AI:

/generate a file export control console. Top-left includes a "Volver" element to the Audit screen. The workspace layout displays three large horizontal graphic icon tiles representing export formats: Microsoft Excel sheet icon, flat CSV file icon, and Adobe PDF document icon. Below the selection matrix, center a prominent primary download button labeled "Iniciar Descarga de Archivo Consolidado". Show a loading spinner icon state option over the button block.