import narracion from "../../guion/vialactea/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Franjablan,
  E1Lechederra,
  E2Caminodele,
  E3Estrellas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VIALACTEA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ViaLactea: React.FC = () => (
  <Short
    carpeta="vialactea"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ciudades, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Franjablan", desde: T.ciudades, hasta: T.leche, render: (t0) => <E0Franjablan t0={t0} /> },
      { nombre: "E1Lechederra", desde: T.leche, hasta: T.latin, render: (t0) => <E1Lechederra t0={t0} /> },
      { nombre: "E2Caminodele", desde: T.latin, hasta: T.yp, render: (t0) => <E2Caminodele t0={t0} /> },
      { nombre: "E3Estrellas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Estrellas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["franja blanca", T.ciudades, T.leche, C.purpleLight],
      ["leche derramada", T.leche, T.latin, C.yellow],
      ["camino de leche", T.latin, T.yp, C.cyan],
      ["estrellas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.franja, T.gotas, T.disco, T.incontables]}
  />
);
