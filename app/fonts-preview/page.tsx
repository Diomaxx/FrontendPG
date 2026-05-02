import { Inter, Roboto, Outfit, Public_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({ weight: ["400", "500", "700"], subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"] });
const publicSans = Public_Sans({ subsets: ["latin"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const fonts = [
  {
    name: "Inter",
    description: "La más popular para dashboards modernos. Extremadamente legible y limpia.",
    className: inter.className,
    style: "Moderno / Minimalista",
  },
  {
    name: "Outfit",
    description: "Tipografía geométrica con un toque premium. Muy usada en productos SaaS de lujo.",
    className: outfit.className,
    style: "Premium / Elegante",
  },
  {
    name: "Roboto",
    description: "El estándar de Google. Versátil, familiar y muy eficiente para lectura de datos.",
    className: roboto.className,
    style: "Estándar / Confiable",
  },
  {
    name: "Public Sans",
    description: "Diseñada para el gobierno de EE.UU. Fuerte, neutral y excelente para interfaces densas.",
    className: publicSans.className,
    style: "Corporativo / Robusto",
  },
  {
    name: "Plus Jakarta Sans",
    description: "Moderna y amigable. Aporta frescura y dinamismo a cualquier interfaz.",
    className: plusJakarta.className,
    style: "Fresco / Dinámico",
  },
];

export default function FontsPreviewPage() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary">Previsualización de Tipografías</h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Explora las fuentes más utilizadas en dashboards profesionales y elige la que mejor se adapte a tu proyecto.
          </p>
        </header>

        <div className="grid gap-12">
          {fonts.map((font) => (
            <section key={font.name} className={`rounded-3xl border bg-white p-8 shadow-sm transition-all hover:shadow-md dark:bg-zinc-900 ${font.className}`}>
              <div className="mb-8 flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-center">
                <div>
                  <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">{font.name}</h2>
                  <p className="mt-1 text-zinc-500">{font.description}</p>
                </div>
                <Badge variant="outline" className="h-fit w-fit text-sm font-medium border-primary text-primary">
                  {font.style}
                </Badge>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-zinc-400">Ejemplo de Texto</h3>
                    <p className="text-4xl font-bold">The quick brown fox jumps over the lazy dog.</p>
                    <p className="mt-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                      Un dashboard bien diseñado requiere una tipografía que facilite la lectura rápida de datos,
                      números y estados críticos. La claridad es prioridad absoluta.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                      <span className="text-sm text-zinc-500">Números</span>
                      <p className="text-2xl font-bold">$125,430.00</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                      <span className="text-sm text-zinc-500">Porcentajes</span>
                      <p className="text-2xl font-bold text-green-600">+14.2%</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-zinc-400">Componentes de Dashboard</h3>
                  <div className="grid gap-4">
                    <Card className="border-none bg-zinc-50 shadow-none dark:bg-zinc-800">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">2,345</div>
                        <p className="text-xs text-zinc-500">+180 desde ayer</p>
                      </CardContent>
                    </Card>
                    <div className="flex items-center gap-4 rounded-xl border p-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        AZ
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">Alerta de Sistema</p>
                        <p className="text-xs text-zinc-500">Presión excedida en motor principal</p>
                      </div>
                      <Badge className="bg-primary hover:bg-primary/90">Crítico</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-16 text-center border-t pt-8">
          <p className="text-zinc-500 italic">
            Para aplicar una fuente, simplemente dime el nombre de tu favorita.
          </p>
        </footer>
      </div>
    </div>
  );
}
