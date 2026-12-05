import narracion from "../../guion/pompascolores/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Transparen,
  E1Dosreflejo,
  E2Remolinos,
  E3Negra,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_POMPASCOLORES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PompasColores: React.FC = () => (
  <Short
    carpeta="pompascolores"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.transparente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Transparen", desde: T.transparente, hasta: T.pelicula, render: (t0) => <E0Transparen t0={t0} /> },
      { nombre: "E1Dosreflejo", desde: T.pelicula, hasta: T.anulan, render: (t0) => <E1Dosreflejo t0={t0} /> },
      { nombre: "E2Remolinos", desde: T.anulan, hasta: T.yp, render: (t0) => <E2Remolinos t0={t0} /> },
      { nombre: "E3Negra", desde: T.yp, hasta: T.eso, render: (t0) => <E3Negra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["transparente", T.transparente, T.pelicula, C.purpleLight],
      ["dos reflejos", T.pelicula, T.anulan, C.yellow],
      ["remolinos", T.anulan, T.yp, C.cyan],
      ["negra", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.remolinos, T.grosor, T.aceite, T.reventar]}
  />
);
