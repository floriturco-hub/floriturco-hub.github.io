import narracion from "../../guion/estrellamuerta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cerca,
  Cierre,
  Gancho,
  Luz,
  Vida,
  T,
} from "./Escenas";

export const DURACION_ESTRELLAMUERTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstrellaMuerta: React.FC = () => (
  <Short
    carpeta="estrellamuerta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.cierto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Luz", desde: T.cierto, hasta: T.pero, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Cerca", desde: T.pero, hasta: T.yp, render: (t0) => <Cerca t0={t0} /> },
      { nombre: "Vida", desde: T.yp, hasta: T.eso, render: (t0) => <Vida t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Casi todas están cerca", T.mil, T.yp, C.cyan],
      ["Viven millones de años", T.millones, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cercana, T.adivinar]}
  />
);
