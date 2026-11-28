/* ================================================================
   CERCO · SUELDOS DE REFERENCIA (un solo sitio para las cifras)
   ----------------------------------------------------------------
   Referencia orientativa del sector de la ingeniería, en euros brutos
   al año y para jornada completa. Tres tramos por experiencia:
     [hasta 2 años], [de 2 a 5 años], [más de 5 años]
   Para cambiar una cifra, cámbiala aquí: la usan los dos lados
   (sugerencias al crear una oferta, la comparación del sueldo y la
   guía salarial del profesional).
   Sin cifras (bandas: null) = sin sugerencia por ahora.
   Fuentes (revisadas en noviembre de 2026): Indeed (ingeniero/a civil,
   jefe/a de ingeniería, ingeniero/a de planificación), Jooble, Ilerna
   (delineantes), Jobrise (ingeniería civil, MEP y BIM) y las tablas
   del XX Convenio colectivo nacional de empresas de ingeniería y
   oficinas de estudios técnicos. Son cifras orientativas: conviene
   revisarlas con las ofertas reales que vayan entrando en CERCO.
   ================================================================ */
window.CERCO_SUELDOS = {
  titulo: 'Referencia orientativa del sector',
  notaOdonto: '',
  tramos: ['hasta 2 años', 'de 2 a 5 años', 'más de 5 años'],
  // El orden importa: se mira de arriba abajo y vale el primero que encaja con el puesto.
  puestos: [
    { puesto: 'Jefe/a de obra', plural: 'jefes de obra', re: /jef[ea]\S* de obra|director[a]? de obra|encargad/i,
      bandas: [[28000, 34000], [34000, 44000], [44000, 60000]] },
    { puesto: 'Jefe/a de proyecto', plural: 'jefes de proyecto', re: /jef|project manager/i,
      bandas: [[32000, 38000], [38000, 48000], [48000, 65000]] },
    { puesto: 'Coordinador/a BIM', plural: 'coordinadores BIM', re: /bim ?(manager|coordinat)|coordinador\S* bim/i,
      bandas: [[30000, 35000], [35000, 45000], [45000, 55000]] },
    { puesto: 'Director/a técnico/a o gerente', plural: 'directores técnicos', re: /direct|gerent|gerencia|socio/i,
      bandas: [[45000, 55000], [55000, 70000], [70000, 95000]] },
    { puesto: 'Ingeniero/a de caminos o civil', plural: 'ingenieros civiles', re: /ingenier.*(caminos|civil|estructur)|(caminos|civil|estructur).*ingenier/i,
      bandas: [[26000, 32000], [32000, 42000], [42000, 58000]] },
    { puesto: 'Ingeniero/a de telecomunicaciones o software', plural: 'ingenieros de telecomunicaciones y software', re: /ingenier.*(telecom|software|inform[aá]tic|sistemas)|(telecom|software|inform[aá]tic|sistemas).*ingenier/i,
      bandas: [[28000, 34000], [34000, 45000], [45000, 60000]] },
    { puesto: 'Ingeniero/a industrial', plural: 'ingenieros industriales', re: /ingenier.*(industrial|mec[aá]nic|el[eé]ctric|qu[ií]mic|energ|automatiz)|(industrial|mec[aá]nic|el[eé]ctric|qu[ií]mic|energ|automatiz).*ingenier/i,
      bandas: [[27000, 32000], [32000, 42000], [42000, 58000]] },
    { puesto: 'Ingeniero/a', plural: 'ingenieros', re: /ingenier|engineer/i,
      bandas: [[24000, 29000], [29000, 38000], [38000, 50000]] },
    { puesto: 'Topógrafo/a', plural: 'topógrafos', re: /top[oó]graf/i,
      bandas: [[21000, 25000], [25000, 30000], [30000, 38000]] },
    { puesto: 'Técnico/a de PRL', plural: 'técnicos de PRL', re: /\bprl\b|prevenci/i,
      bandas: [[22000, 26000], [26000, 32000], [32000, 40000]] },
    { puesto: 'Técnico/a de calidad', plural: 'técnicos de calidad', re: /calidad|inspector|ensayo|laboratorio/i,
      bandas: [[22000, 26000], [26000, 32000], [32000, 40000]] },
    { puesto: 'Delineante o proyectista', plural: 'delineantes y proyectistas', re: /delinea|proyectist|\bbim\b|\bcad\b|modelad/i,
      bandas: [[19000, 23000], [23000, 27000], [27000, 33000]] },
    { puesto: 'Administrativo/a', plural: 'administrativos', re: /administra|recepci|secretari|contab|compras|licitaci/i,
      bandas: [[17000, 19000], [19000, 22000], [22000, 26000]] },
    { puesto: 'Técnico/a de instalaciones y mantenimiento', plural: 'técnicos de instalaciones', re: /t[eé]cnic|instalador|mantenimiento|montaj|electricista|frigorista|operari/i,
      bandas: [[19000, 22000], [22000, 26000], [26000, 31000]] }
  ]
};
// La referencia de un puesto (por su título), o null si no tiene cifras.
window.CERCO_sueldoDe = function(titulo){
  var t = String(titulo || '');
  if(!t.trim()) return null;
  var l = window.CERCO_SUELDOS.puestos;
  for(var i = 0; i < l.length; i++){
    if(l[i].re.test(t)) return l[i].bandas ? l[i] : null;
  }
  return null;
};
// El rango completo (del mínimo del primer tramo al máximo del último)
window.CERCO_sueldoRango = function(titulo){
  var r = window.CERCO_sueldoDe(titulo); if(!r) return null;
  return [r.bandas[0][0], r.bandas[r.bandas.length - 1][1]];
};
