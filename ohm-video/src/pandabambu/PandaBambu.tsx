import narracion from "../../guion/pandabambu/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ahorro,
  Bucle,
  Cierre,
  Gancho,
  Intestino,
  Pulgar,
  T,
} from "./Escenas";

export const DURACION_PANDABAMBU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PandaBambu: React.FC = () => (
  <Short
    carpeta="pandabambu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gigante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gigante, hasta: T.intestino, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Intestino", desde: T.intestino, hasta: T.ahorra, render: (t0) => <Intestino t0={t0} /> },
      { nombre: "Ahorro", desde: T.ahorra, hasta: T.yp, render: (t0) => <Ahorro t0={t0} /> },
      { nombre: "Pulgar", desde: T.yp, hasta: T.eso, render: (t0) => <Pulgar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un oso carnívoro", T.gigante, T.intestino, C.red],
      ["come sin parar", T.intestino, T.ahorra, C.yellow],
      ["modo ahorro", T.ahorra, T.yp, C.cyan],
      ["el pulgar falso", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.carnivoro, T.kilos, T.umami, T.sexto]}
  />
);
