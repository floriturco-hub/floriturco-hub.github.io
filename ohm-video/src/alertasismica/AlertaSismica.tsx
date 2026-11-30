import narracion from "../../guion/alertasismica/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Carrera,
  Cierre,
  Costa,
  Gancho,
  Japon,
  Ventaja,
  T,
} from "./Escenas";

export const DURACION_ALERTASISMICA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AlertaSismica: React.FC = () => (
  <Short
    carpeta="alertasismica"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ciudad, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ciudad, hasta: T.capital, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Costa", desde: T.capital, hasta: T.radio, render: (t0) => <Costa t0={t0} /> },
      { nombre: "Carrera", desde: T.radio, hasta: T.ventaja, render: (t0) => <Carrera t0={t0} /> },
      { nombre: "Ventaja", desde: T.ventaja, hasta: T.japon, render: (t0) => <Ventaja t0={t0} /> },
      { nombre: "Japon", desde: T.japon, hasta: T.porEso, render: (t0) => <Japon t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ondas sísmicas", T.ondas, T.radio, C.cyan],
      ["Alerta temprana", T.ventaja, T.japon, C.yellow],
    ]}
    tics={[0.6, T.radio, T.minuto]}
  />
);
