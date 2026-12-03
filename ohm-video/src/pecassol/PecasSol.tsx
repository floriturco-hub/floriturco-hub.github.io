import narracion from "../../guion/pecassol/narracion.json";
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
  Melanina,
  Pelirrojos,
  Puntitos,
  T,
} from "./Escenas";

export const DURACION_PECASSOL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PecasSol: React.FC = () => (
  <Short
    carpeta="pecassol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.invierno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.invierno, hasta: T.melanocitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Melanina", desde: T.melanocitos, hasta: T.puntitos, render: (t0) => <Melanina t0={t0} /> },
      { nombre: "Puntitos", desde: T.puntitos, hasta: T.yp, render: (t0) => <Puntitos t0={t0} /> },
      { nombre: "Pelirrojos", desde: T.yp, hasta: T.eso, render: (t0) => <Pelirrojos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Melanina", T.melanina, T.puntitos, C.orange],
      ["Gen MC1R", T.gen, T.eso, C.red],
    ]}
    tics={[0.6, T.ultravioleta, T.rojo]}
  />
);
