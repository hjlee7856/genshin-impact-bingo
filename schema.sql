-- 원신 빙고 게임 데이터베이스 스키마
-- Supabase PostgreSQL에서 실행

-- =============================================================================
-- 게임 상태 테이블
-- =============================================================================
CREATE TABLE IF NOT EXISTS genshin_bingo_game_state (
  id INTEGER PRIMARY KEY DEFAULT 1,
  is_started BOOLEAN DEFAULT FALSE,
  is_finished BOOLEAN DEFAULT FALSE,
  winner_id INTEGER,
  winner_ids INTEGER[],
  current_order INTEGER DEFAULT 0,
  drawn_names TEXT[],
  start_requested_by INTEGER,
  start_agreed_users INTEGER[],
  start_requested_at TIMESTAMPTZ,
  turn_started_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) 활성화
ALTER TABLE genshin_bingo_game_state ENABLE ROW LEVEL SECURITY;

-- 모든 사용자에게 읽기 권한
CREATE POLICY "Allow read access to game state" ON genshin_bingo_game_state
  FOR SELECT USING (true);

-- 서비스 역할에게 쓰기 권한
CREATE POLICY "Allow service role write access to game state" ON genshin_bingo_game_state
  FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- =============================================================================
-- 게임 사용자 테이블
-- =============================================================================
CREATE TABLE IF NOT EXISTS genshin_bingo_game_user (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  login_id TEXT UNIQUE, -- 로그인 ID (고유)
  password TEXT, -- 비밀번호
  score INTEGER DEFAULT 0,
  "order" INTEGER DEFAULT 0, -- order는 예약어이므로 따옴표 사용
  board TEXT[],
  is_admin BOOLEAN DEFAULT FALSE,
  is_ready BOOLEAN DEFAULT FALSE,
  last_seen TIMESTAMPTZ DEFAULT NOW(),
  bingo_message TEXT,
  bingo_message_at TIMESTAMPTZ,
  profile_image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS 활성화
ALTER TABLE genshin_bingo_game_user ENABLE ROW LEVEL SECURITY;

-- 모든 사용자에게 읽기 권한
CREATE POLICY "Allow read access to game users" ON genshin_bingo_game_user
  FOR SELECT USING (true);

-- 인증된 사용자에게 자신의 데이터 쓰기 권한
CREATE POLICY "Allow users to update their own data" ON genshin_bingo_game_user
  FOR UPDATE USING (auth.uid()::text = id::text);

-- 서비스 역할에게 모든 권한
CREATE POLICY "Allow service role full access to game users" ON genshin_bingo_game_user
  FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- =============================================================================
-- 채팅 테이블
-- =============================================================================
CREATE TABLE IF NOT EXISTS genshin_bingo_chat (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  user_name TEXT NOT NULL,
  profile_image TEXT,
  message TEXT NOT NULL,
  is_boast BOOLEAN DEFAULT FALSE,
  rank INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS 활성화
ALTER TABLE genshin_bingo_chat ENABLE ROW LEVEL SECURITY;

-- 모든 사용자에게 읽기 권한
CREATE POLICY "Allow read access to chat" ON genshin_bingo_chat
  FOR SELECT USING (true);

-- 인증된 사용자에게 쓰기 권한
CREATE POLICY "Allow authenticated users to insert chat" ON genshin_bingo_chat
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 서비스 역할에게 모든 권한
CREATE POLICY "Allow service role full access to chat" ON genshin_bingo_chat
  FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- =============================================================================
-- 인덱스 최적화
-- =============================================================================

-- 게임 상태 테이블 인덱스
CREATE INDEX IF NOT EXISTS idx_game_state_current_order ON genshin_bingo_game_state(current_order);
CREATE INDEX IF NOT EXISTS idx_game_state_is_started ON genshin_bingo_game_state(is_started);
CREATE INDEX IF NOT EXISTS idx_game_state_is_finished ON genshin_bingo_game_state(is_finished);

-- 사용자 테이블 인덱스
CREATE INDEX IF NOT EXISTS idx_game_user_order ON genshin_bingo_game_user("order");
CREATE INDEX IF NOT EXISTS idx_game_user_is_ready ON genshin_bingo_game_user(is_ready);
CREATE INDEX IF NOT EXISTS idx_game_user_score ON genshin_bingo_game_user(score);
CREATE INDEX IF NOT EXISTS idx_game_user_last_seen ON genshin_bingo_game_user(last_seen);

-- 채팅 테이블 인덱스
CREATE INDEX IF NOT EXISTS idx_chat_user_id ON genshin_bingo_chat(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_created_at ON genshin_bingo_chat(created_at);

-- =============================================================================
-- 초기 데이터 삽입
-- =============================================================================

-- 게임 상태 초기화 (항상 ID 1)
INSERT INTO genshin_bingo_game_state (id, is_started, is_finished, current_order, drawn_names)
VALUES (1, FALSE, FALSE, 0, '{}')
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 트리거 설정 (updated_at 자동 업데이트)
-- =============================================================================

-- 게임 상태 업데이트 트리거
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_game_state_updated_at BEFORE UPDATE ON genshin_bingo_game_state
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_game_user_updated_at BEFORE UPDATE ON genshin_bingo_game_user
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 뷰 및 유틸리티
-- =============================================================================

-- 활성 플레이어 뷰
CREATE OR REPLACE VIEW active_players AS
SELECT * FROM genshin_bingo_game_user
WHERE "order" > 0
ORDER BY "order";

-- 게임 통계 뷰
CREATE OR REPLACE VIEW game_stats AS
SELECT
  (SELECT COUNT(*) FROM genshin_bingo_game_user WHERE "order" > 0) as active_players,
  (SELECT COUNT(*) FROM genshin_bingo_game_user WHERE is_ready = true) as ready_players,
  (SELECT COUNT(*) FROM genshin_bingo_chat) as total_messages,
  (SELECT COUNT(*) FROM genshin_bingo_game_state WHERE is_started = true) as games_started,
  (SELECT COUNT(*) FROM genshin_bingo_game_state WHERE is_finished = true) as games_finished;
