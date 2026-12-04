import narracion from "../../guion/truenoruge/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calor,
  Choque,
  Cierre,
  Distancia,
  Gancho,
  Retumbo,
  T,
} from "./Escenas";

export const DURACION_TRUENORUGE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TruenoRuge: React.FC = () => (
  <Short
    carpeta="truenoruge"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sonido, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sonido, hasta: T.calienta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calor", desde: T.calienta, hasta: T.expande, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Choque", desde: T.expande, hasta: T.lejos, render: (t0) => <Choque t0={t0} /> },
      { nombre: "Retumbo", desde: T.lejos, hasta: T.yp, render: (t0) => <Retumbo t0={t0} /> },
      { nombre: "Distancia", desde: T.yp, hasta: T.eso, render: (t0) => <Distancia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el sonido del rayo", T.sonido, T.calienta, C.yellow],
      ["30.000 grados", T.calienta, T.expande, C.orange],
      ["onda de choque", T.expande, T.lejos, C.red],
      ["un rayo de kilómetros", T.lejos, T.yp, C.cyan],
      ["segundos ÷ 3", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.suena, T.treinta, T.explosion, T.kilometros, T.divide]}
  />
);
