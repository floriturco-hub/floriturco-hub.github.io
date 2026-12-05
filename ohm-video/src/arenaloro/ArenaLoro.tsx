import narracion from "../../guion/arenaloro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Arenadepez,
  E1Unpico,
  E2Lomuele,
  E3Cientosdek,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARENALORO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArenaLoro: React.FC = () => (
  <Short
    carpeta="arenaloro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tropicales, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Arenadepez", desde: T.tropicales, hasta: T.loro, render: (t0) => <E0Arenadepez t0={t0} /> },
      { nombre: "E1Unpico", desde: T.loro, hasta: T.carbonato, render: (t0) => <E1Unpico t0={t0} /> },
      { nombre: "E2Lomuele", desde: T.carbonato, hasta: T.yp, render: (t0) => <E2Lomuele t0={t0} /> },
      { nombre: "E3Cientosdek", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cientosdek t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["arena de pez", T.tropicales, T.loro, C.purpleLight],
      ["un pico", T.loro, T.carbonato, C.yellow],
      ["lo muele", T.carbonato, T.yp, C.cyan],
      ["cientos de kilos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pez, T.algas, T.maldivas, T.kilos]}
  />
);
