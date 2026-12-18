export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      sim_cards: {
        Row: {
          id: string;
          operator: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          operator: string;
          quantity: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          operator?: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      stocks_user_permissions: {
        Row: {
          id: string;
          email: string;
          role: string;
          can_manage_products: boolean;
          can_manage_sim_cards: boolean;
          can_manage_categories: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          role?: string;
          can_manage_products?: boolean;
          can_manage_sim_cards?: boolean;
          can_manage_categories?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: string;
          can_manage_products?: boolean;
          can_manage_sim_cards?: boolean;
          can_manage_categories?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          product_type: string;
          quantity: number;
          serial_number: string;
          brand: string;
          category: string;
          description: string | null;
          archived: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          product_type: string;
          quantity: number;
          serial_number: string;
          brand: string;
          category: string;
          description?: string | null;
          archived?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          product_type?: string;
          quantity?: number;
          serial_number?: string;
          brand?: string;
          category?: string;
          description?: string | null;
          archived?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      emergency_packs: {
        Row: {
          id: string;
          salesperson_email: string;
          salesperson_name: string;
          total_packs: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          salesperson_email: string;
          salesperson_name: string;
          total_packs?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          salesperson_email?: string;
          salesperson_name?: string;
          total_packs?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      emergency_pack_items: {
        Row: {
          id: string;
          pack_id: string;
          product_type: string;
          product_serial_number: string;
          product_name: string | null;
          quantity: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          pack_id: string;
          product_type: string;
          product_serial_number: string;
          product_name?: string | null;
          quantity?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          pack_id?: string;
          product_type?: string;
          product_serial_number?: string;
          product_name?: string | null;
          quantity?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "emergency_pack_items_pack_id_fkey";
            columns: ["pack_id"];
            referencedRelation: "emergency_packs";
            referencedColumns: ["id"];
          },
        ];
      };
      emergency_pack_distributions: {
        Row: {
          id: string;
          pack_id: string;
          pack_item_id: string | null;
          product_name: string | null;
          product_type: string;
          product_serial_number: string;
          quantity: number;
          distributed_at: string;
        };
        Insert: {
          id?: string;
          pack_id: string;
          pack_item_id?: string | null;
          product_name?: string | null;
          product_type: string;
          product_serial_number: string;
          quantity?: number;
          distributed_at?: string;
        };
        Update: {
          id?: string;
          pack_id?: string;
          pack_item_id?: string | null;
          product_name?: string | null;
          product_type?: string;
          product_serial_number?: string;
          quantity?: number;
          distributed_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "emergency_pack_distributions_pack_id_fkey";
            columns: ["pack_id"];
            referencedRelation: "emergency_packs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "emergency_pack_distributions_pack_item_id_fkey";
            columns: ["pack_item_id"];
            referencedRelation: "emergency_pack_items";
            referencedColumns: ["id"];
          },
        ];
      };
      activity_logs: {
        Row: {
          id: string;
          user_email: string;
          action_type: string;
          entity_type: string;
          entity_id: string | null;
          entity_name: string | null;
          details: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_email: string;
          action_type: string;
          entity_type: string;
          entity_id?: string | null;
          entity_name?: string | null;
          details?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_email?: string;
          action_type?: string;
          entity_type?: string;
          entity_id?: string | null;
          entity_name?: string | null;
          details?: Json | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

// Helper types for mapping between DB snake_case and app camelCase
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];
export type ProductUpdate = Database["public"]["Tables"]["products"]["Update"];
export type SimCardRow = Database["public"]["Tables"]["sim_cards"]["Row"];
export type SimCardInsert = Database["public"]["Tables"]["sim_cards"]["Insert"];
export type SimCardUpdate = Database["public"]["Tables"]["sim_cards"]["Update"];
export type UserPermissionRow = Database["public"]["Tables"]["stocks_user_permissions"]["Row"];
export type UserPermissionInsert = Database["public"]["Tables"]["stocks_user_permissions"]["Insert"];
export type UserPermissionUpdate = Database["public"]["Tables"]["stocks_user_permissions"]["Update"];
export type EmergencyPackRow = Database["public"]["Tables"]["emergency_packs"]["Row"];
export type EmergencyPackInsert = Database["public"]["Tables"]["emergency_packs"]["Insert"];
export type EmergencyPackUpdate = Database["public"]["Tables"]["emergency_packs"]["Update"];
export type EmergencyPackItemRow = Database["public"]["Tables"]["emergency_pack_items"]["Row"];
export type EmergencyPackItemInsert = Database["public"]["Tables"]["emergency_pack_items"]["Insert"];
export type EmergencyPackItemUpdate = Database["public"]["Tables"]["emergency_pack_items"]["Update"];
export type EmergencyPackDistributionRow = Database["public"]["Tables"]["emergency_pack_distributions"]["Row"];
export type EmergencyPackDistributionInsert = Database["public"]["Tables"]["emergency_pack_distributions"]["Insert"];
export type EmergencyPackDistributionUpdate = Database["public"]["Tables"]["emergency_pack_distributions"]["Update"];