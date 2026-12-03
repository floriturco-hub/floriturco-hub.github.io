import narracion from "../../guion/lombrizcortada/narracion.json";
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
  Gancho,
  Organos,
  PlanariaEsc,
  Trasera,
  T,
} from "./Escenas";

export const DURACION_LOMBRIZCORTADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LombrizCortada: React.FC = () => (
  <Short
    carpeta="lombrizcortada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nino, hasta: T.falso, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Organos", desde: T.falso, hasta: T.trasera, render: (t0) => <Organos t0={t0} /> },
      { nombre: "Trasera", desde: T.trasera, hasta: T.yp, render: (t0) => <Trasera t0={t0} /> },
      { nombre: "PlanariaEsc", desde: T.yp, hasta: T.eso, render: (t0) => <PlanariaEsc t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mito", T.falso, T.yp, C.red],
      ["Planaria", T.planaria, T.eso, C.yellow],
    ]}
    tics={[0.6, T.anillo, T.pedazos]}
  />
);
