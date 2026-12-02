import narracion from "../../guion/cocavidrio/narracion.json";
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
  Fria,
  Gancho,
  LataEsc,
  Mexico,
  Plastico,
  Vidrio,
  T,
} from "./Escenas";

export const DURACION_COCA_VIDRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CocaVidrio: React.FC = () => (
  <Short
    carpeta="cocavidrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.jura, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.jura, hasta: T.receta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vidrio", desde: T.receta, hasta: T.plastico, render: (t0) => <Vidrio t0={t0} /> },
      { nombre: "Plastico", desde: T.plastico, hasta: T.lata, render: (t0) => <Plastico t0={t0} /> },
      { nombre: "LataEsc", desde: T.lata, hasta: T.ademas, render: (t0) => <LataEsc t0={t0} /> },
      { nombre: "Fria", desde: T.ademas, hasta: T.mexico2, render: (t0) => <Fria t0={t0} /> },
      { nombre: "Mexico", desde: T.mexico2, hasta: T.eso, render: (t0) => <Mexico t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El vidrio conserva el gas", T.burbujas, T.plastico, C.cyan],
      ["México: azúcar de caña", T.cana, T.eso, C.yellow],
    ]}
    tics={[0.6, T.vidrio, T.cana]}
  />
);
