import Image from "next/image"
import FraseRomantica from "./frase-romantica"
import { DivisorVictoriano, EsquinasRombo, OrnementoFlores, Regalo } from "./ornamentos"
import Temporizador from "./temporizador"
import Reproductor from "./reproductor"
import Ubicacion from "./ubicacion"
import Itinerario from "./itinerario"
import ConfirmarAsistencia from "./confirmar_asistencia"

export default function InvitacionHero() {
  return (
    <>
      <Reproductor />

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,color-mix(in_oklch,var(--muted)_70%,transparent))]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-background to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-background to-transparent"
      />

      <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 py-16">
        <div className="animar-contenido relative z-10 flex w-full max-w-3xl flex-col items-center gap-12 text-center">
          <FraseRomantica />

          <div className="flex flex-col items-center gap-6">
            <OrnementoFlores className="h-12 w-28 opacity-80 sm:h-14 sm:w-36" />
            <DivisorVictoriano className="mt-7 max-w-2xl" label="06 · 02 · 2027" />
            <div className="flex flex-col items-center gap-3">
              <p className="font-sans text-xs uppercase tracking-[0.4em] text-primary sm:text-sm">
                ¡Nos casamos en!
              </p>
            </div>
          </div>

          <Temporizador />
        </div>
      </section>

      <div className="animar-sobre pointer-events-none fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-background px-6">
        <div aria-hidden className="sobre-escena relative aspect-[3/4] w-full max-w-sm">
          {/* Cuerpo trasero del sobre */}
          <div className="sobre-cuerpo absolute inset-0 rounded-[3px] border border-primary/30 bg-card shadow-2xl" />

          {/* Carta con la foto que emerge del sobre */}
          <figure className="sobre-carta absolute inset-x-[8%] bottom-[6%] z-10">
            <div className="marco-victoriano relative border-2 border-primary/50 bg-background p-2 shadow-xl">
              <div className="border border-secondary/70 p-1.5">
                <Image
                  src="/foto1.jpeg"
                  alt="Retrato de los novios"
                  width={1000}
                  height={1346}
                  priority
                  sizes="(max-width: 768px) 84vw, 24rem"
                  className="h-auto w-full object-cover [filter:sepia(0.16)_saturate(0.98)]"
                />
              </div>
              <EsquinasRombo />
            </div>
          </figure>

          {/* Frente del sobre (bolsillo) */}
          <div className="sobre-frente absolute inset-0 z-20 rounded-[3px]" />

          {/* Solapa que se abre */}
          <div className="sobre-solapa absolute inset-x-0 top-0 z-30 h-[64%]" />
        </div>
      </div>

      <Ubicacion />
      <Itinerario />
      <div className="relative z-10 flex w-full flex-col items-center gap-6 px-6 py-16 text-center">
        <Regalo className="h-24 w-auto text-primary/40 sm:h-28" /> 
        <p className="max-w-xl font-serif text-base leading-relaxed text-foreground/75 italic sm:text-lg">
          Tu presencia es nuestro mejor regalo. Si deseas hacernos un detalle,
          será recibido con mucho cariño.
        </p>


          <figure className="relative mt-10 w-full max-w-md">
            <div className="marco-victoriano relative border-2 border-primary/50 bg-background p-2 shadow-xl">
             <div className="border border-secondary/70 p-1.5">
              <Image
                src="/foto3.jpeg"
                alt="Manos"
                width={566}
                height={350}
                sizes="(max-width: 768px) 100vw, 28rem"
                className="h-auto w-full object-cover [filter:sepia(0.16)_saturate(0.98)]"
              />
            </div>
            <EsquinasRombo />
          </div>
      </figure>



      </div>
      <ConfirmarAsistencia />
    </>
  )
}
