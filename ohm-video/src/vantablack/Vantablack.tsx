import narracion from "../../guion/vantablack/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Artista,
  Atrapa,
  Bosque,
  Bucle,
  Cierre,
  Gancho,
  Nombre,
  Rebote,
  T,
} from "./Escenas";

export const DURACION_VANTABLACK_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Vantablack: React.FC = () => (
  <Short
    carpeta="vantablack"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.figura, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.figura, hasta: T.vantablack, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.vantablack, hasta: T.pintura, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Bosque", desde: T.pintura, hasta: T.entra, render: (t0) => <Bosque t0={t0} /> },
      { nombre: "Rebote", desde: T.entra, hasta: T.noventa, render: (t0) => <Rebote t0={t0} /> },
      { nombre: "Atrapa", desde: T.noventa, hasta: T.artista2, render: (t0) => <Atrapa t0={t0} /> },
      { nombre: "Artista", desde: T.artista2, hasta: T.ese, render: (t0) => <Artista t0={t0} /> },
      { nombre: "Cierre", desde: T.ese, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La luz rebota hasta absorberse", T.absorbe, T.noventa, C.yellow],
      ["Exclusivo para un artista", T.exclusivo, T.ese, C.yellow],
    ]}
    tics={[0.6, T.vantablack, T.absorbe]}
  />
);
