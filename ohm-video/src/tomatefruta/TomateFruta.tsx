import narracion from "../../guion/tomatefruta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Frutaoverd,
  E1Nacedelafl,
  E2Palabradec,
  E3Eljuez,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TOMATEFRUTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TomateFruta: React.FC = () => (
  <Short
    carpeta="tomatefruta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.botanico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Frutaoverd", desde: T.botanico, hasta: T.botanica, render: (t0) => <E0Frutaoverd t0={t0} /> },
      { nombre: "E1Nacedelafl", desde: T.botanica, hasta: T.cocina, render: (t0) => <E1Nacedelafl t0={t0} /> },
      { nombre: "E2Palabradec", desde: T.cocina, hasta: T.yp, render: (t0) => <E2Palabradec t0={t0} /> },
      { nombre: "E3Eljuez", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eljuez t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿fruta o verdura?", T.botanico, T.botanica, C.purpleLight],
      ["nace de la flor", T.botanica, T.cocina, C.yellow],
      ["palabra de cocina", T.cocina, T.yp, C.cyan],
      ["el juez", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.tribunal, T.aguacate, T.saladas, T.supremo]}
  />
);
