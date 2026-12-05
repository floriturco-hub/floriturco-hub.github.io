import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/adolescentessueno/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pereza: 2.40, // pereza
  reloj: 3.20, // reloj
  final: 5.38, // final
  melatonina: 8.65, // melatonina
  hormona: 9.67, // hormona
  dos: 13.74, // dos
  diez: 15.20, // diez
  siete: 16.87, // siete
  ocho: 21.24, // ocho
  seattle: 22.84, // Seattle
  notas: 27.42, // notas
  yp: 28.22, // ¿Y
  veinte: 29.96, // veinte
  adelantarse: 31.56, // adelantarse
  eso: 33.16, // eso
  fin: 34.91, // FIN
};

const FONDO = "#1A1830";
const P: Pieza[] = [
  { e: "😴", x: 540, y: 1060, s: 300 },
  { e: "🧑", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pereza], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noespereza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pereza, T.melatonina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🛋️", x: 330, y: 1080, s: 170, d: T.pereza, mov: "late" },
        { e: "⏰", x: 750, y: 1080, s: 170, d: T.reloj },
      ]}
      bucle={{ d: T.final, hasta: T.melatonina, texto: "cuándo se acaba: al final" }}
    />
  );
};

export const E1Melatonina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.melatonina, T.diez], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.melatonina, "la melatonina"], [T.hormona, "la hormona del sueño"], [T.dos, "dos horas más tarde"]]}
      piezas={[
        { e: "🌙", x: 330, y: 1000, s: 150, d: T.melatonina, mov: "flota" },
        { e: "💊", x: 750, y: 1000, s: 150, d: T.hormona, mov: "crece" },
        { e: "+2 h", x: 540, y: 1290, s: 112, d: T.dos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Relojatras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diez, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diez, "a las diez"], [T.siete, "a las siete"], [T.ocho, "entre ocho y diez horas"], [T.seattle, "en Seattle"], [T.notas, "mejores notas"]]}
      piezas={[
        { e: "🕙", x: 290, y: 1000, s: 120, d: T.diez, mov: "sube" },
        { e: "⏰", x: 540, y: 1000, s: 120, d: T.siete, mov: "izq" },
        { e: "8-10 h", x: 790, y: 1000, s: 90, d: T.ocho, mov: "crece", txt: true, color: C.cyan },
        { e: "🏫", x: 400, y: 1290, s: 120, d: T.seattle, mov: "gira" },
        { e: "📈", x: 680, y: 1290, s: 120, d: T.notas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.notas, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.notas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Veinteanos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuándo se acaba?"], [T.veinte, "hacia los veinte"], [T.adelantarse, "se adelanta"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "20 años", x: 750, y: 1000, s: 112, d: T.veinte, mov: "crece", txt: true, color: C.white },
        { e: "⏩", x: 540, y: 1290, s: 150, d: T.adelantarse, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.adelantarse, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.adelantarse+0.8, texto: "😴 el reloj adolescente" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
