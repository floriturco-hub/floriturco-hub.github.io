import narracion from "../../guion/panlevadura/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alcohol,
  Bucle,
  Cierre,
  Gancho,
  Gluten,
  Horno,
  Levadura,
  T,
} from "./Escenas";

export const DURACION_PANLEVADURA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PanLevadura: React.FC = () => (
  <Short
    carpeta="panlevadura"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.masa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.masa, hasta: T.levadura, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Levadura", desde: T.levadura, hasta: T.amasar, render: (t0) => <Levadura t0={t0} /> },
      { nombre: "Gluten", desde: T.amasar, hasta: T.horno, render: (t0) => <Gluten t0={t0} /> },
      { nombre: "Horno", desde: T.horno, hasta: T.yp, render: (t0) => <Horno t0={t0} /> },
      { nombre: "Alcohol", desde: T.yp, hasta: T.eso, render: (t0) => <Alcohol t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["de masa a pan", T.masa, T.levadura, C.orange],
      ["un hongo vivo", T.levadura, T.amasar, C.yellow],
      ["un globo de gluten", T.amasar, T.horno, C.cyan],
      ["agujeros en la miga", T.horno, T.yp, C.red],
      ["se evapora", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.esponjoso, T.carbonico, T.crece, T.agujeros, T.olor]}
  />
);
