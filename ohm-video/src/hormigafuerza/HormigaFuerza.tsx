import narracion from "../../guion/hormigafuerza/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Armadura,
  Bucle,
  Cierre,
  Cuello,
  Escala,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HORMIGAFUERZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigaFuerza: React.FC = () => (
  <Short
    carpeta="hormigafuerza"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.algunas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.algunas, hasta: T.secreto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Escala", desde: T.secreto, hasta: T.esqueleto, render: (t0) => <Escala t0={t0} /> },
      { nombre: "Armadura", desde: T.esqueleto, hasta: T.yp, render: (t0) => <Armadura t0={t0} /> },
      { nombre: "Cuello", desde: T.yp, hasta: T.eso, render: (t0) => <Cuello t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hasta 50 veces su peso", T.algunas, T.secreto, C.orange],
      ["el secreto es el tamaño", T.secreto, T.esqueleto, C.yellow],
      ["esqueleto por fuera", T.esqueleto, T.yp, C.cyan],
      ["el cuello de acero", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.cincuenta, T.volumen, T.gigante, T.cinco]}
  />
);
