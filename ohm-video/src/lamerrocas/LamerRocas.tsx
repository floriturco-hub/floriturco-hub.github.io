import narracion from "../../guion/lamerrocas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aparece,
  Bucle,
  Cierre,
  Gancho,
  Mojada,
  Seca,
  T,
} from "./Escenas";

export const DURACION_LAMERROCAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LamerRocas: React.FC = () => (
  <Short
    carpeta="lamerrocas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.campo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.campo, hasta: T.seca, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Seca", desde: T.seca, hasta: T.mojarla, render: (t0) => <Seca t0={t0} /> },
      { nombre: "Mojada", desde: T.mojarla, hasta: T.yp, render: (t0) => <Mojada t0={t0} /> },
      { nombre: "Aparece", desde: T.yp, hasta: T.eso, render: (t0) => <Aparece t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Seca, la luz rebota", T.rebota, T.mojarla, C.cyan],
      ["Mojada, se ven los colores", T.colores, T.yp, C.yellow],
    ]}
    tics={[0.6, T.colores, T.fosiles]}
  />
);
