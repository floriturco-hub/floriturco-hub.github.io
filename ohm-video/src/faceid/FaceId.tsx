import narracion from "../../guion/faceid/narracion.json";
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
  Compara,
  Foto,
  Gancho,
  Mapa,
  Oscuro,
  Puntos,
  T,
} from "./Escenas";

export const DURACION_FACE_ID_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FaceId: React.FC = () => (
  <Short
    carpeta="faceid"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.celular, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.celular, hasta: T.proyector, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Puntos", desde: T.proyector, hasta: T.camara2, render: (t0) => <Puntos t0={t0} /> },
      { nombre: "Mapa", desde: T.camara2, hasta: T.visible, render: (t0) => <Mapa t0={t0} /> },
      { nombre: "Oscuro", desde: T.visible, hasta: T.compara, render: (t0) => <Oscuro t0={t0} /> },
      { nombre: "Compara", desde: T.compara, hasta: T.foto2, render: (t0) => <Compara t0={t0} /> },
      { nombre: "Foto", desde: T.foto2, hasta: T.asi, render: (t0) => <Foto t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["30.000 puntos infrarrojos", T.infrarroja, T.camara2, C.red],
      ["Foto plana: no coincide", T.coincide, T.asi, C.red],
    ]}
    tics={[0.6, T.dimensiones, T.coincide]}
  />
);
