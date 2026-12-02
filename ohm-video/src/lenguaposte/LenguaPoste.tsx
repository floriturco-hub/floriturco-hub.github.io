import narracion from "../../guion/lenguaposte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Cierre,
  Congela,
  Gancho,
  Madera,
  Metal,
  Piel,
  T,
} from "./Escenas";

export const DURACION_LENGUA_POSTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LenguaPoste: React.FC = () => (
  <Short
    carpeta="lenguaposte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peliculas, hasta: T.verdad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Metal", desde: T.verdad, hasta: T.saliva, render: (t0) => <Metal t0={t0} /> },
      { nombre: "Congela", desde: T.saliva, hasta: T.madera, render: (t0) => <Congela t0={t0} /> },
      { nombre: "Madera", desde: T.madera, hasta: T.tiras, render: (t0) => <Madera t0={t0} /> },
      { nombre: "Piel", desde: T.tiras, hasta: T.despegarla2, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Agua", desde: T.despegarla2, hasta: T.eso, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El metal roba el calor", T.roba, T.saliva, C.orange],
      ["Agua tibia: se suelta sola", T.suelta, T.eso, C.cyan],
    ]}
    tics={[0.6, T.congela, T.suelta]}
  />
);
