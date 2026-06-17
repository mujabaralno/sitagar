/** Format angka Rupiah; nilai 0 atau kurang ditampilkan sebagai "Gratis". */
export function formatRupiah(nilai: number): string {
  if (nilai <= 0) {
    return "Gratis";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

/** Inisial dari nama (maksimal dua huruf), untuk avatar. */
export function inisial(nama: string): string {
  const kata = nama.trim().split(/\s+/);
  const huruf = kata.slice(0, 2).map((k) => k.charAt(0));
  return huruf.join("").toUpperCase() || "?";
}

/** Format tanggal ISO ke gaya Indonesia, mis. "10 Jun 2026". */
export function formatTanggal(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Mengubah URL video biasa (YouTube) menjadi URL embed agar bisa diputar di iframe. */
export function getEmbedUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname.includes("youtube.com") || urlObj.hostname.includes("youtu.be")) {
      let videoId = "";
      if (urlObj.hostname.includes("youtu.be")) {
        videoId = urlObj.pathname.slice(1); // ambil /ID
      } else {
        videoId = urlObj.searchParams.get("v") || "";
      }
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
    return url;
  } catch {
    return url;
  }
}
