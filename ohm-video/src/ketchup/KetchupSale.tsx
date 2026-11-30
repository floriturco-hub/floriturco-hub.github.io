import narracion from "../../guion/ketchup/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cae,
  Cierre,
  Gancho,
  Red,
  Truco,
  T,
} from "./Escenas";

export const DURACION_KETCHUP_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const KetchupSale: React.FC = () => (
  <Short
    carpeta="ketchup"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.volteas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.volteas, hasta: T.reposo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Red", desde: T.reposo, hasta: T.moverse, render: (t0) => <Red t0={t0} /> },
      { nombre: "Cae", desde: T.moverse, hasta: T.truco, render: (t0) => <Cae t0={t0} /> },
      { nombre: "Truco", desde: T.truco, hasta: T.porEso, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Fluido no newtoniano", T.agitas, T.moverse, C.yellow],
    ]}
    tics={[0.6, T.golpe, T.repente]}
  />
);
