import narracion from "../../guion/peritomoreno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Arco,
  Bucle,
  Cierre,
  Cuanto,
  Dique,
  Gancho,
  Nombre,
  Rio,
  T,
} from "./Escenas";

export const DURACION_PERITO_MORENO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PeritoMoreno: React.FC = () => (
  <Short
    carpeta="peritomoreno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.patagonia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.patagonia, hasta: T.perito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.perito, hasta: T.rio, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Rio", desde: T.rio, hasta: T.orilla, render: (t0) => <Rio t0={t0} /> },
      { nombre: "Dique", desde: T.orilla, hasta: T.tunel, render: (t0) => <Dique t0={t0} /> },
      { nombre: "Arco", desde: T.tunel, hasta: T.cuanto2, render: (t0) => <Arco t0={t0} /> },
      { nombre: "Cuanto", desde: T.cuanto2, hasta: T.eso, render: (t0) => <Cuanto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Toca la orilla: parte el lago", T.dos, T.tunel, C.cyan],
      ["Túnel, arco… y colapso", T.colapsa, T.cuanto2, C.red],
    ]}
    tics={[0.6, T.edificios, T.colapsa]}
  />
);
