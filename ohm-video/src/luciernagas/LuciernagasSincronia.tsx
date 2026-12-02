import narracion from "../../guion/luciernagas/narracion.json";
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
  Codigo,
  Donde,
  Gancho,
  Luz,
  Sync,
  T,
} from "./Escenas";

export const DURACION_LUCIERNAGAS_SINCRONIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LuciernagasSincronia: React.FC = () => (
  <Short
    carpeta="luciernagas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bosques, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bosques, hasta: T.quimica, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Luz", desde: T.quimica, hasta: T.mensajes, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Codigo", desde: T.mensajes, hasta: T.sincronizan, render: (t0) => <Codigo t0={t0} /> },
      { nombre: "Sync", desde: T.sincronizan, hasta: T.donde2, render: (t0) => <Sync t0={t0} /> },
      { nombre: "Donde", desde: T.donde2, hasta: T.eso, render: (t0) => <Donde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cada especie, su código de luz", T.codigo, T.sincronizan, C.yellow],
      ["Se ajustan a sus vecinas", T.ajusta, T.donde2, C.cyan],
    ]}
    tics={[0.6, T.abdomen, T.aplaudiendo]}
  />
);
