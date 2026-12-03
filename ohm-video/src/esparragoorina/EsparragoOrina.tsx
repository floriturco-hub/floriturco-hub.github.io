import narracion from "../../guion/esparragoorina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Acido,
  Bucle,
  Cierre,
  Gancho,
  Genes,
  Nariz2,
  T,
} from "./Escenas";

export const DURACION_ESPARRAGOORINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EsparragoOrina: React.FC = () => (
  <Short
    carpeta="esparragoorina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.comes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.comes, hasta: T.acido, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Acido", desde: T.acido, hasta: T.ligeras, render: (t0) => <Acido t0={t0} /> },
      { nombre: "Nariz2", desde: T.ligeras, hasta: T.yq, render: (t0) => <Nariz2 t0={t0} /> },
      { nombre: "Genes", desde: T.yq, hasta: T.eso, render: (t0) => <Genes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Azufre que se evapora", T.quimica, T.yq, C.yellow],
      ["Depende de tus genes del olfato", T.genes, T.eso, C.cyan],
    ]}
    tics={[0.6, T.azufre, T.seis]}
  />
);
