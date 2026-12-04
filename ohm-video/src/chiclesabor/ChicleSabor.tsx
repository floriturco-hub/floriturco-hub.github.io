import narracion from "../../guion/chiclesabor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Base,
  Bucle,
  Cerebro,
  Cierre,
  Gancho,
  Revivir,
  Saliva,
  T,
} from "./Escenas";

export const DURACION_CHICLESABOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ChicleSabor: React.FC = () => (
  <Short
    carpeta="chiclesabor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pocos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pocos, hasta: T.tiene, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Base", desde: T.tiene, hasta: T.masticar, render: (t0) => <Base t0={t0} /> },
      { nombre: "Saliva", desde: T.masticar, hasta: T.aromas, render: (t0) => <Saliva t0={t0} /> },
      { nombre: "Cerebro", desde: T.aromas, hasta: T.yp, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Revivir", desde: T.yp, hasta: T.eso, render: (t0) => <Revivir t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sabe a goma", T.pocos, T.tiene, C.purple],
      ["goma, dulce y aroma", T.tiene, T.masticar, C.yellow],
      ["el dulce se va", T.masticar, T.aromas, C.cyan],
      ["lengua + nariz", T.aromas, T.yp, C.orange],
      ["un poco de azúcar", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.goma, T.aceites, T.tragas, T.suma, T.vuelve]}
  />
);
