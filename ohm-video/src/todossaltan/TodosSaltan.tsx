import narracion from "../../guion/todossaltan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Caos,
  Cierre,
  Empuje,
  Gancho,
  Masa,
  Temblor,
  T,
} from "./Escenas";

export const DURACION_TODOS_SALTAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TodosSaltan: React.FC = () => (
  <Short
    carpeta="todossaltan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.somos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Masa", desde: T.somos, hasta: T.saltar, render: (t0) => <Masa t0={t0} /> },
      { nombre: "Empuje", desde: T.saltar, hasta: T.temblor, render: (t0) => <Empuje t0={t0} /> },
      { nombre: "Temblor", desde: T.temblor, hasta: T.problema2, render: (t0) => <Temblor t0={t0} /> },
      { nombre: "Caos", desde: T.problema2, hasta: T.saltar2, render: (t0) => <Caos t0={t0} /> },
      { nombre: "Cierre", desde: T.saltar2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Menos que un átomo", T.atomo, T.temblor, C.cyan],
      ["Libro «What If?»", T.libro, T.saltar2, C.yellow],
    ]}
    tics={[0.6, T.saltar, T.caos]}
  />
);
