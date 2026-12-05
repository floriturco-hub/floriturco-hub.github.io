import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maseterofuerte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  brazos: 2.40, // brazos
  cara: 4.80, // cara
  final: 5.82, // final
  masetero: 9.31, // masetero
  mandibula: 10.84, // mandíbula
  mejilla: 13.31, // mejilla
  muelas: 18.11, // muelas
  noventa: 19.56, // noventa
  record: 20.95, // récord
  palanca: 25.38, // palanca
  yp: 27.34, // ¿Y
  corazon: 28.80, // corazón
  cien: 30.14, // cien
  eso: 32.95, // eso
  fin: 35.71, // FIN
};

const FONDO = "#2A1A1A";
const P: Pieza[] = [
  { e: "😬", x: 540, y: 1060, s: 300 },
  { e: "💪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.brazos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noenlosbra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.brazos, T.masetero], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💪", x: 330, y: 1080, s: 170, d: T.brazos, mov: "late" },
        { e: "😬", x: 750, y: 1080, s: 170, d: T.cara },
      ]}
      bucle={{ d: T.final, hasta: T.masetero, texto: "el que más trabaja: al final" }}
    />
  );
};

export const E1Elmasetero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.masetero, T.muelas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.masetero, "es el masetero"], [T.mandibula, "el que cierra la mandíbula"], [T.mejilla, "lo sientes en la mejilla"]]}
      piezas={[
        { e: "😬", x: 330, y: 1000, s: 150, d: T.masetero, mov: "flota" },
        { e: "🦴", x: 750, y: 1000, s: 150, d: T.mandibula, mov: "crece" },
        { e: "✋", x: 540, y: 1290, s: 150, d: T.mejilla, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.mejilla, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E290kilos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.muelas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.muelas, "las muelas aprietan"], [T.noventa, "con unos 90 kilos"], [T.record, "el récord pasa de 400 kilos"], [T.palanca, "es una palanca corta"]]}
      piezas={[
        { e: "🦷", x: 330, y: 1000, s: 135, d: T.muelas, mov: "sube" },
        { e: "90 kg", x: 750, y: 1000, s: 101, d: T.noventa, mov: "crece", txt: true, color: C.cyan },
        { e: "🏆", x: 330, y: 1290, s: 135, d: T.record, mov: "der" },
        { e: "⚖️", x: 750, y: 1290, s: 135, d: T.palanca, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.palanca, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.palanca, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elcorazon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que más trabaja?"], [T.corazon, "el corazón"], [T.cien, "late 100.000 veces al día"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "❤️", x: 750, y: 1000, s: 150, d: T.corazon },
        { e: "100.000", x: 540, y: 1290, s: 112, d: T.cien, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.cien, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cien+0.8, texto: "😬 hasta 90 kg en las muelas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
