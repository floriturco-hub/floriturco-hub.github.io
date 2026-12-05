import narracion from "../../guion/gatomaulla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Entregatos,
  E1Degatitos,
  E2Funciona,
  E3Elllanto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GATOMAULLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoMaulla: React.FC = () => (
  <Short
    carpeta="gatomaulla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.olores, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Entregatos", desde: T.olores, hasta: T.gatitos, render: (t0) => <E0Entregatos t0={t0} /> },
      { nombre: "E1Degatitos", desde: T.gatitos, hasta: T.puerta, render: (t0) => <E1Degatitos t0={t0} /> },
      { nombre: "E2Funciona", desde: T.puerta, hasta: T.yp, render: (t0) => <E2Funciona t0={t0} /> },
      { nombre: "E3Elllanto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elllanto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["entre gatos", T.olores, T.gatitos, C.purpleLight],
      ["de gatitos", T.gatitos, T.puerta, C.yellow],
      ["funciona", T.puerta, T.yp, C.cyan],
      ["el llanto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.bufidos, T.adultos, T.salvajes, T.bebe]}
  />
);
