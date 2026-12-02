import narracion from "../../guion/oymyakon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Autos,
  Bucle,
  Cierre,
  Gancho,
  Pueblo,
  Valle,
  Vida,
  T,
} from "./Escenas";

export const DURACION_OYMYAKON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Oymyakon: React.FC = () => (
  <Short
    carpeta="oymyakon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siberia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.siberia, hasta: T.oymyakon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pueblo", desde: T.oymyakon, hasta: T.valle, render: (t0) => <Pueblo t0={t0} /> },
      { nombre: "Valle", desde: T.valle, hasta: T.pestanas, render: (t0) => <Valle t0={t0} /> },
      { nombre: "Vida", desde: T.pestanas, hasta: T.autos2, render: (t0) => <Vida t0={t0} /> },
      { nombre: "Autos", desde: T.autos2, hasta: T.asi, render: (t0) => <Autos t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El aire frío pesa más: se estanca", T.atrapado, T.pestanas, C.cyan],
      ["Autos encendidos todo el día", T.encendidos, T.asi, C.yellow],
    ]}
    tics={[0.6, T.cincuenta, T.atrapado]}
  />
);
