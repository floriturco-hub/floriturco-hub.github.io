import narracion from "../../guion/bombillacentenaria/narracion.json";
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
  Desgaste,
  Filamento,
  Gancho,
  Phoebus,
  T,
} from "./Escenas";

export const DURACION_BOMBILLACENTENARIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BombillaCentenaria: React.FC = () => (
  <Short
    carpeta="bombillacentenaria"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuartel, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuartel, hasta: T.mano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Filamento", desde: T.mano, hasta: T.encender, render: (t0) => <Filamento t0={t0} /> },
      { nombre: "Desgaste", desde: T.encender, hasta: T.yp, render: (t0) => <Desgaste t0={t0} /> },
      { nombre: "Phoebus", desde: T.yp, hasta: T.eso, render: (t0) => <Phoebus t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Filamento grueso", T.mano, T.encender, C.yellow],
      ["Cártel Phoebus", T.veinticuatro, T.eso, C.red],
    ]}
    tics={[0.6, T.grueso, T.siglo, T.horas]}
  />
);
