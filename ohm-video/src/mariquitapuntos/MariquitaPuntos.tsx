import narracion from "../../guion/mariquitapuntos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unmito,
  E1Unaespecie,
  E2Aliadas,
  E3Advertenci,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MARIQUITAPUNTOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MariquitaPuntos: React.FC = () => (
  <Short
    carpeta="mariquitapuntos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unmito", desde: T.gente, hasta: T.mito, render: (t0) => <E0Unmito t0={t0} /> },
      { nombre: "E1Unaespecie", desde: T.mito, hasta: T.cinco, render: (t0) => <E1Unaespecie t0={t0} /> },
      { nombre: "E2Aliadas", desde: T.cinco, hasta: T.yp, render: (t0) => <E2Aliadas t0={t0} /> },
      { nombre: "E3Advertenci", desde: T.yp, hasta: T.eso, render: (t0) => <E3Advertenci t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un mito", T.gente, T.mito, C.purpleLight],
      ["una especie", T.mito, T.cinco, C.yellow],
      ["aliadas", T.cinco, T.yp, C.cyan],
      ["advertencia", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ano, T.veintidos, T.pulgones, T.amarillo]}
  />
);
