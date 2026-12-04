import narracion from "../../guion/ramsespasaporte/narracion.json";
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
  Gancho,
  Hongo,
  Honores,
  Ley,
  Rey,
  T,
} from "./Escenas";

export const DURACION_RAMSESPASAPORTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RamsesPasaporte: React.FC = () => (
  <Short
    carpeta="ramsespasaporte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.n1976, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.n1976, hasta: T.deteriorando, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hongo", desde: T.deteriorando, hasta: T.francesa, render: (t0) => <Hongo t0={t0} /> },
      { nombre: "Ley", desde: T.francesa, hasta: T.honores, render: (t0) => <Ley t0={t0} /> },
      { nombre: "Honores", desde: T.honores, hasta: T.yp, render: (t0) => <Honores t0={t0} /> },
      { nombre: "Rey", desde: T.yp, hasta: T.eso, render: (t0) => <Rey t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una momia viajera", T.n1976, T.deteriorando, C.yellow],
      ["un hongo", T.deteriorando, T.francesa, C.red],
      ["papeles para todos", T.francesa, T.honores, C.cyan],
      ["como un jefe de Estado", T.honores, T.yp, C.orange],
      ["profesión: rey", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.paris, T.francia, T.hicieron, T.esterilizaron, T.rey]}
  />
);
