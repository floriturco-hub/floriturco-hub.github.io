import narracion from "../../guion/aguablanca/narracion.json";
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
  Escapa,
  Gancho,
  Invierno,
  Luz,
  Presion,
  Prueba,
  T,
} from "./Escenas";

export const DURACION_AGUABLANCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguaBlanca: React.FC = () => (
  <Short
    carpeta="aguablanca"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.grifo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.grifo, hasta: T.tuberias, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Presion", desde: T.tuberias, hasta: T.salir, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Escapa", desde: T.salir, hasta: T.desvia, render: (t0) => <Escapa t0={t0} /> },
      { nombre: "Luz", desde: T.desvia, hasta: T.invierno, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Invierno", desde: T.invierno, hasta: T.abajo, render: (t0) => <Invierno t0={t0} /> },
      { nombre: "Prueba", desde: T.abajo, hasta: T.porEso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ley de Henry", T.disuelto, T.salir, C.yellow],
      ["Dispersión de la luz", T.desvia, T.invierno, C.cyan],
    ]}
    tics={[0.6, T.golpe, T.inofensiva]}
  />
);
