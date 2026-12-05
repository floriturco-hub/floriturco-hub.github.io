import narracion from "../../guion/estomagoacido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Acidomuyfu,
  E1Comounabat,
  E2Unescudo,
  E3Serenueva,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESTOMAGOACIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstomagoAcido: React.FC = () => (
  <Short
    carpeta="estomagoacido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.acido, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Acidomuyfu", desde: T.acido, hasta: T.clorhidrico, render: (t0) => <E0Acidomuyfu t0={t0} /> },
      { nombre: "E1Comounabat", desde: T.clorhidrico, hasta: T.bicarbonato, render: (t0) => <E1Comounabat t0={t0} /> },
      { nombre: "E2Unescudo", desde: T.bicarbonato, hasta: T.yp, render: (t0) => <E2Unescudo t0={t0} /> },
      { nombre: "E3Serenueva", desde: T.yp, hasta: T.eso, render: (t0) => <E3Serenueva t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ácido muy fuerte", T.acido, T.clorhidrico, C.purpleLight],
      ["como una batería", T.clorhidrico, T.bicarbonato, C.yellow],
      ["un escudo", T.bicarbonato, T.yp, C.cyan],
      ["se renueva", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.metal, T.moco, T.ulcera, T.semana]}
  />
);
