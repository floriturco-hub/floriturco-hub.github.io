import narracion from "../../guion/adolescentessueno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noespereza,
  E1Melatonina,
  E2Relojatras,
  E3Veinteanos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ADOLESCENTESSUENO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AdolescentesSueno: React.FC = () => (
  <Short
    carpeta="adolescentessueno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pereza, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noespereza", desde: T.pereza, hasta: T.melatonina, render: (t0) => <E0Noespereza t0={t0} /> },
      { nombre: "E1Melatonina", desde: T.melatonina, hasta: T.diez, render: (t0) => <E1Melatonina t0={t0} /> },
      { nombre: "E2Relojatras", desde: T.diez, hasta: T.yp, render: (t0) => <E2Relojatras t0={t0} /> },
      { nombre: "E3Veinteanos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Veinteanos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es pereza", T.pereza, T.melatonina, C.purpleLight],
      ["melatonina", T.melatonina, T.diez, C.yellow],
      ["reloj atrasado", T.diez, T.yp, C.cyan],
      ["veinte años", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.reloj, T.dos, T.notas, T.adelantarse]}
  />
);
