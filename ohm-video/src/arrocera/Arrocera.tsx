import narracion from "../../guion/arrocera/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cien,
  Cierre,
  Corte,
  Curie,
  Gancho,
  Iman,
  T,
} from "./Escenas";

export const DURACION_ARROCERA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Arrocera: React.FC = () => (
  <Short
    carpeta="arrocera"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sencilla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sencilla, hasta: T.agua, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cien", desde: T.agua, hasta: T.debajo, render: (t0) => <Cien t0={t0} /> },
      { nombre: "Iman", desde: T.debajo, hasta: T.absorbe, render: (t0) => <Iman t0={t0} /> },
      { nombre: "Curie", desde: T.absorbe, hasta: T.resorte, render: (t0) => <Curie t0={t0} /> },
      { nombre: "Corte", desde: T.resorte, hasta: T.asi, render: (t0) => <Corte t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Punto de Curie", T.ferrita2, T.resorte, C.yellow],
    ]}
    tics={[0.6, T.suelta, T.corriente]}
  />
);
