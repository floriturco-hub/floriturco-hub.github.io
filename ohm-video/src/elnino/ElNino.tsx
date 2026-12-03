import narracion from "../../guion/elnino/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Clima,
  Gancho,
  Pescadores,
  Regresa,
  Vientos,
  T,
} from "./Escenas";

export const DURACION_ELNINO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElNino: React.FC = () => (
  <Short
    carpeta="elnino"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.uno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.uno, hasta: T.siglos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pescadores", desde: T.siglos, hasta: T.normalmente, render: (t0) => <Pescadores t0={t0} /> },
      { nombre: "Vientos", desde: T.normalmente, hasta: T.debilitan, render: (t0) => <Vientos t0={t0} /> },
      { nombre: "Regresa", desde: T.debilitan, hasta: T.yc, render: (t0) => <Regresa t0={t0} /> },
      { nombre: "Clima", desde: T.yc, hasta: T.eso, render: (t0) => <Clima t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vientos débiles: el agua caliente vuelve", T.regresa, T.yc, C.yellow],
    ]}
    tics={[0.6, T.navidad, T.cambia]}
  />
);
