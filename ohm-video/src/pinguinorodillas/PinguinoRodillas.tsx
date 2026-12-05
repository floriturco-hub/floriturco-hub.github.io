import narracion from "../../guion/pinguinorodillas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinpiernas,
  E1Piernascom,
  E2Formadetor,
  E3Unpendulo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PINGUINORODILLAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PinguinoRodillas: React.FC = () => (
  <Short
    carpeta="pinguinorodillas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pies, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinpiernas", desde: T.pies, hasta: T.plumas, render: (t0) => <E0Sinpiernas t0={t0} /> },
      { nombre: "E1Piernascom", desde: T.plumas, hasta: T.asoman, render: (t0) => <E1Piernascom t0={t0} /> },
      { nombre: "E2Formadetor", desde: T.asoman, hasta: T.yp, render: (t0) => <E2Formadetor t0={t0} /> },
      { nombre: "E3Unpendulo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unpendulo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin piernas", T.pies, T.plumas, C.purpleLight],
      ["piernas completas", T.plumas, T.asoman, C.yellow],
      ["forma de torpedo", T.asoman, T.yp, C.cyan],
      ["un péndulo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuerda, T.cuclillas, T.torpedo, T.pendulo]}
  />
);
