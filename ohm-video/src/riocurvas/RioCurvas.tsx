import narracion from "../../guion/riocurvas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Serpientes,
  E1Fueraydent,
  E2Meandros,
  E3Herradura,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RIOCURVAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RioCurvas: React.FC = () => (
  <Short
    carpeta="riocurvas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.avion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Serpientes", desde: T.avion, hasta: T.desviacion, render: (t0) => <E0Serpientes t0={t0} /> },
      { nombre: "E1Fueraydent", desde: T.desviacion, hasta: T.arena, render: (t0) => <E1Fueraydent t0={t0} /> },
      { nombre: "E2Meandros", desde: T.arena, hasta: T.yp, render: (t0) => <E2Meandros t0={t0} /> },
      { nombre: "E3Herradura", desde: T.yp, hasta: T.eso, render: (t0) => <E3Herradura t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["serpientes", T.avion, T.desviacion, C.purpleLight],
      ["fuera y dentro", T.desviacion, T.arena, C.yellow],
      ["meandros", T.arena, T.yp, C.cyan],
      ["herradura", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.serpientes, T.dentro, T.turquia, T.herradura]}
  />
);
