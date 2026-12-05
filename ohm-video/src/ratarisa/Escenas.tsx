import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ratarisa/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  barriga: 3.53, // barriga
  alegria: 5.89, // alegría
  final: 6.98, // final
  panksepp: 11.13, // Panksepp
  ultrasonicos: 13.74, // ultrasónicos
  cincuenta: 14.84, // cincuenta
  aparato: 18.00, // aparato
  juegan: 19.64, // juegan
  nuca: 21.82, // nuca
  jovenes: 23.38, // jóvenes
  asustadas: 25.42, // asustadas
  yp: 28.00, // ¿Y
  persiguen: 29.09, // persiguen
  saltan: 29.82, // saltan
  eso: 32.51, // eso
  fin: 34.76, // FIN
};

const FONDO = "#2A1E22";
const P: Pieza[] = [
  { e: "🐀", x: 540, y: 1060, s: 300 },
  { e: "😂", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.barriga], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Chillidosd: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.barriga, T.panksepp], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐀", x: 330, y: 1080, s: 170, d: T.barriga, mov: "late" },
        { e: "😂", x: 750, y: 1080, s: 170, d: T.alegria },
      ]}
      bucle={{ d: T.final, hasta: T.panksepp, texto: "qué hacen con la mano: al final" }}
    />
  );
};

export const E1Ultrasonid: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.panksepp, T.juegan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.panksepp, "lo descubrió Jaak Panksepp"], [T.ultrasonicos, "chillidos ultrasónicos"], [T.cincuenta, "de 50 kilohercios"], [T.aparato, "solo se oyen con un aparato"]]}
      piezas={[
        { e: "👨‍🔬", x: 330, y: 1000, s: 135, d: T.panksepp, mov: "flota" },
        { e: "🔊", x: 750, y: 1000, s: 135, d: T.ultrasonicos, mov: "crece" },
        { e: "50 kHz", x: 330, y: 1290, s: 101, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
        { e: "🎧", x: 750, y: 1290, s: 135, d: T.aparato, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.aparato, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Cosquillas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.juegan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.juegan, "cuando juegan"], [T.nuca, "y con cosquillas"], [T.jovenes, "las jóvenes ríen más"], [T.asustadas, "asustadas, dejan de reír"]]}
      piezas={[
        { e: "🎲", x: 330, y: 1000, s: 135, d: T.juegan, mov: "izq" },
        { e: "🖐️", x: 750, y: 1000, s: 135, d: T.nuca, mov: "der" },
        { e: "🐁", x: 330, y: 1290, s: 135, d: T.jovenes, mov: "gira" },
        { e: "😨", x: 750, y: 1290, s: 135, d: T.asustadas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.asustadas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.asustadas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pidenmas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y tu mano?"], [T.persiguen, "la persiguen"], [T.saltan, "y saltan para pedir más"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🏃", x: 750, y: 1000, s: 150, d: T.persiguen, mov: "flota" },
        { e: "🦘", x: 540, y: 1290, s: 150, d: T.saltan, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.saltan, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.saltan+0.8, texto: "🐀 risa ultrasónica" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
