import narracion from "../../guion/globohelio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aldiasigui,
  E1Atomosdimi,
  E2Huecosenel,
  E3Aluminio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GLOBOHELIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GloboHelio: React.FC = () => (
  <Short
    carpeta="globohelio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.normal, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aldiasigui", desde: T.normal, hasta: T.ligero, render: (t0) => <E0Aldiasigui t0={t0} /> },
      { nombre: "E1Atomosdimi", desde: T.ligero, hasta: T.latex, render: (t0) => <E1Atomosdimi t0={t0} /> },
      { nombre: "E2Huecosenel", desde: T.latex, hasta: T.yp, render: (t0) => <E2Huecosenel t0={t0} /> },
      { nombre: "E3Aluminio", desde: T.yp, hasta: T.eso, render: (t0) => <E3Aluminio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["al día siguiente", T.normal, T.ligero, C.purpleLight],
      ["átomos diminutos", T.ligero, T.latex, C.yellow],
      ["huecos en el látex", T.latex, T.yp, C.cyan],
      ["aluminio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.suelo, T.sueltos, T.escapa, T.retienen]}
  />
);
