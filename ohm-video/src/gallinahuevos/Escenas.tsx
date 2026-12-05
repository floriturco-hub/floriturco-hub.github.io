import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gallinahuevos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  granja: 3.27, // granja
  dia: 5.05, // día
  final: 7.20, // final
  ovulan: 11.05, // ovulan
  ovulo: 13.31, // óvulo
  yema: 16.14, // yema
  oviducto: 17.49, // oviducto
  cascara: 20.14, // cáscara
  veinticuatro: 21.67, // veinticuatro
  embrion: 26.33, // embrión
  yp: 27.05, // ¿Y
  contraluz: 28.80, // contraluz
  venas: 32.44, // venas
  eso: 34.04, // eso
  fin: 36.66, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🐔", x: 540, y: 1060, s: 300 },
  { e: "🥚", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.granja], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Singallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.granja, T.ovulan], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐔", x: 330, y: 1080, s: 170, d: T.granja, mov: "late" },
        { e: "🥚", x: 750, y: 1080, s: 170, d: T.dia },
      ]}
      bucle={{ d: T.final, hasta: T.ovulan, texto: "cómo saber si tiene pollito: al final" }}
    />
  );
};

export const E1Unovulo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ovulan, T.oviducto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ovulan, "como la ovulación"], [T.ovulo, "libera un óvulo"], [T.yema, "ese óvulo es la yema"]]}
      piezas={[
        { e: "🔄", x: 330, y: 1000, s: 150, d: T.ovulan, mov: "flota" },
        { e: "🟡", x: 750, y: 1000, s: 150, d: T.ovulo, mov: "crece" },
        { e: "🍳", x: 540, y: 1290, s: 150, d: T.yema, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.yema, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elrecorrid: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oviducto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.oviducto, "baja por el oviducto"], [T.cascara, "clara, membranas y cáscara"], [T.veinticuatro, "tarda 24 horas"], [T.embrion, "sin gallo, sin embrión"]]}
      piezas={[
        { e: "⬇️", x: 330, y: 1000, s: 135, d: T.oviducto, mov: "sube" },
        { e: "🥚", x: 750, y: 1000, s: 135, d: T.cascara, mov: "izq" },
        { e: "24 h", x: 330, y: 1290, s: 101, d: T.veinticuatro, mov: "crece", txt: true, color: C.cyan },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.embrion, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.embrion, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.embrion, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Acontraluz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo saberlo?"], [T.contraluz, "mirando a contraluz"], [T.venas, "muestra venas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔦", x: 750, y: 1000, s: 150, d: T.contraluz },
        { e: "🩸", x: 540, y: 1290, s: 150, d: T.venas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.venas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.venas+0.8, texto: "🥚 huevo sin gallo = sin pollito" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
