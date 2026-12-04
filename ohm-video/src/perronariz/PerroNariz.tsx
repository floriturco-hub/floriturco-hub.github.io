import narracion from "../../guion/perronariz/narracion.json";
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
  Fresco,
  Gancho,
  Moco,
  Olfato,
  Seca,
  T,
} from "./Escenas";

export const DURACION_PERRONARIZ_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroNariz: React.FC = () => (
  <Short
    carpeta="perronariz"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.perro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.perro, hasta: T.glandulas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Moco", desde: T.glandulas, hasta: T.humedad, render: (t0) => <Moco t0={t0} /> },
      { nombre: "Olfato", desde: T.humedad, hasta: T.refrescarse, render: (t0) => <Olfato t0={t0} /> },
      { nombre: "Fresco", desde: T.refrescarse, hasta: T.yp, render: (t0) => <Fresco t0={t0} /> },
      { nombre: "Seca", desde: T.yp, hasta: T.eso, render: (t0) => <Seca t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["fría y mojada", T.perro, T.glandulas, C.cyan],
      ["moco y lengua", T.glandulas, T.humedad, C.yellow],
      ["una trampa de olores", T.humedad, T.refrescarse, C.orange],
      ["refresco y radar", T.refrescarse, T.yp, C.purple],
      ["¿y si está seca?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.mojada, T.lame, T.miles, T.calor, T.significa]}
  />
);
