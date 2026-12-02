import narracion from "../../guion/fotosluna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Brillo,
  Bucle,
  Cierre,
  Estacion,
  Exposicion,
  Gancho,
  Montaje,
  Prueba,
  T,
} from "./Escenas";

export const DURACION_FOTOS_LUNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FotosLuna: React.FC = () => (
  <Short
    carpeta="fotosluna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fotos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fotos, hasta: T.montaje, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Montaje", desde: T.montaje, hasta: T.dia, render: (t0) => <Montaje t0={t0} /> },
      { nombre: "Brillo", desde: T.dia, hasta: T.quemadas, render: (t0) => <Brillo t0={t0} /> },
      { nombre: "Exposicion", desde: T.quemadas, hasta: T.estacion, render: (t0) => <Exposicion t0={t0} /> },
      { nombre: "Estacion", desde: T.estacion, hasta: T.prueba2, render: (t0) => <Estacion t0={t0} /> },
      { nombre: "Prueba", desde: T.prueba2, hasta: T.eso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Exposición corta: no salen las estrellas", T.exposicion, T.estacion, C.yellow],
      ["Haz la prueba con tu celular", T.noche, T.eso, C.yellow],
    ]}
    tics={[0.6, T.montaje, T.negro2]}
  />
);
