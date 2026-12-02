import narracion from "../../guion/mapstrafico/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Atasco,
  Camaras,
  Clave,
  Colores,
  Envio,
  Gancho,
  Historial,
  Weckert,
  T,
} from "./Escenas";

export const DURACION_MAPS_TRAFICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MapsTrafico: React.FC = () => (
  <Short
    carpeta="mapstrafico"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.no, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Camaras", desde: T.no, hasta: T.la, render: (t0) => <Camaras t0={t0} /> },
      { nombre: "Clave", desde: T.la, hasta: T.los, render: (t0) => <Clave t0={t0} /> },
      { nombre: "Envio", desde: T.los, hasta: T.si, render: (t0) => <Envio t0={t0} /> },
      { nombre: "Colores", desde: T.si, hasta: T.ademas, render: (t0) => <Colores t0={t0} /> },
      { nombre: "Historial", desde: T.ademas, hasta: T.en, render: (t0) => <Historial t0={t0} /> },
      { nombre: "Weckert", desde: T.en, hasta: T.y, render: (t0) => <Weckert t0={t0} /> },
      { nombre: "Atasco", desde: T.y, hasta: T.fin, render: (t0) => <Atasco t0={t0} /> },
    ]}
    etiquetas={[
      ["Datos anónimos de ubicación", T.envian, T.si, C.cyan],
      ["Simon Weckert, 2020", T.weckert, T.y, C.yellow],
    ]}
    tics={[0.6, T.rojo, T.carrito]}
  />
);
