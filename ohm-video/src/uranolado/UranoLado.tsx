import narracion from "../../guion/uranolado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ruedadelad,
  E198grados,
  E2Unchoque,
  E342anosdedi,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_URANOLADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UranoLado: React.FC = () => (
  <Short
    carpeta="uranolado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peonzas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ruedadelad", desde: T.peonzas, hasta: T.eje, render: (t0) => <E0Ruedadelad t0={t0} /> },
      { nombre: "E198grados", desde: T.eje, hasta: T.miles, render: (t0) => <E198grados t0={t0} /> },
      { nombre: "E2Unchoque", desde: T.miles, hasta: T.yp, render: (t0) => <E2Unchoque t0={t0} /> },
      { nombre: "E342anosdedi", desde: T.yp, hasta: T.eso, render: (t0) => <E342anosdedi t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["rueda de lado", T.peonzas, T.eje, C.purpleLight],
      ["98 grados", T.eje, T.miles, C.yellow],
      ["un choque", T.miles, T.yp, C.cyan],
      ["42 años de día", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lado, T.polos, T.anillos, T.noche]}
  />
);
