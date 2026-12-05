import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vampirocomparte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  noches: 4.95, // noches
  hambre: 6.62, // hambre
  final: 7.64, // final
  america: 11.20, // América
  vacas: 14.22, // vacas
  tercio: 16.87, // tercio
  hambriento: 19.47, // hambriento
  regurgita: 22.36, // regurgita
  invertirse: 26.55, // invertirse
  favores: 30.25, // favores
  yp: 31.13, // ¿Y
  compartieron: 33.56, // compartieron
  acicalan: 35.20, // acicalan
  eso: 36.66, // eso
  fin: 38.55, // FIN
};

const FONDO = "#1E1424";
const P: Pieza[] = [
  { e: "🦇", x: 540, y: 1060, s: 300 },
  { e: "🩸", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.noches], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Dosnoches: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noches, T.america], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌙", x: 330, y: 1080, s: 170, d: T.noches, mov: "late" },
        { e: "😵", x: 750, y: 1080, s: 170, d: T.hambre },
      ]}
      bucle={{ d: T.final, hasta: T.america, texto: "a quién le dan sangre primero: al final" }}
    />
  );
};

export const E1Solosangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.america, T.hambriento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.america, "los vampiros de América"], [T.vacas, "de vacas y caballos"], [T.tercio, "un tercio no come"]]}
      piezas={[
        { e: "🌎", x: 330, y: 1000, s: 150, d: T.america, mov: "flota" },
        { e: "🐄", x: 750, y: 1000, s: 150, d: T.vacas, mov: "crece" },
        { e: "1/3", x: 540, y: 1290, s: 112, d: T.tercio, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.tercio, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unfavor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hambriento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hambriento, "vuelve hambriento"], [T.regurgita, "le regurgita sangre"], [T.invertirse, "los papeles se invierten"], [T.favores, "un sistema de favores"]]}
      piezas={[
        { e: "😩", x: 330, y: 1000, s: 135, d: T.hambriento, mov: "sube" },
        { e: "🩸", x: 750, y: 1000, s: 135, d: T.regurgita, mov: "izq" },
        { e: "🔄", x: 330, y: 1290, s: 135, d: T.invertirse, mov: "der" },
        { e: "🤝", x: 750, y: 1290, s: 135, d: T.favores, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.favores, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.favores, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Amigosprim: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y primero?"], [T.compartieron, "los que compartieron"], [T.acicalan, "los que acicalan"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦇", x: 750, y: 1000, s: 150, d: T.compartieron },
        { e: "🪮", x: 540, y: 1290, s: 150, d: T.acicalan, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.acicalan, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.acicalan+0.8, texto: "🦇 bancos de sangre con alas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
