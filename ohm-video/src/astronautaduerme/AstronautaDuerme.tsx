import narracion from "../../guion/astronautaduerme/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinarriba,
  E1Unarmario,
  E216amanecer,
  E3Unanubedec,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ASTRONAUTADUERME_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AstronautaDuerme: React.FC = () => (
  <Short
    carpeta="astronautaduerme"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estacion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinarriba", desde: T.estacion, hasta: T.cabina, render: (t0) => <E0Sinarriba t0={t0} /> },
      { nombre: "E1Unarmario", desde: T.cabina, hasta: T.brazos, render: (t0) => <E1Unarmario t0={t0} /> },
      { nombre: "E216amanecer", desde: T.brazos, hasta: T.yp, render: (t0) => <E216amanecer t0={t0} /> },
      { nombre: "E3Unanubedec", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unanubedec t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin arriba", T.estacion, T.cabina, C.purpleLight],
      ["un armario", T.cabina, T.brazos, C.yellow],
      ["16 amaneceres", T.brazos, T.yp, C.cyan],
      ["una nube de CO₂", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cama, T.cremallera, T.dieciseis, T.corriente]}
  />
);
