import narracion from "../../guion/phineasgage/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Accidente,
  Barra,
  Bucle,
  Cambio,
  Cierre,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PHINEASGAGE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PhineasGage: React.FC = () => (
  <Short
    carpeta="phineasgage"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochocientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochocientos, hasta: T.construia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Accidente", desde: T.construia, hasta: T.hablando, render: (t0) => <Accidente t0={t0} /> },
      { nombre: "Cambio", desde: T.hablando, hasta: T.yp, render: (t0) => <Cambio t0={t0} /> },
      { nombre: "Barra", desde: T.yp, hasta: T.eso, render: (t0) => <Barra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El accidente", T.polvora, T.hablando, C.orange],
      ["Lóbulo frontal", T.lobulo, T.yp, C.red],
    ]}
    tics={[0.6, T.polvora, T.lobulo]}
  />
);
