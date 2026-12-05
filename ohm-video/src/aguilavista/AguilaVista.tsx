import narracion from "../../guion/aguilavista/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Desdeelcie,
  E1Ojosenorme,
  E2Doszooms,
  E3Untitular,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AGUILAVISTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguilaVista: React.FC = () => (
  <Short
    carpeta="aguilavista"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.conejo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Desdeelcie", desde: T.conejo, hasta: T.cabeza, render: (t0) => <E0Desdeelcie t0={t0} /> },
      { nombre: "E1Ojosenorme", desde: T.cabeza, hasta: T.zoom, render: (t0) => <E1Ojosenorme t0={t0} /> },
      { nombre: "E2Doszooms", desde: T.zoom, hasta: T.yp, render: (t0) => <E2Doszooms t0={t0} /> },
      { nombre: "E3Untitular", desde: T.yp, hasta: T.eso, render: (t0) => <E3Untitular t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["desde el cielo", T.conejo, T.cabeza, C.purpleLight],
      ["ojos enormes", T.cabeza, T.zoom, C.yellow],
      ["dos zooms", T.zoom, T.yp, C.cyan],
      ["un titular", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hierba, T.fovea, T.nitido, T.cancha]}
  />
);
