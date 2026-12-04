import narracion from "../../guion/palomitasexplotan/narracion.json";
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
  Dentro,
  Fallo,
  Gancho,
  Pop,
  Presion,
  T,
} from "./Escenas";

export const DURACION_PALOMITASEXPLOTAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PalomitasExplotan: React.FC = () => (
  <Short
    carpeta="palomitasexplotan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.grano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.grano, hasta: T.cascara, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Dentro", desde: T.cascara, hasta: T.calentarlo, render: (t0) => <Dentro t0={t0} /> },
      { nombre: "Presion", desde: T.calentarlo, hasta: T.ochenta, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Pop", desde: T.ochenta, hasta: T.yp, render: (t0) => <Pop t0={t0} /> },
      { nombre: "Fallo", desde: T.yp, hasta: T.eso, render: (t0) => <Fallo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["de grano a nube", T.grano, T.cascara, C.yellow],
      ["qué hay dentro", T.cascara, T.calentarlo, C.orange],
      ["una olla a presión", T.calentarlo, T.ochenta, C.red],
      ["¡pop!", T.ochenta, T.yp, C.yellow],
      ["los que no revientan", T.yp, T.eso, C.cyan],
    ]}
    tics={[0.6, T.blanca, T.almidon, T.presion, T.revienta, T.escapa]}
  />
);
