import narracion from "../../guion/bisiesto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cesar,
  Cierre,
  Desfase,
  Gancho,
  Gregorio,
  Orbita,
  T,
} from "./Escenas";

export const DURACION_BISIESTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Bisiesto: React.FC = () => (
  <Short
    carpeta="bisiesto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuatro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuatro, hasta: T.tierra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Orbita", desde: T.tierra, hasta: T.corrigieramos, render: (t0) => <Orbita t0={t0} /> },
      { nombre: "Desfase", desde: T.corrigieramos, hasta: T.julio, render: (t0) => <Desfase t0={t0} /> },
      { nombre: "Cesar", desde: T.julio, hasta: T.diez2, render: (t0) => <Cesar t0={t0} /> },
      { nombre: "Gregorio", desde: T.diez2, hasta: T.eso, render: (t0) => <Gregorio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["+11 minutos de más al año", T.once, T.diez2, C.orange],
      ["Se saltaron 10 días", T.viernes, T.eso, C.yellow],
    ]}
    tics={[0.6, T.seis, T.viernes]}
  />
);
