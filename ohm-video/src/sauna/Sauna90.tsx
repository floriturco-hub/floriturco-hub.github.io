import narracion from "../../guion/sauna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Cierre,
  Gancho,
  Rapido,
  Seco,
  Vapor,
  T,
} from "./Escenas";

export const DURACION_SAUNA_90_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Sauna90: React.FC = () => (
  <Short
    carpeta="sauna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.finlandesa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.finlandesa, hasta: T.temperatura, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rapido", desde: T.temperatura, hasta: T.seco, render: (t0) => <Rapido t0={t0} /> },
      { nombre: "Seco", desde: T.seco, hasta: T.piedras, render: (t0) => <Seco t0={t0} /> },
      { nombre: "Vapor", desde: T.piedras, hasta: T.agua2, render: (t0) => <Vapor t0={t0} /> },
      { nombre: "Agua", desde: T.agua2, hasta: T.asi, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El aire conduce mal el calor", T.conductor, T.seco, C.orange],
      ["El agua: ×25 más rápido", T.veinticinco, T.asi, C.cyan],
    ]}
    tics={[0.6, T.enfria, T.calor2]}
  />
);
