import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/avionsustentacion/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pasajeros: 2.69, // pasajeros
  toneladas: 5.02, // toneladas
  final: 6.76, // final
  alas: 10.54, // alas
  curva: 11.93, // curva
  abajo: 14.76, // abajo
  newton: 16.80, // Newton
  arriba: 20.80, // arriba
  presion: 24.87, // presión
  motores: 26.00, // motores
  yp: 28.00, // ¿Y
  tiempo: 32.22, // tiempo
  falso: 33.67, // falso
  antes: 34.98, // antes
  eso: 35.78, // eso
  fin: 37.74, // FIN
};

const FONDO = "#16202E";
const P: Pieza[] = [
  { e: "✈️", x: 540, y: 1060, s: 300 },
  { e: "🪽", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pasajeros], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Trescienta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pasajeros, T.alas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "✈️", x: 330, y: 1080, s: 170, d: T.pasajeros, mov: "late" },
        { e: "300 t", x: 750, y: 1080, s: 127, d: T.toneladas, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.alas, texto: "el mito de los libros: al final" }}
    />
  );
};

export const E1Lasalas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alas, T.newton], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alas, "está en las alas"], [T.curva, "una forma curva"], [T.abajo, "desvían el aire hacia abajo"]]}
      piezas={[
        { e: "🪽", x: 330, y: 1000, s: 150, d: T.alas, mov: "flota" },
        { e: "〰️", x: 750, y: 1000, s: 150, d: T.curva, mov: "crece" },
        { e: "⬇️", x: 540, y: 1290, s: 150, d: T.abajo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.abajo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Newton: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.newton, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.newton, "la ley de Newton"], [T.arriba, "empuja el ala hacia arriba"], [T.presion, "la presión baja"], [T.motores, "los motores dan velocidad"]]}
      piezas={[
        { e: "🍎", x: 330, y: 1000, s: 135, d: T.newton, mov: "sube" },
        { e: "⬆️", x: 750, y: 1000, s: 135, d: T.arriba, mov: "izq" },
        { e: "🌀", x: 330, y: 1290, s: 135, d: T.presion, mov: "der" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.motores, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.motores, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.motores, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elmito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el mito?"], [T.tiempo, "al mismo tiempo"], [T.falso, "es falso"], [T.antes, "llega mucho antes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "⏱️", x: 750, y: 1000, s: 135, d: T.tiempo },
        { e: "❌", x: 330, y: 1290, s: 135, d: T.falso, mov: "flota" },
        { e: "⏩", x: 750, y: 1290, s: 135, d: T.antes, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.antes, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.antes+0.8, texto: "✈️ empujar aire hacia abajo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
