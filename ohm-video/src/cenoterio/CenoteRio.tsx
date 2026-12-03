import narracion from "../../guion/cenoterio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capas,
  Cierre,
  Frontera,
  Gancho,
  Sulfuro,
  T,
} from "./Escenas";

export const DURACION_CENOTERIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CenoteRio: React.FC = () => (
  <Short
    carpeta="cenoterio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.buceas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.buceas, hasta: T.angelita, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Capas", desde: T.angelita, hasta: T.pesa, render: (t0) => <Capas t0={t0} /> },
      { nombre: "Frontera", desde: T.pesa, hasta: T.yn, render: (t0) => <Frontera t0={t0} /> },
      { nombre: "Sulfuro", desde: T.yn, hasta: T.eso, render: (t0) => <Sulfuro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Agua salada abajo, dulce arriba", T.mezclan, T.frontera, C.cyan],
      ["Una nube de gas con olor a huevo", T.atrapado, T.eso, C.yellow],
    ]}
    tics={[0.6, T.salada, T.nube]}
  />
);
