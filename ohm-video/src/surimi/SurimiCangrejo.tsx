import narracion from "../../guion/surimi/narracion.json";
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
  Japon,
  Laminas,
  Mezcla,
  Pescado,
  T,
} from "./Escenas";

export const DURACION_SURIMI_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SurimiCangrejo: React.FC = () => (
  <Short
    carpeta="surimi"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.barritas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.barritas, hasta: T.surimi, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pescado", desde: T.surimi, hasta: T.almidon, render: (t0) => <Pescado t0={t0} /> },
      { nombre: "Mezcla", desde: T.almidon, hasta: T.laminas, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Laminas", desde: T.laminas, hasta: T.quien, render: (t0) => <Laminas t0={t0} /> },
      { nombre: "Japon", desde: T.quien, hasta: T.este2, render: (t0) => <Japon t0={t0} /> },
      { nombre: "Cierre", desde: T.este2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pasta de pescado blanco", T.pasta, T.laminas, C.yellow],
      ["Japón, 1974", T.japon, T.este2, C.cyan],
    ]}
    tics={[0.6, T.pescado, T.pintan]}
  />
);
