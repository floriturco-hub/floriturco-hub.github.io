import narracion from "../../guion/tenisojal/narracion.json";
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
  Herrete,
  Nudo,
  Talon,
  T,
} from "./Escenas";

export const DURACION_TENISOJAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TenisOjal: React.FC = () => (
  <Short
    carpeta="tenisojal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tenis, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tenis, hasta: T.nudo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nudo", desde: T.nudo, hasta: T.tobillo, render: (t0) => <Nudo t0={t0} /> },
      { nombre: "Talon", desde: T.tobillo, hasta: T.yp, render: (t0) => <Talon t0={t0} /> },
      { nombre: "Herrete", desde: T.yp, hasta: T.eso, render: (t0) => <Herrete t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Nudo de corredor", T.nudo, T.tobillo, C.cyan],
      ["El herrete", T.herrete, T.eso, C.yellow],
    ]}
    tics={[0.6, T.tiras, T.herrete]}
  />
);
