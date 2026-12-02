import narracion from "../../guion/saharaverde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ciclo,
  Cierre,
  Gancho,
  Monzon,
  Pruebas,
  Trompo,
  T,
} from "./Escenas";

export const DURACION_SAHARA_VERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SaharaVerde: React.FC = () => (
  <Short
    carpeta="saharaverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.desierto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.desierto, hasta: T.pruebas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pruebas", desde: T.pruebas, hasta: T.orbita, render: (t0) => <Pruebas t0={t0} /> },
      { nombre: "Trompo", desde: T.orbita, hasta: T.lluvia, render: (t0) => <Trompo t0={t0} /> },
      { nombre: "Monzon", desde: T.lluvia, hasta: T.volvera2, render: (t0) => <Monzon t0={t0} /> },
      { nombre: "Ciclo", desde: T.volvera2, hasta: T.sahara2, render: (t0) => <Ciclo t0={t0} /> },
      { nombre: "Cierre", desde: T.sahara2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La Tierra se bambolea como un trompo", T.trompo, T.lluvia, C.cyan],
      ["Ciclo de unos 20.000 años", T.veinte, T.sahara2, C.yellow],
    ]}
    tics={[0.6, T.nadando, T.lejos]}
  />
);
