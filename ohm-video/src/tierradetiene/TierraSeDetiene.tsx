import narracion from "../../guion/tierradetiene/narracion.json";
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
  Despacio,
  Ecuador,
  Frena,
  Gancho,
  Viento,
  T,
} from "./Escenas";

export const DURACION_TIERRA_DETIENE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TierraSeDetiene: React.FC = () => (
  <Short
    carpeta="tierradetiene"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.ecuador, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ecuador", desde: T.ecuador, hasta: T.planeta, render: (t0) => <Ecuador t0={t0} /> },
      { nombre: "Frena", desde: T.planeta, hasta: T.aire2, render: (t0) => <Frena t0={t0} /> },
      { nombre: "Viento", desde: T.aire2, hasta: T.suerte, render: (t0) => <Viento t0={t0} /> },
      { nombre: "Despacio", desde: T.suerte, hasta: T.detiene2, render: (t0) => <Despacio t0={t0} /> },
      { nombre: "Cierre", desde: T.detiene2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["1670 km/h en el ecuador", T.kilometros, T.planeta, C.yellow],
      ["El día: +2 ms por siglo", T.milisegundos, T.detiene2, C.cyan],
    ]}
    tics={[0.6, T.golpe, T.planeta]}
  />
);
