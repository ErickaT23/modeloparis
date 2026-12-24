/* Two Design · Mensajes para enviar por WhatsApp (los usan el admin y el panel de la familia).
   Modelo de XV años: {novios} es el nombre de la quinceañera.
   Variables: {nombre} {pases} {link} {novios} {fecha_limite}
   Formato de WhatsApp: *negrita*  _cursiva_ */
(function () {
  "use strict";
  var DEF = {
    invitacion:
      "*¡Hola, {nombre}!*\n\n" +
      "Con mucha ilusión queremos compartir contigo un momento muy especial: *¡los XV años de {novios}!* 👑\n\n" +
      "Aquí encontrarás su invitación con todos los detalles de esta noche tan importante\n\n" +
      "💌 {link}\n\n" +
      "_Nos hará muy felices contar con tu presencia y celebrar juntos esta nueva etapa de su vida..._\n\n" +
      "Con cariño,\n*{novios} y familia*",
    recordatorio1:
      "*¡Hola, {nombre}!*\n\n" +
      "Esperamos que estés muy bien. Faltan dos semanas para cerrar las confirmaciones de los XV años de {novios} y nos encantaría saber si nos acompañas 👑\n\n" +
      "Puedes confirmar aquí antes del *{fecha_limite}*\n\n" +
      "💌 {link}\n\n" +
      "_¡Nos hará muy felices celebrar esta noche contigo!_\n\n" +
      "Con cariño,\n*{novios} y familia*",
    recordatorio2:
      "*¡Hola, {nombre}!*\n\n" +
      "Te escribimos con mucho cariño porque solo queda una semana para confirmar tu asistencia a los XV años de {novios} 👑\n\n" +
      "Por favor confírmanos antes del *{fecha_limite}* aquí:\n\n" +
      "💌 {link}\n\n" +
      "_Tu presencia es muy importante para nosotros._\n\n" +
      "Con cariño,\n*{novios} y familia*"
  };
  var NAMES = {
    invitacion: "Invitación",
    recordatorio1: "Recordatorio 1 · 2 semanas antes",
    recordatorio2: "Recordatorio 2 · 1 semana antes"
  };
  var VARS = [
    ["{nombre}", "Nombre de la invitación"],
    ["{pases}", "Número de pases"],
    ["{link}", "Link personal de la invitación"],
    ["{novios}", "Nombre de la quinceañera"],
    ["{fecha_limite}", "Fecha límite para confirmar"]
  ];
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* "2027-03-15" → "15 de marzo" */
  function fechaLarga(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    return m ? Number(m[3]) + " de " + MESES[Number(m[2]) - 1] : "";
  }

  function render(tpl, v) {
    v = v || {};
    return String(tpl || "").replace(/\{(nombre|pases|link|novios|fecha_limite)\}/g, function (_, k) {
      return v[k] == null ? "" : String(v[k]);
    });
  }

  /* Link personal: base configurada en el admin, o la dirección del sitio donde se abre */
  function inviteLink(base, id, eventId) {
    var u;
    try { u = new URL(base && /^https?:\/\//i.test(base) ? base : "./", base && /^https?:\/\//i.test(base) ? undefined : location.href); }
    catch (e) { u = new URL("./", location.href); }
    u.hash = "";
    u.search = "";
    u.searchParams.set("id", id);
    if (eventId) u.searchParams.set("eventId", eventId);
    return u.toString();
  }

  window.T2D_MSG = { DEF: DEF, NAMES: NAMES, VARS: VARS, render: render, fechaLarga: fechaLarga, inviteLink: inviteLink };
})();
