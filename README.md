# CERCO Ingeniería

CERCO Ingeniería es la versión de CERCO para **empresas de ingeniería**: ingenierías, oficinas técnicas, instaladoras, constructoras y consultoras. Une candidatos y empresas según el perfil de personalidad DISC del equipo, igual que CERCO dental.

Es una **copia separada** del CERCO dental (`afiguerass/cerco`): el código de partida es el mismo, pero esta versión tiene su propio repositorio, su propia base de datos y sus propios textos. Cambiar una no toca la otra.

## Qué cambia respecto a CERCO dental

| Parte | CERCO dental | CERCO Ingeniería |
| --- | --- | --- |
| Quién contrata | «la clínica» | «la empresa» (en toda la web) |
| Profesiones | Higienistas, auxiliares, odontólogos, ortodoncistas, protésicos, recepción, gerencia | Ingeniero/a · Técnico/a de instalaciones y mantenimiento · Delineante o proyectista · Jefe/a de proyecto u obra · Topografía, calidad o PRL · Administración · Dirección o gerencia |
| Puestos para elegir al crear una oferta | Puestos dentales | 28 puestos de ingeniería en 6 grupos (ingeniería, oficina técnica, proyecto y obra, instalaciones, topografía/calidad/PRL, administración y dirección) |
| Sueldos de referencia | `comun/sueldos.js` dental | 14 puestos de ingeniería con tres tramos por experiencia (ver fuentes dentro del archivo) |
| Convenios sugeridos | Clínicas dentales, centros sanitarios | Ingeniería y oficinas de estudios técnicos (XX Convenio nacional), construcción, metal, consultoría |
| Perfil DISC recomendado por puesto | Higienista I+C, auxiliar S+C… | Jefe/a de proyecto u obra D+I, ingeniero/a C+D, delineante C+S, técnico/a S+C, topografía/calidad/PRL C+D, administración S+C, dirección D+I |
| Verificar la empresa | CIF + registro sanitario | CIF + web de la empresa |
| Colegiación | Odontólogos e higienistas | Ingenieros (Colegio de Ingenieros…) |
| Funciones, preguntas de entrevista, plan de acogida, ejemplos | Dentales | De ingeniería (BIM, cálculo, obra, licitaciones, ordenador y licencias de software…) |
| Base de datos | Firebase `cerco-c5724` | Proyecto de Firebase **nuevo** (hay que crearlo, ver abajo) |

Lo que **no** cambia: el test DISC (mismas preguntas y misma puntuación, solo «pacientes» pasa a «clientes»), el % de encaje, los km por municipio, el vídeo, el CV, Seimian, los plazos de respuesta, el efecto rebote, el contrato y el plan de 90 días.

Por dentro, los nombres técnicos siguen siendo los de CERCO dental (`clinicaId`, colección `clinicas`, archivos en `public/clinica/`…). Así las dos versiones se pueden comparar línea a línea y un arreglo en una se puede pasar a la otra. El usuario nunca ve esos nombres.

## Poner en marcha

### 1. Crear el repositorio en GitHub
1. Crea un repositorio nuevo, por ejemplo `afiguerass/cerco-ingenieria`, y sube esta carpeta a la rama `main`.
2. En GitHub: Settings → Pages → Source → **«GitHub Actions»**.

### 2. Crear el proyecto de Firebase
1. En [console.firebase.google.com](https://console.firebase.google.com): **Añadir proyecto**, por ejemplo `cerco-ingenieria` (plan gratuito Spark).
2. **Authentication** → Método de acceso → activa **Correo electrónico/contraseña** y **Google**.
3. **Authentication** → Configuración → Dominios autorizados → añade `afiguerass.github.io`.
4. **Authentication** → Plantillas → cambia el idioma a **español** (para el correo de recuperar contraseña).
5. **Firestore Database** → Crear base de datos (ubicación europea, p. ej. `eur3`).
6. **Firestore** → Reglas → pega el contenido de `firestore.rules` y publica. Son las mismas reglas que CERCO dental.
7. Configuración del proyecto → Tus apps → **Web (`</>`)** → registra la app y copia los seis valores del bloque `firebaseConfig` en **`public/comun/firebase-config.js`**. Es el único sitio donde hay que ponerlos.

Mientras ese archivo tenga los valores de ejemplo, la web se abre pero no puede crear cuentas ni guardar en la nube.

### 3. Hacer las capturas de referencia (una sola vez)
Las capturas de CERCO dental se han borrado porque enseñaban pantallas dentales. Hasta que haya capturas nuevas, la publicación automática no pasa las pruebas. En un ordenador con Node.js y Java:

```
npm install
cd pruebas
npm install
npx playwright install chromium
npm run capturas:nuevas
```

Revisa las imágenes de `pruebas/capturas/` y súbelas al repositorio. A partir de ahí, `npm test` funciona como en CERCO dental.

## Qué es cada archivo

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | **Lado empresa.** Perfil de la empresa, test DISC del equipo, ofertas, candidatos, solicitudes, entrevistas, contratación, contrato y plan de acogida de 90 días. Código en `public/clinica/`. |
| `candidato.html` | **Lado profesional.** Registro, test DISC, vídeo de presentación, CV, ofertas con su % de encaje y distancia, solicitudes, chat, contrato y «Tu incorporación». Código en `public/profesional/`. |
| `public/comun/firebase-config.js` | Las claves del proyecto de Firebase de esta versión. |
| `public/comun/sueldos.js` | Sueldos de referencia por puesto. |
| `public/clinica/09-cada-profesion.js` | Cómo se agrupan las profesiones en «Candidatos», «Mis ofertas» y «Buscar talento». |
| `public/clinica/13-formulario-oferta.js` | La lista de puestos al crear una oferta. |
| `public/clinica/01d-nueva-oferta-herramientas-y-cuenta.js` | El perfil DISC que Seimian recomienda para cada puesto. |
| `public/clinica/10-lo-que-pide-el-mercado.js` | Funciones típicas de cada profesión, preguntas de entrevista y plan de acogida. |
| `firestore.rules` | Reglas de seguridad de la base de datos (iguales que en CERCO dental). |
| `PROGRESO.md` | Cuaderno de trabajo. Arriba, lo propio de esta versión; debajo, el historial heredado de CERCO dental. |
| `pruebas/` | Pruebas automáticas (no forman parte de la web). Instrucciones en [`pruebas/LEEME.md`](pruebas/LEEME.md). |

## Dónde se guardan los datos

En el proyecto de Firebase de esta versión (paso 2). Inicio de sesión con correo y contraseña, y Google. Un correo = una cuenta, compartida entre el lado empresa y el lado profesional **de esta versión**: una cuenta de CERCO dental no sirve aquí, y al revés.
