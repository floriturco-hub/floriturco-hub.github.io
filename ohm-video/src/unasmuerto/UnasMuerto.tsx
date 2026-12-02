import narracion from "../../guion/unasmuerto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barba,
  Bucle,
  Cierre,
  Corazon,
  Gancho,
  Piel,
  Raiz,
  T,
} from "./Escenas";

export const DURACION_UNAS_MUERTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UnasMuerto: React.FC = () => (
  <Short
    carpeta="unasmuerto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.raiz, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Raiz", desde: T.raiz, hasta: T.corazon, render: (t0) => <Raiz t0={t0} /> },
      { nombre: "Corazon", desde: T.corazon, hasta: T.agua, render: (t0) => <Corazon t0={t0} /> },
      { nombre: "Piel", desde: T.agua, hasta: T.barba2, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Barba", desde: T.barba2, hasta: T.unas2, render: (t0) => <Barba t0={t0} /> },
      { nombre: "Cierre", desde: T.unas2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin sangre, no crecen", T.acaba, T.agua, C.red],
      ["La piel se retrae", T.retrae, T.barba2, C.yellow],
    ]}
    tics={[0.6, T.acaba, T.expuestas]}
  />
);
