import narracion from "../../guion/perrosuena/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Patasenmar,
  E1Faserem,
  E2Revivensud,
  E3Chicosygra,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PERROSUENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroSuena: React.FC = () => (
  <Short
    carpeta="perrosuena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.patas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Patasenmar", desde: T.patas, hasta: T.fases, render: (t0) => <E0Patasenmar t0={t0} /> },
      { nombre: "E1Faserem", desde: T.fases, hasta: T.ratas, render: (t0) => <E1Faserem t0={t0} /> },
      { nombre: "E2Revivensud", desde: T.ratas, hasta: T.yp, render: (t0) => <E2Revivensud t0={t0} /> },
      { nombre: "E3Chicosygra", desde: T.yp, hasta: T.eso, render: (t0) => <E3Chicosygra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["patas en marcha", T.patas, T.fases, C.purpleLight],
      ["fase REM", T.fases, T.ratas, C.yellow],
      ["reviven su día", T.ratas, T.yp, C.cyan],
      ["chicos y grandes", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.grune, T.parecida, T.perseguir, T.grandes]}
  />
);
