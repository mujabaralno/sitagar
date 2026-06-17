import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDestinasiById, getKategori, getFasilitas } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { DestinationForm } from "@/components/destination-form";
import { PhotoGallery, VideoGallery } from "@/components/media-gallery-manager";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Ubah Wisata | Admin SITAGAR",
};

export default async function EditWisataPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [destinasi, kategori, fasilitas] = await Promise.all([
    getDestinasiById(id),
    getKategori(),
    getFasilitas(),
  ]);

  if (!destinasi) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Ubah Destinasi"
        description={`Mengelola informasi dan media untuk "${destinasi.nama}".`}
      />

      <Tabs defaultValue="informasi" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="informasi">Informasi Dasar</TabsTrigger>
          <TabsTrigger value="foto">Galeri Foto ({destinasi.fotos.length})</TabsTrigger>
          <TabsTrigger value="video">Galeri Video ({destinasi.videos.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="informasi" className="rounded-xl border border-border bg-card p-6">
          <DestinationForm destinasi={destinasi} kategori={kategori} fasilitas={fasilitas} />
        </TabsContent>
        
        <TabsContent value="foto" className="rounded-xl border border-border bg-card p-6">
          <PhotoGallery destinationId={destinasi.id} photos={destinasi.fotos} />
        </TabsContent>
        
        <TabsContent value="video" className="rounded-xl border border-border bg-card p-6">
          <VideoGallery destinationId={destinasi.id} videos={destinasi.videos} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
