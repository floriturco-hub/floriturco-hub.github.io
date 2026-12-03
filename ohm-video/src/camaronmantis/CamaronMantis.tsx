import narracion from "../../guion/camaronmantis/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Burbuja,
  Cierre,
  Gancho,
  Mazos,
  Ojos,
  T,
} from "./Escenas";

export const DURACION_CAMARONMANTIS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CamaronMantis: React.FC = () => (
  <Short
    carpeta="camaronmantis"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.golpea, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.golpea, hasta: T.mantis, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mazos", desde: T.mantis, hasta: T.hervir, render: (t0) => <Mazos t0={t0} /> },
      { nombre: "Burbuja", desde: T.hervir, hasta: T.yp, render: (t0) => <Burbuja t0={t0} /> },
      { nombre: "Ojos", desde: T.yp, hasta: T.eso, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cavitación", T.hervir, T.impactos, C.cyan],
      ["Doble impacto", T.impactos, T.yp, C.orange],
    ]}
    tics={[0.6, T.kilometros, T.estalla]}
  />
);
