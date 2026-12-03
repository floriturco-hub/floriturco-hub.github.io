import narracion from "../../guion/orejascrecen/narracion.json";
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
  Estudio,
  Gancho,
  Gravedad,
  Nariz,
  T,
} from "./Escenas";

export const DURACION_OREJASCRECEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OrejasCrecen: React.FC = () => (
  <Short
    carpeta="orejascrecen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mayores, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mayores, hasta: T.estudio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estudio", desde: T.estudio, hasta: T.colageno, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Gravedad", desde: T.colageno, hasta: T.yp, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "Nariz", desde: T.yp, hasta: T.eso, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pierde colágeno", T.colageno, T.yp, C.orange],
      ["La nariz", T.nariz, T.eso, C.yellow],
    ]}
    tics={[0.6, T.milimetros, T.nariz]}
  />
);
