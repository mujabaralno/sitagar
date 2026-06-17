export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          ikon: string;
          nama: string;
        };
        Insert: {
          id?: string;
          ikon: string;
          nama: string;
        };
        Update: {
          id?: string;
          ikon?: string;
          nama?: string;
        };
        Relationships: [];
      };
      destination_facilities: {
        Row: {
          destination_id: string;
          facility_id: string;
        };
        Insert: {
          destination_id: string;
          facility_id: string;
        };
        Update: {
          destination_id?: string;
          facility_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "destination_facilities_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "destination_facilities_facility_id_fkey";
            columns: ["facility_id"];
            isOneToOne: false;
            referencedRelation: "facilities";
            referencedColumns: ["id"];
          },
        ];
      };
      destination_views: {
        Row: {
          destination_id: string;
          id: string;
          viewed_at: string;
        };
        Insert: {
          destination_id: string;
          id?: string;
          viewed_at?: string;
        };
        Update: {
          destination_id?: string;
          id?: string;
          viewed_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "destination_views_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["id"];
          },
        ];
      };
      destinations: {
        Row: {
          admin_id: string;
          alamat: string;
          category_id: string;
          created_at: string;
          deskripsi: string;
          harga_tiket: number;
          id: string;
          jam_operasional: string;
          lat: number;
          lng: number;
          nama: string;
          thumbnail_url: string;
        };
        Insert: {
          admin_id: string;
          alamat: string;
          category_id: string;
          created_at?: string;
          deskripsi: string;
          harga_tiket?: number;
          id?: string;
          jam_operasional: string;
          lat: number;
          lng: number;
          nama: string;
          thumbnail_url: string;
        };
        Update: {
          admin_id?: string;
          alamat?: string;
          category_id?: string;
          created_at?: string;
          deskripsi?: string;
          harga_tiket?: number;
          id?: string;
          jam_operasional?: string;
          lat?: number;
          lng?: number;
          nama?: string;
          thumbnail_url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "destinations_admin_id_fkey";
            columns: ["admin_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "destinations_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      facilities: {
        Row: {
          id: string;
          ikon: string;
          nama: string;
        };
        Insert: {
          id?: string;
          ikon: string;
          nama: string;
        };
        Update: {
          id?: string;
          ikon?: string;
          nama?: string;
        };
        Relationships: [];
      };
      photos: {
        Row: {
          caption: string;
          destination_id: string;
          id: string;
          url: string;
        };
        Insert: {
          caption: string;
          destination_id: string;
          id?: string;
          url: string;
        };
        Update: {
          caption?: string;
          destination_id?: string;
          id?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "photos_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          nama: string;
          role: Database["public"]["Enums"]["user_role"];
          status_pendaftaran: Database["public"]["Enums"]["registration_status"];
        };
        Insert: {
          created_at?: string;
          email: string;
          id: string;
          nama: string;
          role?: Database["public"]["Enums"]["user_role"];
          status_pendaftaran?: Database["public"]["Enums"]["registration_status"];
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          nama?: string;
          role?: Database["public"]["Enums"]["user_role"];
          status_pendaftaran?: Database["public"]["Enums"]["registration_status"];
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      videos: {
        Row: {
          destination_id: string;
          id: string;
          judul: string;
          url: string;
        };
        Insert: {
          destination_id: string;
          id?: string;
          judul: string;
          url: string;
        };
        Update: {
          destination_id?: string;
          id?: string;
          judul?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "videos_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_approved_admin_wisata: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_super_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      registration_status: "pending" | "approved" | "rejected";
      user_role: "super_admin" | "admin_wisata" | "pengunjung";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type PublicSchema = Database[Extract<keyof Database, "public">];

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never;
