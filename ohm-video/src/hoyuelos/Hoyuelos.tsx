import narracion from "../../guion/hoyuelos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bebes,
  Bucle,
  Cierre,
  Gancho,
  Gen,
  Musculo,
  T,
} from "./Escenas";

export const DURACION_HOYUELOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Hoyuelos: React.FC = () => (
  <Short
    carpeta="hoyuelos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.algunas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.algunas, hasta: T.cree, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Musculo", desde: T.cree, hasta: T.durante, render: (t0) => <Musculo t0={t0} /> },
      { nombre: "Gen", desde: T.durante, hasta: T.yp, render: (t0) => <Gen t0={t0} /> },
      { nombre: "Bebes", desde: T.yp, hasta: T.eso, render: (t0) => <Bebes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dos huequitos", T.algunas, T.cree, C.orange],
      ["un músculo de la cara", T.cree, T.durante, C.red],
      ["el mito del gen", T.durante, T.yp, C.purple],
      ["¿y los bebés?", T.yp, T.eso, C.cyan],
    ]}
    tics={[0.6, T.marcan, T.divide, T.claro, T.grasa]}
  />
);
