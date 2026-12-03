import narracion from "../../guion/frijolsaltarin/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Arbusto,
  Bucle,
  Cierre,
  Gancho,
  Oruga,
  Sombra,
  Tirones,
  T,
} from "./Escenas";

export const DURACION_FRIJOLSALTARIN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FrijolSaltarin: React.FC = () => (
  <Short
    carpeta="frijolsaltarin"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mexico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mexico, hasta: T.sierras, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Arbusto", desde: T.sierras, hasta: T.calienta, render: (t0) => <Arbusto t0={t0} /> },
      { nombre: "Tirones", desde: T.calienta, hasta: T.huir, render: (t0) => <Tirones t0={t0} /> },
      { nombre: "Sombra", desde: T.huir, hasta: T.yq, render: (t0) => <Sombra t0={t0} /> },
      { nombre: "Oruga", desde: T.yq, hasta: T.eso, render: (t0) => <Oruga t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Huye del calor buscando sombra", T.huir, T.yq, C.yellow],
    ]}
    tics={[0.6, T.tirones, T.oruga]}
  />
);
