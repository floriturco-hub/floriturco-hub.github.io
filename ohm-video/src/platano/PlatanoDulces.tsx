import narracion from "../../guion/platano/narracion.json";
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
  GrosMichel,
  Hongo,
  Molecula,
  T,
} from "./Escenas";

export const DURACION_PLATANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlatanoDulces: React.FC = () => (
  <Short
    carpeta="platano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dulces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dulces, hasta: T.sabor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Molecula", desde: T.sabor, hasta: T.pero, render: (t0) => <Molecula t0={t0} /> },
      { nombre: "GrosMichel", desde: T.pero, hasta: T.anos, render: (t0) => <GrosMichel t0={t0} /> },
      { nombre: "Hongo", desde: T.anos, hasta: T.eso, render: (t0) => <Hongo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Acetato de isoamilo", T.acetato, T.pero, C.yellow],
      ["Gros Michel → Cavendish", T.productores, T.eso, C.cyan],
    ]}
    tics={[0.6, T.variedad, T.productores]}
  />
);
