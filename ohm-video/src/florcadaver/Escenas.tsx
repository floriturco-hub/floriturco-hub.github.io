import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/florcadaver/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Amorphophallus titanum (flor cadáver), de Sumatra: inflorescencia de hasta ~3 m que emite compuestos azufrados como los de la carne podrida (dimetil trisulfuro, etc.) y se calienta (termogénesis) para dispersar el olor. Atrae moscas y escarabajos carroñeros que la polinizan. Florece uno o dos días y puede tardar años en volver a florecer.
export const T = {
  cadaver: 2.54, // cadáver
  metros: 3.85, // metros
  apestar: 4.40, // apestar
  final: 6.22, // final
  cuanto: 6.69, // cuánto
  crece: 8.58, // Crece
  sumatra: 9.60, // Sumatra
  error: 12.14, // error
  atrae: 12.73, // atrae
  moscas: 13.16, // moscas
  escarabajos: 13.67, // escarabajos
  descomposicion: 15.20, // descomposición
  huevos: 16.58, // huevos
  produce: 17.24, // Produce
  cadaveres: 18.84, // cadáveres
  calienta: 20.22, // calienta
  temperatura: 21.53, // temperatura
  viaje: 23.42, // viaje
  insectos: 24.80, // insectos
  cubren: 25.96, // cubren
  llevan: 27.05, // llevan
  yp: 28.22, // ¿Y
  florece: 29.38, // Florece
  dias: 30.84, // días
  eso: 34.18, // eso
  fin: 35.85, // FIN
};

const FONDO = "#2A1420";
const P: Pieza[] = [
  { e: "🥀", x: 540, y: 1060, s: 320 },
  { e: "🤢", x: 820, y: 860, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cadaver], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cadaver, T.crece], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌺", x: 540, y: 1080, s: 260, d: T.cadaver },
        { e: "3 m", x: 820, y: 900, s: 110, d: T.metros, mov: "crece", txt: true, color: C.yellow },
        { e: "🤢", x: 300, y: 1300, s: 120, d: T.apestar, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.crece, texto: "cuánto tarda en volver a florecer: al final" }}
    />
  );
};

export const Trampa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.crece, T.produce], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.crece, "crece en las selvas de Sumatra"], [T.error, "el olor no es un error"], [T.atrae, "atrae moscas y escarabajos"], [T.descomposicion, "que buscan carne en descomposición"], [T.huevos, "para poner sus huevos"]]}
      piezas={[
        { e: "🌴", x: 540, y: 900, s: 130, d: T.sumatra },
        { e: "🪰", x: 340, y: 1150, s: 120, d: T.moscas, mov: "flota" },
        { e: "🪲", x: 740, y: 1150, s: 120, d: T.escarabajos, mov: "flota" },
        { e: "🥚", x: 540, y: 1340, s: 100, d: T.huevos },
      ]}
    />
  );
};

export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.produce, T.insectos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.produce, "produce sustancias como las de los cadáveres"], [T.calienta, "y se calienta"], [T.temperatura, "hasta la temperatura de un cuerpo"], [T.viaje, "para que el olor viaje lejos"]]}
      piezas={[
        { e: "🧪", x: 340, y: 1060, s: 140, d: T.produce },
        { e: "🌡️", x: 740, y: 1060, s: 150, d: T.calienta, mov: "sube" },
        { e: "💨", x: 540, y: 1300, s: 140, d: T.viaje, mov: "der" },
      ]}
      fx={[{ k: "onda", d: T.viaje, x: 540, y: 1300, color: C.red }]}
    />
  );
};

export const Polen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.insectos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.insectos, "los insectos entran"], [T.cubren, "se cubren de polen"], [T.llevan, "y lo llevan a otra flor"]]}
      piezas={[
        { e: "🪰", x: 340, y: 1060, s: 130, d: T.insectos, mov: "der" },
        { e: "🟡", x: 540, y: 1060, s: 80, d: T.cubren, mov: "late" },
        { e: "🌺", x: 780, y: 1060, s: 160, d: T.llevan },
      ]}
      fx={[{ k: "particulas", d: T.cubren, x: 540, y: 1060, color: C.yellow }]}
    />
  );
};

export const Espera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tarda?"], [T.florece, "florece durante un par de días"], [T.dias, "y luego pueden pasar años"]]}
      piezas={[
        { e: "🌺", x: 340, y: 1080, s: 180, d: T.florece, mov: "late" },
        { e: "⏳", x: 740, y: 1080, s: 170, d: T.dias+0.8, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.florece, x: 340, y: 1080, color: C.red }]}
      tarjeta={{ d: T.dias+2.0, texto: "⏳ a veces más de 7 años" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
