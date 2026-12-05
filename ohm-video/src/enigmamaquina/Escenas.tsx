import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/enigmamaquina/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  alemanes: 4.00, // alemanes
  escribir: 6.33, // escribir
  final: 7.93, // final
  rotores: 12.51, // rotores
  billones: 14.91, // billones
  dia: 17.96, // día
  polacos: 20.07, // polacos
  turing: 21.09, // Turing
  bombas: 23.64, // bombas
  dos: 27.64, // dos
  yp: 28.66, // ¿Y
  misma: 31.78, // misma
  tiempo: 35.13, // tiempo
  eso: 36.07, // eso
  fin: 37.96, // FIN
};

const FONDO = "#1A1A1E";
const P: Pieza[] = [
  { e: "🔐", x: 540, y: 1060, s: 300 },
  { e: "⚙️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.alemanes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Mensajesse: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alemanes, T.rotores], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🇩🇪", x: 330, y: 1080, s: 170, d: T.alemanes, mov: "late" },
        { e: "⌨️", x: 750, y: 1080, s: 170, d: T.escribir },
      ]}
      bucle={{ d: T.final, hasta: T.rotores, texto: "qué error ayudó: al final" }}
    />
  );
};

export const E1Losrotores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rotores, T.polacos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rotores, "unos rotores giraban"], [T.dia, "cambiaba cada día"]]}
      piezas={[
        { e: "⚙️", x: 330, y: 1000, s: 150, d: T.rotores, mov: "flota" },
        { e: "billones de claves", x: 750, y: 1000, s: 112, d: T.billones, mov: "crece", txt: true, color: C.yellow },
        { e: "📅", x: 540, y: 1290, s: 150, d: T.dia, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.dia, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasbombas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.polacos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.polacos, "matemáticos polacos"], [T.turing, "Alan Turing"], [T.bombas, "máquinas llamadas bombas"], [T.dos, "unos dos años"]]}
      piezas={[
        { e: "🇵🇱", x: 330, y: 1000, s: 135, d: T.polacos, mov: "sube" },
        { e: "👨‍💻", x: 750, y: 1000, s: 135, d: T.turing, mov: "izq" },
        { e: "💣", x: 330, y: 1290, s: 135, d: T.bombas, mov: "der" },
        { e: "2 años", x: 750, y: 1290, s: 101, d: T.dos, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.dos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elerror: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el error?"], [T.misma, "nunca en sí misma"], [T.tiempo, "el parte del tiempo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔁", x: 750, y: 1000, s: 150, d: T.misma },
        { e: "🌦️", x: 540, y: 1290, s: 150, d: T.tiempo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.tiempo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tiempo+0.8, texto: "🔐 un código roto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
