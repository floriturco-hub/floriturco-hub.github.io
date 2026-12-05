import narracion from "../../guion/estomagopostre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lleno,
  E1Secansaels,
  E2Sabornuevo,
  E3Hacesitio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESTOMAGOPOSTRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstomagoPostre: React.FC = () => (
  <Short
    carpeta="estomagopostre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lleno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lleno", desde: T.lleno, hasta: T.sensorial, render: (t0) => <E0Lleno t0={t0} /> },
      { nombre: "E1Secansaels", desde: T.sensorial, hasta: T.nuevo, render: (t0) => <E1Secansaels t0={t0} /> },
      { nombre: "E2Sabornuevo", desde: T.nuevo, hasta: T.yp, render: (t0) => <E2Sabornuevo t0={t0} /> },
      { nombre: "E3Hacesitio", desde: T.yp, hasta: T.eso, render: (t0) => <E3Hacesitio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lleno", T.lleno, T.sensorial, C.purpleLight],
      ["se cansa el sabor", T.sensorial, T.nuevo, C.yellow],
      ["sabor nuevo", T.nuevo, T.yp, C.cyan],
      ["hace sitio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pastel, T.salado, T.buffets, T.sitio]}
  />
);
