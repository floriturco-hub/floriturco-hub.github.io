import narracion from "../../guion/captchahumano/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nosoyunrob,
  E1Turaton,
  E2Tuhistoria,
  E3Trabajogra,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CAPTCHAHUMANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CaptchaHumano: React.FC = () => (
  <Short
    carpeta="captchahumano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.marcas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nosoyunrob", desde: T.marcas, hasta: T.clic, render: (t0) => <E0Nosoyunrob t0={t0} /> },
      { nombre: "E1Turaton", desde: T.clic, hasta: T.historial, render: (t0) => <E1Turaton t0={t0} /> },
      { nombre: "E2Tuhistoria", desde: T.historial, hasta: T.yp, render: (t0) => <E2Tuhistoria t0={t0} /> },
      { nombre: "E3Trabajogra", desde: T.yp, hasta: T.eso, render: (t0) => <E3Trabajogra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no soy un robot", T.marcas, T.clic, C.purpleLight],
      ["tu ratón", T.clic, T.historial, C.yellow],
      ["tu historial", T.historial, T.yp, C.cyan],
      ["trabajo gratis", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.nada, T.recta, T.imagenes, T.libros]}
  />
);
