import narracion from "../../guion/delfindormir/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cambian,
  Cierre,
  Crias,
  Decide,
  Gancho,
  Mitad,
  Ojo,
  T,
} from "./Escenas";

export const DURACION_DELFIN_DORMIR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DelfinDormir: React.FC = () => (
  <Short
    carpeta="delfindormir"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aire, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aire, hasta: T.solos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Decide", desde: T.solos, hasta: T.medio, render: (t0) => <Decide t0={t0} /> },
      { nombre: "Mitad", desde: T.medio, hasta: T.cambian, render: (t0) => <Mitad t0={t0} /> },
      { nombre: "Cambian", desde: T.cambian, hasta: T.crias, render: (t0) => <Cambian t0={t0} /> },
      { nombre: "Crias", desde: T.crias, hasta: T.ojo2, render: (t0) => <Crias t0={t0} /> },
      { nombre: "Ojo", desde: T.ojo2, hasta: T.asi, render: (t0) => <Ojo t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Duerme con medio cerebro", T.despierta, T.cambian, C.yellow],
      ["Un ojo abierto", T.abierto, T.asi, C.yellow],
    ]}
    tics={[0.6, T.despierta, T.abierto]}
  />
);
