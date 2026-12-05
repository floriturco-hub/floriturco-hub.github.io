import narracion from "../../guion/arrobaorigen/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unsimbolov,
  E1Unamedida,
  E2Alpreciode,
  E3Raytomlins,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARROBAORIGEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArrobaOrigen: React.FC = () => (
  <Short
    carpeta="arrobaorigen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.correo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unsimbolov", desde: T.correo, hasta: T.portugal, render: (t0) => <E0Unsimbolov t0={t0} /> },
      { nombre: "E1Unamedida", desde: T.portugal, hasta: T.mercaderes, render: (t0) => <E1Unamedida t0={t0} /> },
      { nombre: "E2Alpreciode", desde: T.mercaderes, hasta: T.yp, render: (t0) => <E2Alpreciode t0={t0} /> },
      { nombre: "E3Raytomlins", desde: T.yp, hasta: T.eso, render: (t0) => <E3Raytomlins t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un símbolo viejo", T.correo, T.portugal, C.purpleLight],
      ["una medida", T.portugal, T.mercaderes, C.yellow],
      ["al precio de", T.mercaderes, T.yp, C.cyan],
      ["Ray Tomlinson", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.quinientos, T.vino, T.maquinas, T.computadora]}
  />
);
