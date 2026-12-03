import narracion from "../../guion/paracaidasavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Accidentes,
  Altura,
  Bucle,
  Cierre,
  Gancho,
  Puerta,
  T,
} from "./Escenas";

export const DURACION_PARACAIDASAVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParacaidasAvion: React.FC = () => (
  <Short
    carpeta="paracaidasavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aviones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aviones, hasta: T.diez, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Altura", desde: T.diez, hasta: T.presurizada, render: (t0) => <Altura t0={t0} /> },
      { nombre: "Puerta", desde: T.presurizada, hasta: T.yp, render: (t0) => <Puerta t0={t0} /> },
      { nombre: "Accidentes", desde: T.yp, hasta: T.eso, render: (t0) => <Accidentes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["10 km de altura y −50 °C", T.diez, T.presurizada, C.cyan],
      ["Accidentes: al despegar o aterrizar", T.despegar, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cincuenta, T.despegar]}
  />
);
