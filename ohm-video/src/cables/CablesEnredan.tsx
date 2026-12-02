import narracion from "../../guion/cables/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Azar,
  Bucle,
  Cierre,
  Experimento,
  Gancho,
  Largo,
  Tejer,
  T,
} from "./Escenas";

export const DURACION_CABLES_ENREDAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CablesEnredan: React.FC = () => (
  <Short
    carpeta="cables"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.audifonos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.audifonos, hasta: T.y2007, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Experimento", desde: T.y2007, hasta: T.punta, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Tejer", desde: T.punta, hasta: T.formas, render: (t0) => <Tejer t0={t0} /> },
      { nombre: "Azar", desde: T.formas, hasta: T.largo2, render: (t0) => <Azar t0={t0} /> },
      { nombre: "Largo", desde: T.largo2, hasta: T.eso, render: (t0) => <Largo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hay más formas de enredarse", T.azar, T.largo2, C.red],
      ["1,5 m: casi la mitad de las veces", T.mitad, T.eso, C.yellow],
    ]}
    tics={[0.6, T.rapidisimo, T.mitad]}
  />
);
