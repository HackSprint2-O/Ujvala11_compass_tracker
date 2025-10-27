export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          icon: string
          color: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          icon: string
          color: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          icon?: string
          color?: string
          created_at?: string
        }
      }
      locations: {
        Row: {
          id: string
          name: string
          category_id: string
          description: string
          latitude: number
          longitude: number
          is_event: boolean
          event_date: string | null
          tags: string[]
          contributor_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          category_id: string
          description: string
          latitude: number
          longitude: number
          is_event?: boolean
          event_date?: string | null
          tags?: string[]
          contributor_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          category_id?: string
          description?: string
          latitude?: number
          longitude?: number
          is_event?: boolean
          event_date?: string | null
          tags?: string[]
          contributor_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      location_images: {
        Row: {
          id: string
          location_id: string
          image_url: string
          is_primary: boolean
          created_at: string
        }
        Insert: {
          id?: string
          location_id: string
          image_url: string
          is_primary?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          location_id?: string
          image_url?: string
          is_primary?: boolean
          created_at?: string
        }
      }
    }
  }
}

export type Category = Database['public']['Tables']['categories']['Row']
export type Location = Database['public']['Tables']['locations']['Row']
export type LocationImage = Database['public']['Tables']['location_images']['Row']

export interface LocationWithDetails extends Location {
  category: Category
  images: LocationImage[]
}
