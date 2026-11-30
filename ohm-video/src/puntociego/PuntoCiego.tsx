import narracion from "../../guion/puntociego/narracion.json";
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
  Prueba,
  Relleno,
  Retina,
  T,
} from "./Escenas";

export const DURACION_PUNTOCIEGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PuntoCiego: React.FC = () => (
  <Short
    carpeta="puntociego"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.zona, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.zona, hasta: T.fondo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Retina", desde: T.fondo, hasta: T.notas, render: (t0) => <Retina t0={t0} /> },
      { nombre: "Relleno", desde: T.notas, hasta: T.haz, render: (t0) => <Relleno t0={t0} /> },
      { nombre: "Prueba", desde: T.haz, hasta: T.porEso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Punto ciego", T.ciego, T.notas, C.yellow],
    ]}
    tics={[0.6, T.ciego, T.desaparece]}
  />
);
