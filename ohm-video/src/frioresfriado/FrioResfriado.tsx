import narracion from "../../guion/frioresfriado/narracion.json";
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
  Gancho,
  Invierno,
  Nariz,
  Virus2,
  T,
} from "./Escenas";

export const DURACION_FRIORESFRIADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FrioResfriado: React.FC = () => (
  <Short
    carpeta="frioresfriado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.abuela, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.abuela, hasta: T.virus, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Virus2", desde: T.virus, hasta: T.cerrados, render: (t0) => <Virus2 t0={t0} /> },
      { nombre: "Invierno", desde: T.cerrados, hasta: T.yp, render: (t0) => <Invierno t0={t0} /> },
      { nombre: "Nariz", desde: T.yp, hasta: T.eso, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Son virus", T.virus, T.cerrados, C.yellow],
      ["Nariz fría", T.nariz, T.eso, C.cyan],
    ]}
    tics={[0.6, T.saltan, T.celulas]}
  />
);
