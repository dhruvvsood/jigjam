CREATE TYPE "public"."image_source" AS ENUM('upload', 'builtin');--> statement-breakpoint
CREATE TYPE "public"."table_status" AS ENUM('lobby', 'playing', 'finished', 'expired');--> statement-breakpoint
CREATE TABLE "game_state_snapshots" (
	"table_id" uuid PRIMARY KEY NOT NULL,
	"state" jsonb NOT NULL,
	"saved_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "game_tables" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(6) NOT NULL,
	"status" "table_status" DEFAULT 'lobby' NOT NULL,
	"host_player_id" uuid,
	"host_key_hash" varchar(64) NOT NULL,
	"image_id" uuid,
	"piece_target" integer DEFAULT 100 NOT NULL,
	"cols" integer NOT NULL,
	"rows" integer NOT NULL,
	"seed" integer NOT NULL,
	"mode" varchar(24) DEFAULT 'classic' NOT NULL,
	"settings" jsonb DEFAULT '{"chatEnabled":true}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"started_at" timestamp with time zone,
	"finished_at" timestamp with time zone,
	"last_active_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "game_tables_grid_ck" CHECK ("game_tables"."cols" > 0 and "game_tables"."rows" > 0)
);
--> statement-breakpoint
CREATE TABLE "images" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"storage_key" text NOT NULL,
	"thumb_key" text NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"source" "image_source" NOT NULL,
	"uploader_device_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "players" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"table_id" uuid NOT NULL,
	"device_id" uuid NOT NULL,
	"nickname" varchar(16) NOT NULL,
	"color" varchar(16) NOT NULL,
	"is_host" boolean DEFAULT false NOT NULL,
	"score" integer DEFAULT 0 NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"left_at" timestamp with time zone,
	"removed" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "results" (
	"table_id" uuid PRIMARY KEY NOT NULL,
	"slug" varchar(16) NOT NULL,
	"duration_ms" integer NOT NULL,
	"piece_count" integer NOT NULL,
	"leaderboard" jsonb NOT NULL,
	"last_piece_player_id" uuid,
	"thumb_key" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "snap_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"table_id" uuid NOT NULL,
	"player_id" uuid NOT NULL,
	"piece_id" integer NOT NULL,
	"target" varchar(16) NOT NULL,
	"ms_since_start" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "game_state_snapshots" ADD CONSTRAINT "game_state_snapshots_table_id_game_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."game_tables"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_tables" ADD CONSTRAINT "game_tables_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "players" ADD CONSTRAINT "players_table_id_game_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."game_tables"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "results" ADD CONSTRAINT "results_table_id_game_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."game_tables"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "snap_events" ADD CONSTRAINT "snap_events_table_id_game_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."game_tables"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "snap_events" ADD CONSTRAINT "snap_events_player_id_players_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."players"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "game_tables_code_uq" ON "game_tables" USING btree ("code");--> statement-breakpoint
CREATE INDEX "game_tables_last_active_idx" ON "game_tables" USING btree ("last_active_at");--> statement-breakpoint
CREATE UNIQUE INDEX "players_table_device_uq" ON "players" USING btree ("table_id","device_id");--> statement-breakpoint
CREATE UNIQUE INDEX "results_slug_uq" ON "results" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "results_expires_idx" ON "results" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "snap_events_table_idx" ON "snap_events" USING btree ("table_id","ms_since_start");