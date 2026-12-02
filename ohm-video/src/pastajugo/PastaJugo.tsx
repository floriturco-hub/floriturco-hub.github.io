import narracion from "../../guion/pastajugo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Amargo,
  Balanza,
  Bucle,
  Cierre,
  Dulce,
  Espuma,
  Gancho,
  SinLauril,
  T,
} from "./Escenas";

export const DURACION_PASTA_JUGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PastaJugo: React.FC = () => (
  <Short
    carpeta="pastajugo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lavas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lavas, hasta: T.culpa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Espuma", desde: T.culpa, hasta: T.rato, render: (t0) => <Espuma t0={t0} /> },
      { nombre: "Dulce", desde: T.rato, hasta: T.ademas, render: (t0) => <Dulce t0={t0} /> },
      { nombre: "Amargo", desde: T.ademas, hasta: T.menos, render: (t0) => <Amargo t0={t0} /> },
      { nombre: "Balanza", desde: T.menos, hasta: T.pasta2, render: (t0) => <Balanza t0={t0} /> },
      { nombre: "SinLauril", desde: T.pasta2, hasta: T.eso, render: (t0) => <SinLauril t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Apaga lo dulce", T.dulce, T.ademas, C.yellow],
      ["Pastas sin laurilsulfato", T.hay, T.eso, C.cyan],
    ]}
    tics={[0.6, T.sodio, T.mal]}
  />
);
