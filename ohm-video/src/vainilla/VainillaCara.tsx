import narracion from "../../guion/vainilla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Albius,
  Bucle,
  Cierre,
  Gancho,
  Hoy,
  Orquidea,
  SinVainas,
  T,
} from "./Escenas";

export const DURACION_VAINILLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VainillaCara: React.FC = () => (
  <Short
    carpeta="vainilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.especia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.especia, hasta: T.orquidea, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Orquidea", desde: T.orquidea, hasta: T.llevaron, render: (t0) => <Orquidea t0={t0} /> },
      { nombre: "SinVainas", desde: T.llevaron, hasta: T.isla, render: (t0) => <SinVainas t0={t0} /> },
      { nombre: "Albius", desde: T.isla, hasta: T.todavia, render: (t0) => <Albius t0={t0} /> },
      { nombre: "Hoy", desde: T.todavia, hasta: T.eso, render: (t0) => <Hoy t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Orquídea de México", T.orquidea, T.llevaron, C.yellow],
      ["Polinización a mano", T.polinizar, T.todavia, C.cyan],
    ]}
    tics={[0.6, T.vainas, T.varita]}
  />
);
