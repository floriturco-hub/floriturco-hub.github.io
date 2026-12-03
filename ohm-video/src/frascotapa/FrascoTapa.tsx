import narracion from "../../guion/frascotapa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Abrir,
  Boton,
  Bucle,
  Cierre,
  Gancho,
  Vacio,
  T,
} from "./Escenas";

export const DURACION_FRASCOTAPA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FrascoTapa: React.FC = () => (
  <Short
    carpeta="frascotapa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nuevo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nuevo, hasta: T.caliente, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vacio", desde: T.caliente, hasta: T.golpear, render: (t0) => <Vacio t0={t0} /> },
      { nombre: "Abrir", desde: T.golpear, hasta: T.yp, render: (t0) => <Abrir t0={t0} /> },
      { nombre: "Boton", desde: T.yp, hasta: T.eso, render: (t0) => <Boton t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vacío dentro", T.vacio, T.golpear, C.cyan],
      ["El botón", T.hundido, T.eso, C.yellow],
    ]}
    tics={[0.6, T.golpear, T.salta]}
  />
);
