import narracion from "../../guion/rayobola/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Esferasdel,
  E1Centellas,
  E2Lasteorias,
  E3Elvideo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RAYOBOLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RayoBola: React.FC = () => (
  <Short
    carpeta="rayobola"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siglos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Esferasdel", desde: T.siglos, hasta: T.globulares, render: (t0) => <E0Esferasdel t0={t0} /> },
      { nombre: "E1Centellas", desde: T.globulares, hasta: T.dudaban, render: (t0) => <E1Centellas t0={t0} /> },
      { nombre: "E2Lasteorias", desde: T.dudaban, hasta: T.yp, render: (t0) => <E2Lasteorias t0={t0} /> },
      { nombre: "E3Elvideo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elvideo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["esferas de luz", T.siglos, T.globulares, C.purpleLight],
      ["centellas", T.globulares, T.dudaban, C.yellow],
      ["las teorías", T.dudaban, T.yp, C.cyan],
      ["el video", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.tormenta, T.estallido, T.plasma, T.casualidad]}
  />
);
