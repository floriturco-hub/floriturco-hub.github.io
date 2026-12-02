import narracion from "../../guion/ventilador/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Bucle,
  Capa,
  Cierre,
  Gancho,
  Mito,
  Molestias,
  T,
} from "./Escenas";

export const DURACION_VENTILADOR_DORMIR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VentiladorDormir: React.FC = () => (
  <Short
    carpeta="ventilador"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.corea, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.corea, hasta: T.enfria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Aire", desde: T.enfria, hasta: T.piel, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Capa", desde: T.piel, hasta: T.peligro, render: (t0) => <Capa t0={t0} /> },
      { nombre: "Molestias", desde: T.peligro, hasta: T.corea2, render: (t0) => <Molestias t0={t0} /> },
      { nombre: "Mito", desde: T.corea2, hasta: T.dormir2, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Cierre", desde: T.dormir2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["No enfría el aire: lo mueve", T.moverlo, T.piel, C.cyan],
      ["Mito: no hay pruebas", T.pruebas, T.dormir2, C.yellow],
    ]}
    tics={[0.6, T.refresca, T.pruebas]}
  />
);
