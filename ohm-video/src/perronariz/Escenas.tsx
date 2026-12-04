import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perronariz/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Nariz húmeda del perro: glándulas que secretan moco y lamido; la humedad atrapa moléculas de olor; olfato miles de veces más sensible; ayuda a refrescarse; estudio de 2020 (Bálint et al.): la nariz fría detecta radiación térmica débil. Seca no implica enfermedad.
export const T = {
  perro: 2.47, // perro
  mojada: 4.29, // mojada
  final: 5.31, // final
  glandulas: 9.38, // glándulas
  moco: 11.42, // moco
  lame: 13.24, // lame
  humedad: 14.47, // humedad
  atrapa: 14.91, // atrapa
  papel: 17.13, // papel
  olfato: 19.86, // olfato
  miles: 20.73, // miles
  refrescarse: 24.58, // refrescarse
  suda: 26.11, // suda
  n2020: 27.49, // 2020
  calor: 31.13, // calor
  yp: 31.93, // ¿Y
  significa: 33.31, // significa
  dormir: 35.27, // dormir
  edad: 37.02, // edad
  eso: 37.67, // eso
  fin: 39.13, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "🐶", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.perro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.perro, T.glandulas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐶", x: 540, y: 1060, s: 280, d: T.perro, mov: "late" },
        { e: "💧", x: 600, y: 1240, s: 90, d: T.mojada, mov: "cae" },
        { e: "❄️", x: 820, y: 900, s: 110, d: T.mojada+0.2, mov: "gira" },
      ]}
      bucle={{ d: T.final, hasta: T.glandulas, texto: "si una nariz seca significa que está enfermo: al final" }}
    />
  );
};

export const Moco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.glandulas, T.humedad], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.glandulas, "glándulas que producen una capa de moco"], [T.lame, "y se la lame a menudo"]]}
      piezas={[
        { e: "👃", x: 540, y: 1000, s: 200, d: T.glandulas, mov: "late" },
        { e: "💧", x: 380, y: 1220, s: 100, d: T.moco, mov: "cae" },
        { e: "👅", x: 700, y: 1220, s: 130, d: T.lame, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.moco, x: 540, y: 1000, color: C.cyan }]}
    />
  );
};

export const Olfato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.humedad, T.refrescarse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.humedad, "la humedad atrapa las moléculas de olor"], [T.papel, "como el papel mojado atrapa el polvo"], [T.olfato, "y las lleva a su olfato"], [T.miles, "miles de veces más sensible que el nuestro"]]}
      piezas={[
        { e: "👃", x: 540, y: 1000, s: 200, d: T.humedad },
        { e: "🌫️", x: 300, y: 940, s: 110, d: T.atrapa, mov: "der" },
        { e: "🍖", x: 800, y: 940, s: 110, d: T.atrapa+0.3, mov: "izq" },
        { e: "×1000", x: 540, y: 1260, s: 110, d: T.miles, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "onda", d: T.olfato, x: 540, y: 1000, color: C.orange }, { k: "destello", d: T.miles, x: 540, y: 1260, color: C.yellow }]}
    />
  );
};

export const Fresco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.refrescarse, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.refrescarse, "le ayuda a refrescarse"], [T.suda, "porque casi no suda"], [T.n2020, "estudio de 2020"], [T.calor, "la nariz fría detecta fuentes de calor"]]}
      piezas={[
        { e: "🌬️", x: 400, y: 1000, s: 160, d: T.refrescarse, h: T.n2020, mov: "der" },
        { e: "💦", x: 700, y: 1000, s: 120, d: T.suda, h: T.n2020 },
        { e: "❌", x: 700, y: 1000, s: 160, d: T.suda+0.3, h: T.n2020 },
        { e: "🔥", x: 540, y: 1040, s: 200, d: T.calor, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.calor, x: 540, y: 1040, color: C.red }]}
    />
  );
};

export const Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si está seca?"], [T.significa, "no significa que esté enfermo"], [T.dormir, "se seca al dormir, al sol o con la edad"]]}
      piezas={[
        { e: "🐶", x: 540, y: 1000, s: 220, d: T.yp+0.3 },
        { e: "✅", x: 800, y: 880, s: 120, d: T.significa, mov: "late" },
        { e: "😴", x: 320, y: 1250, s: 110, d: T.dormir },
        { e: "☀️", x: 540, y: 1250, s: 110, d: T.dormir+0.5 },
        { e: "🧓", x: 760, y: 1250, s: 110, d: T.edad },
      ]}
      fx={[{ k: "destello", d: T.significa, x: 800, y: 880, color: C.cyan }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
