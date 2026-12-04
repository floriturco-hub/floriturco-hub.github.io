import narracion from "../../guion/olorespacio/narracion.json";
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
  Galaxia,
  Gancho,
  Olor,
  Quimica,
  Traje,
  T,
} from "./Escenas";

export const DURACION_OLORESPACIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlorEspacio: React.FC = () => (
  <Short
    carpeta="olorespacio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.puede, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.puede, hasta: T.caminata, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Traje", desde: T.caminata, hasta: T.carne, render: (t0) => <Traje t0={t0} /> },
      { nombre: "Olor", desde: T.carne, hasta: T.explicacion, render: (t0) => <Olor t0={t0} /> },
      { nombre: "Quimica", desde: T.explicacion, hasta: T.yp, render: (t0) => <Quimica t0={t0} /> },
      { nombre: "Galaxia", desde: T.yp, hasta: T.eso, render: (t0) => <Galaxia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un olor del espacio", T.puede, T.caminata, C.purple],
      ["el traje lo trae", T.caminata, T.carne, C.cyan],
      ["carne, metal y pólvora", T.carne, T.explicacion, C.orange],
      ["oxígeno suelto", T.explicacion, T.yp, C.yellow],
      ["frambuesa y ron", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.astronautas, T.traje, T.polvora, T.ozono, T.frambuesas]}
  />
);
