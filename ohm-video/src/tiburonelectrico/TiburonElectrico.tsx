import narracion from "../../guion/tiburonelectrico/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Escondido,
  E1Porosconge,
  E2Unlatidoel,
  E3Eliman,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIBURONELECTRICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonElectrico: React.FC = () => (
  <Short
    carpeta="tiburonelectrico"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.arena, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Escondido", desde: T.arena, hasta: T.hocico, render: (t0) => <E0Escondido t0={t0} /> },
      { nombre: "E1Porosconge", desde: T.hocico, hasta: T.corazon, render: (t0) => <E1Porosconge t0={t0} /> },
      { nombre: "E2Unlatidoel", desde: T.corazon, hasta: T.yp, render: (t0) => <E2Unlatidoel t0={t0} /> },
      { nombre: "E3Eliman", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eliman t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["escondido", T.arena, T.hocico, C.purpleLight],
      ["poros con gel", T.hocico, T.corazon, C.yellow],
      ["un latido eléctrico", T.corazon, T.yp, C.cyan],
      ["el imán", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.encuentra, T.lorenzini, T.ataque, T.anzuelos]}
  />
);
