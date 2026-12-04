import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojeras/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Ojeras: piel periorbitaria muy fina (~0,5 mm) que deja ver los vasos; dormir mal dilata y retiene líquido; la edad adelgaza la piel; herencia (pigmento) y alergias.
export const T = {
  aparecen: 1.82, // aparecen
  duermes: 2.47, // duermes
  final: 3.71, // final
  piel: 7.64, // piel
  finas: 9.53, // finas
  milimetro: 10.98, // milímetro
  venitas: 13.16, // venitas
  sangre: 13.96, // sangre
  mal: 16.73, // mal
  dilatan: 17.78, // dilatan
  hincha: 20.04, // hincha
  anos: 21.86, // años
  transparente: 25.31, // transparente
  yp: 26.43, // ¿Y
  heredan: 28.36, // heredan
  pigmento: 29.96, // pigmento
  alergias: 32.80, // alergias
  eso: 36.26, // eso
  fin: 37.38, // FIN
};

const FONDO = "#1C1A30";
const P: Pieza[] = [
  { e: "😵‍💫", x: 540, y: 1060, s: 320 },
  { e: "🌙", x: 820, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aparecen], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aparecen, T.piel], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😴", x: 400, y: 1060, s: 260, d: T.aparecen },
        { e: "⏰", x: 720, y: 1000, s: 160, d: T.duermes, mov: "late" },
        { e: "❌", x: 720, y: 1000, s: 220, d: T.duermes+0.5 },
      ]}
      bucle={{ d: T.final, hasta: T.piel, texto: "niños con ojeras aunque duerman bien: al final" }}
    />
  );
};

export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piel, T.mal], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.piel, "la piel bajo los ojos"], [T.finas, "de las más finas del cuerpo"], [T.milimetro, "medio milímetro"], [T.venitas, "se ven las venitas"], [T.sangre, "la sangre se ve azulada"]]}
      piezas={[
        { e: "👁️", x: 540, y: 960, s: 260, d: T.piel },
        { e: "0,5 mm", x: 540, y: 1180, s: 90, d: T.milimetro, h: T.venitas, mov: "late", txt: true, color: C.yellow },
        { e: "🩸", x: 540, y: 1220, s: 140, d: T.venitas, mov: "flota" },
      ]}
      fx={[{ k: "onda", d: T.finas, x: 540, y: 960, color: C.cyan }, { k: "destello", d: T.sangre, x: 540, y: 1220, color: C.purpleLight }]}
    >
      <path d="M 380 1120 Q 460 1150 540 1130 T 700 1130" stroke="#6A5ACD" strokeWidth={8} fill="none" opacity={0.7} />
    </Escena>
  );
};

export const Edad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mal, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mal, "al dormir mal, los vasos se dilatan"], [T.hincha, "retiene líquido y se hincha"], [T.anos, "con los años pierde grasa y colágeno"], [T.transparente, "y se vuelve más transparente"]]}
      piezas={[
        { e: "🥱", x: 540, y: 1040, s: 260, d: T.mal, h: T.anos },
        { e: "💧", x: 760, y: 900, s: 110, d: T.hincha, h: T.anos, mov: "cae" },
        { e: "👵", x: 540, y: 1040, s: 260, d: T.anos, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.dilatan, x: 540, y: 1040, color: C.orange }, { k: "destello", d: T.transparente, x: 540, y: 1040, color: C.white }]}
    />
  );
};

export const Ninos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los niños?"], [T.heredan, "muchas ojeras se heredan"], [T.pigmento, "más pigmento o venas visibles"], [T.alergias, "las alergias también las oscurecen"]]}
      piezas={[
        { e: "🧒", x: 540, y: 1020, s: 260, d: T.yp },
        { e: "👨‍👩‍👧", x: 820, y: 880, s: 130, d: T.heredan, mov: "izq" },
        { e: "🤧", x: 280, y: 880, s: 130, d: T.alergias, mov: "der" },
      ]}
      fx={[{ k: "particulas", d: T.heredan, x: 820, y: 880, color: C.yellow }, { k: "destello", d: T.alergias, x: 280, y: 880, color: C.cyan }]}
      tarjeta={{ d: T.alergias+1, texto: "🤧 la nariz congestionada oscurece la zona" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
