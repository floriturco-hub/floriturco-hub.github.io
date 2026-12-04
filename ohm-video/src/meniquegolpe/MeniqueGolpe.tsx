import narracion from "../../guion/meniquegolpe/narracion.json";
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
  Gancho,
  Hueso,
  Mapa,
  Nervios,
  T,
} from "./Escenas";

export const DURACION_MENIQUEGOLPE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MeniqueGolpe: React.FC = () => (
  <Short
    carpeta="meniquegolpe"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.golpeas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.golpeas, hasta: T.grasa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hueso", desde: T.grasa, hasta: T.terminaciones, render: (t0) => <Hueso t0={t0} /> },
      { nombre: "Nervios", desde: T.terminaciones, hasta: T.yp, render: (t0) => <Nervios t0={t0} /> },
      { nombre: "Mapa", desde: T.yp, hasta: T.eso, render: (t0) => <Mapa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["golpe al meñique", T.golpeas, T.grasa, C.red],
      ["directo al hueso", T.grasa, T.terminaciones, C.yellow],
      ["nervios y presión", T.terminaciones, T.yp, C.cyan],
      ["el mapa del cerebro", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.mueble, T.hueso, T.presion, T.peor]}
  />
);
