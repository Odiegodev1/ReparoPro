import { supabase } from "@/lib/supabase";
import Image from "next/image";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ResultPage({ params }: PageProps) {
  // 🔥 IMPORTANTE: await params
  const { id } = await params;

  // 🔍 Busca no banco
  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">Imagem não encontrada.</p>
      </div>
    );
  }

  // ⏳ Ainda processando
  if (data.status !== "done") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-black" />
        <p className="text-muted-foreground">
          Gerando sua foto profissional...
        </p>
      </div>
    );
  }

  // 🌐 URL pública
  const { data: publicUrl } = supabase.storage
    .from("photos")
    .getPublicUrl(data.generated_url);

  if (!publicUrl?.publicUrl) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">Erro ao carregar imagem.</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">
        Sua foto profissional está pronta 🎉
      </h1>

      <div className="relative w-72 overflow-hidden rounded-xl border">
        <img
  src={publicUrl.publicUrl}
  alt="Foto profissional"
  className="w-72 rounded-xl"
/>

      </div>

      <a
        href={publicUrl.publicUrl}
        download
        className="rounded-md bg-black px-4 py-2 text-white transition hover:opacity-90"
      >
        Baixar imagem
      </a>
    </main>
  );
}
