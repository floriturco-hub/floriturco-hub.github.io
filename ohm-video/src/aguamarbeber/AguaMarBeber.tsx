import narracion from "../../guion/aguamarbeber/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aves,
  Bucle,
  Celulas,
  Cierre,
  Gancho,
  Rinones,
  T,
} from "./Escenas";

export const DURACION_AGUAMARBEBER_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguaMarBeber: React.FC = () => (
  <Short
    carpeta="aguamarbeber"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rodeado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rodeado, hasta: T.sal, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rinones", desde: T.sal, hasta: T.trago, render: (t0) => <Rinones t0={t0} /> },
      { nombre: "Celulas", desde: T.trago, hasta: T.yp, render: (t0) => <Celulas t0={t0} /> },
      { nombre: "Aves", desde: T.yp, hasta: T.eso, render: (t0) => <Aves t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Orina menos salada", T.rinones, T.trago, C.yellow],
      ["Glándulas de sal", T.gaviotas, T.eso, C.orange],
    ]}
    tics={[0.6, T.orinar, T.glandulas]}
  />
);
