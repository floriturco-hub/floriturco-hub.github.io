import narracion from "../../guion/leeroscuras/narracion.json";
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
  Descanso,
  Gancho,
  Miopia,
  Pupila,
  Seco,
  T,
} from "./Escenas";

export const DURACION_LEER_OSCURAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LeerOscuras: React.FC = () => (
  <Short
    carpeta="leeroscuras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nino, hasta: T.poca, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pupila", desde: T.poca, hasta: T.parpadeas, render: (t0) => <Pupila t0={t0} /> },
      { nombre: "Seco", desde: T.parpadeas, hasta: T.descansar, render: (t0) => <Seco t0={t0} /> },
      { nombre: "Descanso", desde: T.descansar, hasta: T.importa, render: (t0) => <Descanso t0={t0} /> },
      { nombre: "Miopia", desde: T.importa, hasta: T.leer, render: (t0) => <Miopia t0={t0} /> },
      { nombre: "Cierre", desde: T.leer, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cansa, pero no daña", T.descansar, T.importa, C.yellow],
      ["Miopía: más aire libre", T.aire, T.leer, C.cyan],
    ]}
    tics={[0.6, T.maximo, T.permanente]}
  />
);
