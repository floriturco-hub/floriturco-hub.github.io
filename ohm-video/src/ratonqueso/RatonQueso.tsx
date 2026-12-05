import narracion from "../../guion/ratonqueso/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Dibujosani,
  E1Sucomidare,
  E2Elmito,
  E3Mantequill,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RATONQUESO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RatonQueso: React.FC = () => (
  <Short
    carpeta="ratonqueso"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Dibujosani", desde: T.dibujos, hasta: T.semillas, render: (t0) => <E0Dibujosani t0={t0} /> },
      { nombre: "E1Sucomidare", desde: T.semillas, hasta: T.inglaterra, render: (t0) => <E1Sucomidare t0={t0} /> },
      { nombre: "E2Elmito", desde: T.inglaterra, hasta: T.yp, render: (t0) => <E2Elmito t0={t0} /> },
      { nombre: "E3Mantequill", desde: T.yp, hasta: T.eso, render: (t0) => <E3Mantequill t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dibujos animados", T.dibujos, T.semillas, C.purpleLight],
      ["su comida real", T.semillas, T.inglaterra, C.yellow],
      ["el mito", T.inglaterra, T.yp, C.cyan],
      ["mantequilla de maní", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.agujeros, T.favorito, T.despensas, T.trampa]}
  />
);
