import narracion from "../../guion/cieloviol/narracion.json";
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
  Dispersion,
  Gancho,
  Ojos,
  Razones,
  T,
} from "./Escenas";

export const DURACION_CIELO_VIOLETA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CieloVioleta: React.FC = () => (
  <Short
    carpeta="cieloviol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colores, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.colores, hasta: T.atmosfera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Dispersion", desde: T.atmosfera, hasta: T.tres, render: (t0) => <Dispersion t0={t0} /> },
      { nombre: "Razones", desde: T.tres, hasta: T.culpa2, render: (t0) => <Razones t0={t0} /> },
      { nombre: "Ojos", desde: T.culpa2, hasta: T.eso, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Onda corta: se dispersa más", T.reparten, T.tres, C.cyan],
      ["Tus ojos ven poco violeta", T.sensibles, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.reparten, T.ojos]}
  />
);
