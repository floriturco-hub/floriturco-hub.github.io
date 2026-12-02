import narracion from "../../guion/lunaenorme/narracion.json";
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
  Comparacion,
  Cupula,
  Dedo,
  Foto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LUNA_ENORME_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LunaEnorme: React.FC = () => (
  <Short
    carpeta="lunaenorme"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.horizonte, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.horizonte, hasta: T.tamano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Foto", desde: T.tamano, hasta: T.idea, render: (t0) => <Foto t0={t0} /> },
      { nombre: "Comparacion", desde: T.idea, hasta: T.otra, render: (t0) => <Comparacion t0={t0} /> },
      { nombre: "Cupula", desde: T.otra, hasta: T.prueba2, render: (t0) => <Cupula t0={t0} /> },
      { nombre: "Dedo", desde: T.prueba2, hasta: T.eso, render: (t0) => <Dedo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mide lo mismo: es una ilusión", T.ilusion, T.idea, C.cyan],
      ["Prueba: tu meñique la tapa igual", T.igual, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ilusion, T.menique]}
  />
);
