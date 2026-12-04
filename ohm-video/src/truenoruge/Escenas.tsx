import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/truenoruge/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El rayo calienta el canal de aire a ~30.000 °C en microsegundos; la expansión súbita crea una onda de choque que se convierte en el trueno. El retumbo se debe a que el canal mide kilómetros. El sonido viaja ~1 km cada 3 s: segundos entre relámpago y trueno ÷ 3 = km.
export const T = {
  sonido: 2.69, // sonido
  suena: 4.95, // suena
  final: 5.82, // final
  saber: 6.69, // saber
  distancia: 7.46, // distancia
  calienta: 9.09, // calienta
  treinta: 10.40, // treinta
  fraccion: 11.78, // fracción
  expande: 13.82, // expande
  rapido: 15.27, // rápido
  onda: 16.47, // onda
  explosion: 17.60, // explosión
  lejos: 19.86, // Lejos
  retumbo: 20.95, // retumbo
  distintas: 23.24, // distintas
  kilometros: 25.09, // kilómetros
  yp: 26.18, // ¿Y
  instante: 28.66, // instante
  tarda: 29.82, // tarda
  cuenta: 32.11, // cuenta
  divide: 34.40, // divide
  eso: 35.78, // eso
  fin: 37.24, // FIN
};

const FONDO = "#1A1A2E";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 320 },
  { e: "🔊", x: 820, y: 860, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sonido], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sonido, T.calienta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚡", x: 360, y: 1060, s: 200, d: T.sonido },
        { e: "🔊", x: 740, y: 1060, s: 160, d: T.suena, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.calienta, texto: "cómo saber a qué distancia cayó: al final" }}
    />
  );
};

export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calienta, T.expande], [1, 1.05])}
      fondo={FONDO}
      golpe={T.treinta}
      titulos={[[T.calienta, "el rayo calienta el aire"], [T.treinta, "hasta unos 30.000 grados"], [T.fraccion, "en una fracción de segundo"]]}
      piezas={[
        { e: "⚡", x: 340, y: 1060, s: 180, d: T.calienta },
        { e: "30.000 °C", x: 720, y: 1000, s: 90, d: T.treinta, mov: "crece", txt: true, color: C.yellow },
        { e: "⏱️", x: 720, y: 1240, s: 120, d: T.fraccion },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 720, y: 1000, color: C.orange, r: 220 }]}
    />
  );
};

export const Choque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.expande, T.lejos], [1, 1.05])}
      fondo={FONDO}
      golpe={T.explosion}
      titulos={[[T.expande, "el aire se expande de golpe"], [T.rapido, "tan rápido que produce"], [T.onda, "una onda de choque"], [T.explosion, "como una explosión"]]}
      piezas={[
        { e: "💨", x: 540, y: 1060, s: 180, d: T.expande, mov: "crece" },
        { e: "💥", x: 540, y: 1060, s: 220, d: T.explosion, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.onda, x: 540, y: 1060, color: C.white }, { k: "destello", d: T.explosion, x: 540, y: 1060, color: C.yellow, r: 240 }]}
    />
  );
};

export const Retumbo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lejos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.lejos, "de lejos suena como un retumbo largo"], [T.distintas, "el sonido llega de distintas partes"], [T.kilometros, "el rayo mide kilómetros"]]}
      piezas={[
        { e: "⚡", x: 300, y: 1060, s: 200, d: T.distintas },
        { e: "〰️", x: 560, y: 960, s: 100, d: T.distintas+0.2, mov: "der" },
        { e: "〰️", x: 560, y: 1160, s: 100, d: T.distintas+0.5, mov: "der" },
        { e: "👂", x: 820, y: 1060, s: 140, d: T.lejos+0.3 },
      ]}
      fx={[{ k: "onda", d: T.kilometros, x: 300, y: 1060, color: C.cyan }]}
    />
  );
};

export const Distancia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la distancia?"], [T.instante, "la luz llega casi al instante"], [T.tarda, "el sonido tarda 3 segundos por km"], [T.cuenta, "cuenta los segundos"], [T.divide, "y divide entre tres"]]}
      piezas={[
        { e: "⚡", x: 340, y: 980, s: 140, d: T.instante },
        { e: "🔊", x: 740, y: 980, s: 140, d: T.tarda },
        { e: "⏱️", x: 540, y: 1180, s: 130, d: T.cuenta, mov: "late" },
        { e: "÷ 3 = km", x: 540, y: 1360, s: 90, d: T.divide, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.divide, x: 540, y: 1360, color: C.yellow }]}
      tarjeta={{ d: T.divide+1.0, texto: "⚡ 9 segundos = 3 km" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
