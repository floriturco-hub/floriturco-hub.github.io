import narracion from "../../guion/pelomojado/narracion.json";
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
  Frizz,
  Gancho,
  Mojado,
  Seco,
  T,
} from "./Escenas";

export const DURACION_PELOMOJADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PeloMojado: React.FC = () => (
  <Short
    carpeta="pelomojado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mojado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mojado, hasta: T.escamas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Seco", desde: T.escamas, hasta: T.mojarse, render: (t0) => <Seco t0={t0} /> },
      { nombre: "Mojado", desde: T.mojarse, hasta: T.yp, render: (t0) => <Mojado t0={t0} /> },
      { nombre: "Frizz", desde: T.yp, hasta: T.eso, render: (t0) => <Frizz t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Escamas que rebotan luz", T.escamas, T.mojarse, C.yellow],
      ["Enlaces desiguales", T.enlaces, T.eso, C.cyan],
    ]}
    tics={[0.6, T.pigmento, T.enlaces]}
  />
);
