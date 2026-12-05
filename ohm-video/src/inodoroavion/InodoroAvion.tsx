import narracion from "../../guion/inodoroavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unrugido,
  E1Pocopeso,
  E2Succion,
  E3Hieloazul,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_INODOROAVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const InodoroAvion: React.FC = () => (
  <Short
    carpeta="inodoroavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.boton, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unrugido", desde: T.boton, hasta: T.agua, render: (t0) => <E0Unrugido t0={t0} /> },
      { nombre: "E1Pocopeso", desde: T.agua, hasta: T.valvula, render: (t0) => <E1Pocopeso t0={t0} /> },
      { nombre: "E2Succion", desde: T.valvula, hasta: T.yp, render: (t0) => <E2Succion t0={t0} /> },
      { nombre: "E3Hieloazul", desde: T.yp, hasta: T.eso, render: (t0) => <E3Hieloazul t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un rugido", T.boton, T.agua, C.purpleLight],
      ["poco peso", T.agua, T.valvula, C.yellow],
      ["succión", T.valvula, T.yp, C.cyan],
      ["hielo azul", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.rugido, T.cola, T.aire, T.fugas]}
  />
);
