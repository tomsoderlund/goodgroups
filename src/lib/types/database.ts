export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
	goodgroups: {
		Tables: {
			profiles: {
				Row: {
					id: string;
					display_name: string | null;
					avatar_url: string | null;
					bio: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['profiles']['Insert']>;
			};
			groups: {
				Row: {
					id: string;
					slug: string;
					name: string;
					description: string | null;
					image_url: string | null;
					location: string | null;
					is_public: boolean;
					created_by: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['groups']['Row'], 'id' | 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['groups']['Insert']>;
			};
			group_members: {
				Row: {
					group_id: string;
					user_id: string;
					role: 'member' | 'organizer';
					joined_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['group_members']['Row'], 'joined_at'>;
				Update: Partial<Database['goodgroups']['Tables']['group_members']['Insert']>;
			};
			events: {
				Row: {
					id: string;
					group_id: string;
					slug: string;
					title: string;
					description: string | null;
					image_url: string | null;
					location: string | null;
					address: string | null;
					starts_at: string;
					ends_at: string | null;
					max_attendees: number | null;
					is_online: boolean;
					created_by: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['events']['Row'], 'id' | 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['events']['Insert']>;
			};
			event_rsvps: {
				Row: {
					event_id: string;
					user_id: string;
					status: 'going' | 'not_going' | 'maybe';
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['event_rsvps']['Row'], 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['event_rsvps']['Insert']>;
			};
			posts: {
				Row: {
					id: string;
					group_id: string;
					author_id: string | null;
					content: string;
					post_type: 'text' | 'image' | 'link';
					image_url: string | null;
					link_url: string | null;
					link_title: string | null;
					link_description: string | null;
					link_image_url: string | null;
					is_pinned: boolean;
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['posts']['Row'], 'id' | 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['posts']['Insert']>;
			};
			comments: {
				Row: {
					id: string;
					post_id: string;
					parent_id: string | null;
					author_id: string | null;
					content: string;
					created_at: string;
					updated_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['comments']['Row'], 'id' | 'created_at' | 'updated_at'>;
				Update: Partial<Database['goodgroups']['Tables']['comments']['Insert']>;
			};
			post_reactions: {
				Row: {
					post_id: string;
					user_id: string;
					emoji: string;
					created_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['post_reactions']['Row'], 'created_at'>;
				Update: never;
			};
			saved_events: {
				Row: {
					event_id: string;
					user_id: string;
					saved_at: string;
				};
				Insert: Omit<Database['goodgroups']['Tables']['saved_events']['Row'], 'saved_at'>;
				Update: never;
			};
		};
		Views: {
			group_member_counts: {
				Row: { group_id: string; member_count: number };
			};
			event_rsvp_counts: {
				Row: { event_id: string; status: string; count: number };
			};
		};
	};
}

// Convenience aliases
export type Profile = Database['goodgroups']['Tables']['profiles']['Row'];
export type Group = Database['goodgroups']['Tables']['groups']['Row'];
export type GroupMember = Database['goodgroups']['Tables']['group_members']['Row'];
export type Event = Database['goodgroups']['Tables']['events']['Row'];
export type EventRsvp = Database['goodgroups']['Tables']['event_rsvps']['Row'];
export type Post = Database['goodgroups']['Tables']['posts']['Row'];
export type Comment = Database['goodgroups']['Tables']['comments']['Row'];

export type GroupWithMemberCount = Group & { member_count?: number };
export type EventWithGroup = Event & { group?: Group };
export type PostWithAuthor = Post & { author?: Profile | null; comment_count?: number; reaction_count?: number };
export type CommentWithAuthor = Comment & { author?: Profile | null; replies?: CommentWithAuthor[] };
