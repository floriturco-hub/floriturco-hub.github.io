import narracion from "../../guion/agujeronegro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Amigo,
  Bucle,
  Cierre,
  Espagueti,
  Gancho,
  Tamano,
  Tira,
  T,
} from "./Escenas";

export const DURACION_AGUJERO_NEGRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AgujeroNegro: React.FC = () => (
  <Short
    carpeta="agujeronegro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.gravedad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tira", desde: T.gravedad, hasta: T.estira, render: (t0) => <Tira t0={t0} /> },
      { nombre: "Espagueti", desde: T.estira, hasta: T.pequeno, render: (t0) => <Espagueti t0={t0} /> },
      { nombre: "Tamano", desde: T.pequeno, hasta: T.amigo2, render: (t0) => <Tamano t0={t0} /> },
      { nombre: "Amigo", desde: T.amigo2, hasta: T.eso, render: (t0) => <Amigo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Te estira como un espagueti", T.espagueti, T.pequeno, C.yellow],
      ["Desde fuera: como congelado", T.congelado, T.eso, C.red],
    ]}
    tics={[0.6, T.literalmente, T.desaparecer]}
  />
);
