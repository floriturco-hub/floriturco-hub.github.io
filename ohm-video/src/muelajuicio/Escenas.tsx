import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/muelajuicio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tarde: 2.22, // tarde
  empujan: 2.84, // empujan
  final: 5.60, // final
  terceros: 8.22, // terceros
  diecisiete: 10.26, // diecisiete
  juicio: 13.60, // juicio
  cruda: 16.07, // cruda
  raices: 16.58, // raíces
  cocina: 20.58, // cocina
  encogio: 23.27, // encogió
  yp: 27.20, // ¿Y
  cinco: 30.11, // cinco
  falta: 30.98, // falta
  eso: 32.66, // eso
  fin: 34.76, // FIN
};

const FONDO = "#2A2622";
const P: Pieza[] = [
  { e: "🦷", x: 540, y: 1060, s: 300 },
  { e: "🤕", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tarde], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Salentarde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tarde, T.terceros], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏰", x: 330, y: 1080, s: 170, d: T.tarde, mov: "late" },
        { e: "💥", x: 750, y: 1080, s: 170, d: T.empujan },
      ]}
      bucle={{ d: T.final, hasta: T.terceros, texto: "a quiénes nunca les salen: al final" }}
    />
  );
};

export const E1Tercerosmo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.terceros, T.cruda], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.terceros, "los terceros molares"], [T.diecisiete, "de 17 a 25 años"], [T.juicio, "ya tienes juicio"]]}
      piezas={[
        { e: "3er molar", x: 330, y: 1000, s: 112, d: T.terceros, mov: "crece", txt: true, color: C.yellow },
        { e: "17-25", x: 750, y: 1000, s: 112, d: T.diecisiete, mov: "crece", txt: true, color: C.yellow },
        { e: "🧠", x: 540, y: 1290, s: 150, d: T.juicio, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.juicio, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Mandibulap: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cruda, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cruda, "carne cruda"], [T.raices, "raíces duras"], [T.cocina, "con la cocina"], [T.encogio, "se encogió"]]}
      piezas={[
        { e: "🥩", x: 330, y: 1000, s: 135, d: T.cruda, mov: "sube" },
        { e: "🥕", x: 750, y: 1000, s: 135, d: T.raices, mov: "izq" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.cocina, mov: "der" },
        { e: "📉", x: 750, y: 1290, s: 135, d: T.encogio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.encogio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.encogio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unadecadac: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y a quiénes no?"], [T.cinco, "una de cada cinco"], [T.falta, "le falta una"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "1/5", x: 750, y: 1000, s: 112, d: T.cinco, mov: "crece", txt: true, color: C.white },
        { e: "🦷", x: 540, y: 1290, s: 150, d: T.falta, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.falta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.falta+0.8, texto: "🦷 dientes sin sitio" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
