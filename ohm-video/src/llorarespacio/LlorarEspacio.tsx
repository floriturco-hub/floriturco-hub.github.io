import narracion from "../../guion/llorarespacio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bola,
  Bucle,
  Caminata,
  Cierre,
  Gancho,
  Gravedad,
  Hadfield,
  T,
} from "./Escenas";

export const DURACION_LLORAR_ESPACIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LlorarEspacio: React.FC = () => (
  <Short
    carpeta="llorarespacio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tierra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tierra, hasta: T.producen, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gravedad", desde: T.producen, hasta: T.tension, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "Bola", desde: T.tension, hasta: T.hadfield, render: (t0) => <Bola t0={t0} /> },
      { nombre: "Hadfield", desde: T.hadfield, hasta: T.caminata2, render: (t0) => <Hadfield t0={t0} /> },
      { nombre: "Caminata", desde: T.caminata2, hasta: T.asi, render: (t0) => <Caminata t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin gravedad: una bola de agua", T.crece, T.hadfield, C.cyan],
      ["La bola pasó al otro ojo", T.otro, T.asi, C.red],
    ]}
    tics={[0.6, T.bola, T.otro]}
  />
);
