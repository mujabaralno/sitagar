import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z.string().min(6, { message: "Password minimal 6 karakter." }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  nama: z.string().min(3, { message: "Nama minimal 3 karakter." }),
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z.string().min(6, { message: "Password minimal 6 karakter." }),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const masterDataSchema = z.object({
  nama: z.string().min(3, { message: "Nama minimal 3 karakter." }),
  ikon: z.string().min(1, { message: "Ikon tidak boleh kosong." }),
});

export type MasterDataInput = z.infer<typeof masterDataSchema>;

export const destinasiSchema = z.object({
  nama: z.string().min(3, { message: "Nama minimal 3 karakter." }),
  deskripsi: z.string().min(10, { message: "Deskripsi minimal 10 karakter." }),
  thumbnailUrl: z.string().url({ message: "URL thumbnail tidak valid." }),
  hargaTiket: z.number().int().min(0, { message: "Harga tiket tidak boleh negatif." }),
  jamOperasional: z.string().min(1, { message: "Jam operasional wajib diisi." }),
  alamat: z.string().min(5, { message: "Alamat minimal 5 karakter." }),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  kategoriId: z.string().uuid({ message: "Kategori wajib dipilih." }),
  fasilitasIds: z.array(z.string().uuid()).optional().default([]),
});

export type DestinasiInput = z.infer<typeof destinasiSchema>;

export const photoSchema = z.object({
  destinationId: z.string().uuid({ message: "ID destinasi tidak valid." }),
  url: z.string().url({ message: "URL foto tidak valid." }),
  caption: z.string().min(1, { message: "Caption tidak boleh kosong." }),
});

export type PhotoInput = z.infer<typeof photoSchema>;

export const videoSchema = z.object({
  destinationId: z.string().uuid({ message: "ID destinasi tidak valid." }),
  url: z.string().url({ message: "URL video tidak valid." }),
  judul: z.string().min(1, { message: "Judul video tidak boleh kosong." }),
});

export type VideoInput = z.infer<typeof videoSchema>;
