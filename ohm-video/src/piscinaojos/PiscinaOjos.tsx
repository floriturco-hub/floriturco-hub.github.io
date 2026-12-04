import narracion from "../../guion/piscinaojos/narracion.json";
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
  Cloraminas,
  Gancho,
  Lagrimas,
  Mezcla,
  Olor,
  T,
} from "./Escenas";

export const DURACION_PISCINAOJOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiscinaOjos: React.FC = () => (
  <Short
    carpeta="piscinaojos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sales, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sales, hasta: T.cloro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mezcla", desde: T.cloro, hasta: T.mezcla, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Cloraminas", desde: T.mezcla, hasta: T.ademas, render: (t0) => <Cloraminas t0={t0} /> },
      { nombre: "Lagrimas", desde: T.ademas, hasta: T.yp, render: (t0) => <Lagrimas t0={t0} /> },
      { nombre: "Olor", desde: T.yp, hasta: T.eso, render: (t0) => <Olor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ojos rojos", T.sales, T.cloro, C.cyan],
      ["cloro + suciedad", T.cloro, T.mezcla, C.yellow],
      ["cloraminas", T.mezcla, T.ademas, C.orange],
      ["menos sal que tus lágrimas", T.ademas, T.yp, C.cyan],
      ["ese olor es suciedad", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.rojos, T.orina, T.cloraminas, T.suciedad]}
  />
);
