import narracion from "../../guion/botijo/narracion.json";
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
  Evapora,
  Gancho,
  India,
  Poros,
  Seco,
  T,
} from "./Escenas";

export const DURACION_BOTIJO_FRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BotijoFrio: React.FC = () => (
  <Short
    carpeta="botijo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.barro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.barro, hasta: T.esmaltado, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Poros", desde: T.esmaltado, hasta: T.evaporarse, render: (t0) => <Poros t0={t0} /> },
      { nombre: "Evapora", desde: T.evaporarse, hasta: T.seco, render: (t0) => <Evapora t0={t0} /> },
      { nombre: "Seco", desde: T.seco, hasta: T.india2, render: (t0) => <Seco t0={t0} /> },
      { nombre: "India", desde: T.india2, hasta: T.asi, render: (t0) => <India t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Al evaporarse se lleva el calor", T.calor, T.seco, C.orange],
      ["India: la matka", T.matka, T.asi, C.orange],
    ]}
    tics={[0.6, T.calor, T.matka]}
  />
);
