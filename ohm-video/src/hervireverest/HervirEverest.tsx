import narracion from "../../guion/hervireverest/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E070grados,
  E1Vencerlapr,
  E2Elairepesa,
  E3Pastacruda,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HERVIREVEREST_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HervirEverest: React.FC = () => (
  <Short
    carpeta="hervireverest"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cima, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E070grados", desde: T.cima, hasta: T.temperatura, render: (t0) => <E070grados t0={t0} /> },
      { nombre: "E1Vencerlapr", desde: T.temperatura, hasta: T.subir, render: (t0) => <E1Vencerlapr t0={t0} /> },
      { nombre: "E2Elairepesa", desde: T.subir, hasta: T.yp, render: (t0) => <E2Elairepesa t0={t0} /> },
      { nombre: "E3Pastacruda", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pastacruda t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["70 grados", T.cima, T.temperatura, C.purpleLight],
      ["vencer la presión", T.temperatura, T.subir, C.yellow],
      ["el aire pesa menos", T.subir, T.yp, C.cyan],
      ["pasta cruda", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.setenta, T.cien, T.noventa, T.tarda]}
  />
);
