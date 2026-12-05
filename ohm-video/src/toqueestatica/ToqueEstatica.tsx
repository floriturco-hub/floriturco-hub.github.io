import narracion from "../../guion/toqueestatica/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lachispa,
  E1Elroce,
  E2Descargade,
  E3Usaunallav,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TOQUEESTATICA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ToqueEstatica: React.FC = () => (
  <Short
    carpeta="toqueestatica"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.picaporte, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lachispa", desde: T.picaporte, hasta: T.alfombra, render: (t0) => <E0Lachispa t0={t0} /> },
      { nombre: "E1Elroce", desde: T.alfombra, hasta: T.metalico, render: (t0) => <E1Elroce t0={t0} /> },
      { nombre: "E2Descargade", desde: T.metalico, hasta: T.yp, render: (t0) => <E2Descargade t0={t0} /> },
      { nombre: "E3Usaunallav", desde: T.yp, hasta: T.eso, render: (t0) => <E3Usaunallav t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la chispa", T.picaporte, T.alfombra, C.purpleLight],
      ["el roce", T.alfombra, T.metalico, C.yellow],
      ["descarga de golpe", T.metalico, T.yp, C.cyan],
      ["usa una llave", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.chispa, T.electrones, T.seco, T.dedo]}
  />
);
