import narracion from "../../guion/cocodrilolagrim/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Estudio,
  Gancho,
  Glandulas,
  Medieval,
  T,
} from "./Escenas";

export const DURACION_COCODRILOLAGRIMAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CocodriloLagrimas: React.FC = () => (
  <Short
    carpeta="cocodrilolagrim"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.decimos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.decimos, hasta: T.frase, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Medieval", desde: T.frase, hasta: T.glandulas, render: (t0) => <Medieval t0={t0} /> },
      { nombre: "Glandulas", desde: T.glandulas, hasta: T.yp, render: (t0) => <Glandulas t0={t0} /> },
      { nombre: "Estudio", desde: T.yp, hasta: T.eso, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sí tienen glándulas lagrimales", T.glandulas, T.yp, C.cyan],
      ["5 de 7 lloraron al comer", T.cinco, T.eso, C.yellow],
    ]}
    tics={[0.6, T.devoraban, T.cinco]}
  />
);
