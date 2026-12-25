CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT INTO items (title) VALUES ('อ่านโน้ตสาย E ให้คล่อง 5 นาที');
INSERT INTO items (title) VALUES ('ซ้อมเพลง Happy Birthday บนกีตาร์');
INSERT INTO items (title) VALUES ('จำตำแหน่งเฟร็ต 1 ถึง 5');
