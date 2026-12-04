import narracion from "../../guion/semanasiete/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Astros,
  Babilonia,
  Bucle,
  Cierre,
  Gancho,
  Nombres,
  T,
} from "./Escenas";

export const DURACION_SEMANASIETE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SemanaSiete: React.FC = () => (
  <Short
    carpeta="semanasiete"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vienen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vienen, hasta: T.babilonia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Babilonia", desde: T.babilonia, hasta: T.astros, render: (t0) => <Babilonia t0={t0} /> },
      { nombre: "Astros", desde: T.astros, hasta: T.yp, render: (t0) => <Astros t0={t0} /> },
      { nombre: "Nombres", desde: T.yp, hasta: T.eso, render: (t0) => <Nombres t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no encaja con nada", T.vienen, T.babilonia, C.cyan],
      ["Babilonia", T.babilonia, T.astros, C.yellow],
      ["siete astros", T.astros, T.yp, C.orange],
      ["los nombres", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.encaja, T.cuatro, T.planetas, T.lunes, T.viernes]}
  />
);
