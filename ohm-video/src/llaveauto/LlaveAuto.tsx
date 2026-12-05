import narracion from "../../guion/llaveauto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Avariosmet,
  E1Codigoscam,
  E2Noserepite,
  E3Alargarlas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LLAVEAUTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LlaveAuto: React.FC = () => (
  <Short
    carpeta="llaveauto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.boton, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Avariosmet", desde: T.boton, hasta: T.cambiantes, render: (t0) => <E0Avariosmet t0={t0} /> },
      { nombre: "E1Codigoscam", desde: T.cambiantes, hasta: T.calcula, render: (t0) => <E1Codigoscam t0={t0} /> },
      { nombre: "E2Noserepite", desde: T.calcula, hasta: T.yp, render: (t0) => <E2Noserepite t0={t0} /> },
      { nombre: "E3Alargarlas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Alargarlas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a varios metros", T.boton, T.cambiantes, C.purpleLight],
      ["códigos cambiantes", T.cambiantes, T.calcula, C.yellow],
      ["no se repite", T.calcula, T.yp, C.cyan],
      ["alargar la señal", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.metros, T.nuevo, T.uso, T.aparatos]}
  />
);
