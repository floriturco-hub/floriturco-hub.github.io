import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerdobarro/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sucios: 2.84, // sucios
  razon: 4.87, // razón
  final: 5.89, // final
  glandulas: 10.62, // glándulas
  sudando: 13.93, // sudando
  evaporarse: 16.69, // evaporarse
  solar: 23.64, // solar
  quema: 24.87, // quema
  parasitos: 27.42, // parásitos
  yp: 28.51, // ¿Y
  rincon: 31.27, // rincón
  lejos: 33.09, // lejos
  eso: 35.27, // eso
  fin: 37.24, // FIN
};

const FONDO = "#2A1E1A";
const P: Pieza[] = [
  { e: "🐷", x: 540, y: 1060, s: 300 },
  { e: "🟫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sucios], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Famadesuci: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sucios, T.glandulas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐷", x: 330, y: 1080, s: 170, d: T.sucios, mov: "late" },
        { e: "💡", x: 750, y: 1080, s: 170, d: T.razon },
      ]}
      bucle={{ d: T.final, hasta: T.glandulas, texto: "cómo cuidan su cama: al final" }}
    />
  );
};

export const E1Nosudan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.glandulas, T.solar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.glandulas, "casi no tienen glándulas de sudor"], [T.sudando, "no se refrescan sudando"], [T.evaporarse, "el barro, al evaporarse, enfría"]]}
      piezas={[
        { e: "💦", x: 330, y: 1000, s: 150, d: T.glandulas, mov: "flota" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.sudando, mov: "crece" },
        { e: "🌡️", x: 540, y: 1290, s: 150, d: T.evaporarse, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.evaporarse, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Protectors: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.solar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.solar, "funciona como protector solar"], [T.quema, "su piel se quema fácil"], [T.parasitos, "y espanta parásitos"]]}
      piezas={[
        { e: "☀️", x: 330, y: 1000, s: 150, d: T.solar, mov: "sube" },
        { e: "🔥", x: 750, y: 1000, s: 150, d: T.quema, mov: "izq" },
        { e: "🦟", x: 540, y: 1290, s: 150, d: T.parasitos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.parasitos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.parasitos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Ordenados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y dónde duermen?"], [T.rincon, "eligen un rincón para el baño"], [T.lejos, "lejos de donde duermen"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚽", x: 750, y: 1000, s: 150, d: T.rincon, mov: "late" },
        { e: "🛏️", x: 540, y: 1290, s: 150, d: T.lejos },
      ]}
      fx={[{ k: "destello", d: T.lejos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.lejos+0.8, texto: "🐷 barro = sudor y bloqueador" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
