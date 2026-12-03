import narracion from "../../guion/dienteleon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Anillo,
  Bucle,
  Cierre,
  Gancho,
  Penacho,
  Tunel,
  T,
} from "./Escenas";

export const DURACION_DIENTELEON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DienteLeon: React.FC = () => (
  <Short
    carpeta="dienteleon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.soplido, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.soplido, hasta: T.cada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Penacho", desde: T.cada, hasta: T.parece, render: (t0) => <Penacho t0={t0} /> },
      { nombre: "Tunel", desde: T.parece, hasta: T.ya, render: (t0) => <Tunel t0={t0} /> },
      { nombre: "Anillo", desde: T.ya, hasta: T.eso, render: (t0) => <Anillo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más del 90 % es aire", T.noventa, T.parece, C.yellow],
      ["Un remolino de aire la sostiene", T.quieto, T.eso, C.cyan],
    ]}
    tics={[0.6, T.noventa, T.remolino]}
  />
);
