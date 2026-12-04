import narracion from "../../guion/pezpayaso/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cambio,
  Cierre,
  Gancho,
  Jerarquia,
  Pelicula,
  T,
} from "./Escenas";

export const DURACION_PEZPAYASO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PezPayaso: React.FC = () => (
  <Short
    carpeta="pezpayaso"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peces, hasta: T.pareja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Jerarquia", desde: T.pareja, hasta: T.muere, render: (t0) => <Jerarquia t0={t0} /> },
      { nombre: "Cambio", desde: T.muere, hasta: T.yp, render: (t0) => <Cambio t0={t0} /> },
      { nombre: "Pelicula", desde: T.yp, hasta: T.eso, render: (t0) => <Pelicula t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["todos nacen machos", T.peces, T.pareja, C.cyan],
      ["una pareja manda", T.pareja, T.muere, C.yellow],
      ["el macho se vuelve hembra", T.muere, T.yp, C.orange],
      ["¿y la película?", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.machos, T.reproductor, T.transforma, T.papa]}
  />
);
