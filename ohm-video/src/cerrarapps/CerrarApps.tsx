import narracion from "../../guion/cerrarapps/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Android,
  Bucle,
  Cierre,
  Congela,
  Correo,
  Excepciones,
  Fuerza,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CERRAR_APPS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerrarApps: React.FC = () => (
  <Short
    carpeta="cerrarapps"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mucha, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mucha, hasta: T.sales, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Congela", desde: T.sales, hasta: T.fuerza, render: (t0) => <Congela t0={t0} /> },
      { nombre: "Fuerza", desde: T.fuerza, hasta: T.android, render: (t0) => <Fuerza t0={t0} /> },
      { nombre: "Android", desde: T.android, hasta: T.vale, render: (t0) => <Android t0={t0} /> },
      { nombre: "Excepciones", desde: T.vale, hasta: T.apple2, render: (t0) => <Excepciones t0={t0} /> },
      { nombre: "Correo", desde: T.apple2, hasta: T.cerrar, render: (t0) => <Correo t0={t0} /> },
      { nombre: "Cierre", desde: T.cerrar, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Arranque desde cero", T.cero, T.android, C.red],
      ["«No y no»", T.correo, T.cerrar, C.yellow],
    ]}
    tics={[0.6, T.congela, T.correo]}
  />
);
