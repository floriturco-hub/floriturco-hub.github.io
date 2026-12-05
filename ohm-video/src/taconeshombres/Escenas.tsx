import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/taconeshombres/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  siglos: 2.69, // siglos
  soldados: 5.02, // soldados
  final: 6.76, // final
  jinetes: 10.07, // jinetes
  estribo: 13.53, // estribo
  arco: 14.69, // arco
  embajadores: 18.76, // embajadores
  nobles: 20.29, // nobles
  trabajar: 25.71, // trabajar
  mujeres: 27.34, // mujeres
  yp: 31.64, // ¿Y
  poco: 34.13, // poco
  privilegio: 37.13, // privilegio
  eso: 38.18, // eso
  fin: 40.22, // FIN
};

const FONDO = "#2A1A22";
const P: Pieza[] = [
  { e: "👠", x: 540, y: 1060, s: 300 },
  { e: "🐎", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.siglos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Soldadosyr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.siglos, T.jinetes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏳", x: 330, y: 1080, s: 170, d: T.siglos, mov: "late" },
        { e: "⚔️", x: 750, y: 1080, s: 170, d: T.soldados },
      ]}
      bucle={{ d: T.final, hasta: T.jinetes, texto: "por qué eran rojos: al final" }}
    />
  );
};

export const E1Jinetesper: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.jinetes, T.embajadores], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.jinetes, "los jinetes persas"], [T.estribo, "para no perder el estribo"], [T.arco, "al disparar con arco"]]}
      piezas={[
        { e: "🐎", x: 330, y: 1000, s: 150, d: T.jinetes, mov: "flota" },
        { e: "🦶", x: 750, y: 1000, s: 150, d: T.estribo, mov: "crece" },
        { e: "🏹", x: 540, y: 1290, s: 150, d: T.arco, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.arco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Modadenobl: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.embajadores, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.embajadores, "Persia envió embajadores"], [T.nobles, "los nobles copiaron la moda"], [T.trabajar, "inútil para trabajar"], [T.mujeres, "después, las mujeres"]]}
      piezas={[
        { e: "🤝", x: 330, y: 1000, s: 135, d: T.embajadores, mov: "sube" },
        { e: "🎩", x: 750, y: 1000, s: 135, d: T.nobles, mov: "izq" },
        { e: "🚫", x: 330, y: 1290, s: 135, d: T.trabajar, mov: "der" },
        { e: "👠", x: 750, y: 1290, s: 135, d: T.mujeres, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.mujeres, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.mujeres, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Taconesroj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los rojos?"], [T.poco, "Luis XIV medía poco"], [T.privilegio, "tacones rojos solo para su corte"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📏", x: 750, y: 1000, s: 150, d: T.poco },
        { e: "👑", x: 540, y: 1290, s: 150, d: T.privilegio, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.privilegio, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.privilegio+0.8, texto: "👠 nacieron para montar a caballo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
