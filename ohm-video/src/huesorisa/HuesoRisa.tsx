import narracion from "../../guion/huesorisa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Canal,
  Cierre,
  Gancho,
  Golpe,
  Nervio,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_HUESO_RISA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuesoRisa: React.FC = () => (
  <Short
    carpeta="huesorisa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.golpeas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.golpeas, hasta: T.nervio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nervio", desde: T.nervio, hasta: T.protegido, render: (t0) => <Nervio t0={t0} /> },
      { nombre: "Canal", desde: T.protegido, hasta: T.golpearlo, render: (t0) => <Canal t0={t0} /> },
      { nombre: "Golpe", desde: T.golpearlo, hasta: T.nombre, render: (t0) => <Golpe t0={t0} /> },
      { nombre: "Nombre", desde: T.nombre, hasta: T.eso, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Nervio del meñique y el anular", T.anular, T.protegido, C.yellow],
      ["Húmero ≈ «humorous»", T.humero, T.eso, C.yellow],
    ]}
    tics={[0.6, T.golpeas, T.aplastas]}
  />
);
