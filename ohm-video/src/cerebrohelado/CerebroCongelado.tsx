import narracion from "../../guion/cerebrohelado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Confunde,
  Gancho,
  Nervio,
  Paladar,
  Truco,
  T,
} from "./Escenas";

export const DURACION_CEREBRO_CONGELADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerebroCongelado: React.FC = () => (
  <Short
    carpeta="cerebrohelado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.granizado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.granizado, hasta: T.frio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Paladar", desde: T.frio, hasta: T.brusco, render: (t0) => <Paladar t0={t0} /> },
      { nombre: "Nervio", desde: T.brusco, hasta: T.confunde, render: (t0) => <Nervio t0={t0} /> },
      { nombre: "Confunde", desde: T.confunde, hasta: T.truco2, render: (t0) => <Confunde t0={t0} /> },
      { nombre: "Truco", desde: T.truco2, hasta: T.eso, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Los vasos se contraen y se dilatan", T.contraen, T.brusco, C.red],
      ["Truco: lengua al paladar", T.pega, T.eso, C.yellow],
    ]}
    tics={[0.6, T.punzada, T.calientas]}
  />
);
