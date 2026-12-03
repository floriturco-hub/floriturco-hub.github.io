import narracion from "../../guion/bengalachispas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alambre,
  Bucle,
  Cierre,
  Energia,
  Gancho,
  Polvo,
  T,
} from "./Escenas";

export const DURACION_BENGALACHISPAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BengalaChispas: React.FC = () => (
  <Short
    carpeta="bengalachispas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bengala, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bengala, hasta: T.polvo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Polvo", desde: T.polvo, hasta: T.pequenos, render: (t0) => <Polvo t0={t0} /> },
      { nombre: "Energia", desde: T.pequenos, hasta: T.yp, render: (t0) => <Energia t0={t0} /> },
      { nombre: "Alambre", desde: T.yp, hasta: T.eso, render: (t0) => <Alambre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Trocitos de metal", T.polvo, T.pequenos, C.orange],
      ["Poca energía", T.pequenos, T.yp, C.yellow],
    ]}
    tics={[0.6, T.arden, T.rojo]}
  />
);
