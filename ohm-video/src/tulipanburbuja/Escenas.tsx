import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tulipanburbuja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Tulipomanía (Provincias Unidas, 1636-1637): bulbos raros vendidos por precios de una casa, contratos a futuro de bulbos bajo tierra; colapso en febrero de 1637. Las rayas ("rotos") las causaba el virus del mosaico del tulipán, que debilitaba la planta.
export const T = {
  n1637: 2.47, // 1637
  holanda: 4.14, // Holanda
  casa: 7.56, // casa
  final: 8.58, // final
  simbolo: 13.82, // símbolo
  deseados: 15.31, // deseados
  rayas: 17.53, // rayas
  copiar: 20.07, // copiar
  comprar: 21.82, // comprar
  contratos: 23.78, // contratos
  revenderlos: 26.84, // revenderlos
  febrero: 28.95, // febrero
  desplomaron: 33.49, // desplomaron
  burbujas: 36.07, // burbujas
  yp: 37.60, // ¿Y
  virus: 39.56, // virus
  debilitaba: 40.00, // debilitaba
  eso: 41.53, // eso
  fin: 43.42, // FIN
};

const FONDO = "#2A1426";
const P: Pieza[] = [
  { e: "🌷", x: 540, y: 1060, s: 320 },
  { e: "🏠", x: 820, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.n1637], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n1637, T.simbolo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1637", x: 540, y: 900, s: 110, d: T.n1637, mov: "crece", txt: true, color: C.yellow },
        { e: "🌷", x: 340, y: 1160, s: 180, d: T.holanda },
        { e: "=", x: 540, y: 1160, s: 120, d: T.casa-0.4, txt: true, color: C.white },
        { e: "🏠", x: 740, y: 1160, s: 180, d: T.casa, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.casa, x: 740, y: 1160, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.simbolo, texto: "qué hacía tan valiosos a los tulipanes rayados: al final" }}
    />
  );
};

export const Lujo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.simbolo, T.comprar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.simbolo, "eran un símbolo de lujo"], [T.deseados, "los más deseados: con llamas y rayas"], [T.copiar, "únicos e imposibles de copiar"]]}
      piezas={[
        { e: "💎", x: 340, y: 1000, s: 140, d: T.simbolo },
        { e: "🌷", x: 740, y: 1060, s: 220, d: T.deseados, mov: "late" },
        { e: "🔥", x: 740, y: 860, s: 100, d: T.rayas },
      ]}
      fx={[{ k: "destello", d: T.rayas, x: 740, y: 1060, color: C.red }]}
    />
  );
};

export const Compra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comprar, T.febrero], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.comprar, "comprar y vender bulbos"], [T.contratos, "incluso contratos de bulbos bajo tierra"], [T.revenderlos, "para revenderlos más caros"]]}
      piezas={[
        { e: "💰", x: 340, y: 1000, s: 140, d: T.comprar, mov: "late" },
        { e: "📄", x: 740, y: 1000, s: 140, d: T.contratos },
        { e: "📈", x: 540, y: 1250, s: 160, d: T.revenderlos, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.revenderlos, x: 540, y: 1250, color: C.yellow }]}
    />
  );
};

export const Caida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.febrero, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.desplomaron}
      titulos={[[T.febrero, "febrero de 1637"], [T.desplomaron-1.6, "los compradores desaparecieron"], [T.desplomaron, "los precios se desplomaron"], [T.burbujas, "una de las primeras burbujas económicas"]]}
      piezas={[
        { e: "📉", x: 540, y: 1000, s: 220, d: T.desplomaron, mov: "cae" },
        { e: "🫧", x: 540, y: 1260, s: 150, d: T.burbujas, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.desplomaron, x: 540, y: 1000, color: C.red }, { k: "destello", d: T.burbujas+0.8, x: 540, y: 1260, color: C.white }]}
    />
  );
};

export const Virus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las rayas?"], [T.virus, "las causaba un virus"], [T.debilitaba, "que debilitaba la planta"]]}
      piezas={[
        { e: "🌷", x: 540, y: 1040, s: 220, d: T.yp+0.3 },
        { e: "🦠", x: 780, y: 900, s: 130, d: T.virus, mov: "flota" },
        { e: "🥀", x: 540, y: 1040, s: 220, d: T.debilitaba },
      ]}
      fx={[{ k: "particulas", d: T.virus, x: 780, y: 900, color: C.cyan }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
