#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tl.py [path] -e   Tách toàn bộ text cần dịch -> lang.txt (cùng thư mục với tl.py)
tl.py [path] -i   Đọc lang.txt (bản đã dịch) -> ghép ngược vào file json của game

[path] là thư mục data (hoặc thư mục game chứa data/ hoặc www/data/).

Định dạng lang.txt: mỗi dòng "[id] nội dung".
Xuống dòng trong 1 mục (nhiều dòng thoại, mô tả nhiều dòng...) được nối bằng ⤦.
Khi ghép lại: ⤦ -> xuống dòng thật; dòng không có [id] được nối vào dòng trước bằng ⤦.
"""
import argparse
import copy
import json
import os
import re
import sys
from pathlib import Path

NL = '⤦'
BOM = b'\xef\xbb\xbf'
LANG_FILE = Path(__file__).resolve().parent / 'lang.txt'

# Trường text của từng file database
DB_FILES = [
    ('Actors.json',  ('name', 'nickname', 'profile')),
    ('Classes.json', ('name',)),
    ('Skills.json',  ('name', 'description', 'message1', 'message2')),
    ('Items.json',   ('name', 'description')),
    ('Weapons.json', ('name', 'description')),
    ('Armors.json',  ('name', 'description')),
    ('Enemies.json', ('name',)),
    ('States.json',  ('name', 'description', 'message1', 'message2', 'message3', 'message4')),
]

# Lệnh mở đầu khối text -> lệnh chứa từng dòng
TEXT_GROUPS = {101: 401, 105: 405}   # Show Text, Show Scrolling Text
NAME_CMDS = (320, 324, 325)          # Đổi tên / biệt danh / profile nhân vật: parameters[1]


# ---------------------------------------------------------------- bộ đếm id
class Ctx:
    def __init__(self, trans=None):
        self.trans = trans      # None = đang tách (-e); dict id->text = đang ghép (-i)
        self.n = 0              # id hiện tại
        self.out = []           # (export) text gốc theo thứ tự id
        self.missing = []       # (import) id không có bản dịch
        self.changed = False    # file hiện tại có thay đổi

    def text(self, s):
        """Mỗi chuỗi cần dịch đi qua đây đúng 1 lần, theo thứ tự cố định -> cấp id."""
        self.n += 1
        if self.trans is None:
            self.out.append(s)
            return s
        t = self.trans.get(self.n)
        if t is None or not t.strip():
            self.missing.append(self.n)
            return s
        return t


def tr_item(ctx, box, key):
    """Dịch box[key] (dict hoặc list) nếu là chuỗi không rỗng."""
    if isinstance(box, dict):
        if key not in box:
            return
    v = box[key]
    if isinstance(v, str) and v.strip():
        new = ctx.text(v)
        if new != v:
            box[key] = new
            ctx.changed = True


def tr_all(ctx, box):
    """Dịch mọi chuỗi trong list hoặc dict (1 cấp)."""
    keys = range(len(box)) if isinstance(box, list) else list(box.keys())
    for k in keys:
        tr_item(ctx, box, k)


# ---------------------------------------------------------------- chuỗi JS
_ESC = {'n': '\n', 'r': '\r', 't': '\t', 'b': '\b', 'f': '\f', 'v': '\v'}


def js_unquote(src):
    """'...' hoặc "..." (nguyên cả biểu thức) -> (giá trị, dấu nháy). Không phải -> None."""
    s = src.strip()
    if len(s) < 2 or s[0] not in '\'"' or s[-1] != s[0]:
        return None
    q, body, out, i = s[0], s[1:-1], [], 0
    while i < len(body):
        ch = body[i]
        if ch == q:
            return None                       # nối chuỗi kiểu 'a' + 'b' -> không đụng
        if ch == '\\':
            i += 1
            if i >= len(body):
                return None
            e = body[i]
            if e in _ESC:
                out.append(_ESC[e])
            elif e == 'u' and re.fullmatch(r'[0-9a-fA-F]{4}', body[i + 1:i + 5]):
                out.append(chr(int(body[i + 1:i + 5], 16)))
                i += 4
            elif e == 'x' and re.fullmatch(r'[0-9a-fA-F]{2}', body[i + 1:i + 3]):
                out.append(chr(int(body[i + 1:i + 3], 16)))
                i += 2
            elif e.isdigit() or e in '\r\n':
                return None
            else:
                out.append(e)
        else:
            out.append(ch)
        i += 1
    return ''.join(out), q


def js_quote(value, q):
    value = (value.replace('\\', '\\\\').replace(q, '\\' + q)
             .replace('\n', '\\n').replace('\r', '\\r')
             .replace('\u2028', '\\u2028').replace('\u2029', '\\u2029'))
    return q + value + q


# ---------------------------------------------------------------- event
def tr_list(ctx, cmds):
    """Xử lý 1 danh sách lệnh event, trả về danh sách mới."""
    out = []
    i, n = 0, len(cmds)
    while i < n:
        c = cmds[i]
        code = c.get('code')
        p = c.get('parameters')
        if not isinstance(p, list):
            p = []

        if code in TEXT_GROUPS:
            line_code = TEXT_GROUPS[code]
            j = i + 1
            while (j < n and cmds[j].get('code') == line_code
                   and cmds[j].get('indent') == c.get('indent')):
                j += 1
            if code == 101 and len(p) > 4:          # MZ: tên người nói
                tr_item(ctx, p, 4)
            out.append(c)
            lines = []
            for x in cmds[i + 1:j]:
                xp = x.get('parameters')
                lines.append(xp[0] if isinstance(xp, list) and xp and isinstance(xp[0], str) else '')
            text = '\n'.join(lines)
            if text.strip():
                new = ctx.text(text)
                if new != text:
                    ctx.changed = True
                    tpl = cmds[i + 1]
                    for ln in new.split('\n'):
                        nc = copy.deepcopy(tpl)
                        nc['parameters'] = [ln]
                        out.append(nc)
                    i = j
                    continue
            out.extend(cmds[i + 1:j])
            i = j
            continue

        if code == 102 and p and isinstance(p[0], list):            # Lựa chọn
            tr_all(ctx, p[0])
        elif code in NAME_CMDS and len(p) > 1:
            tr_item(ctx, p, 1)
        elif code == 122 and len(p) > 4 and p[3] == 4 and isinstance(p[4], str):
            r = js_unquote(p[4])                                    # biến = 'chuỗi'
            if r and r[0].strip():
                new = ctx.text(r[0])
                if new != r[0]:
                    p[4] = js_quote(new, r[1])
                    ctx.changed = True
        out.append(c)
        i += 1

    if ctx.trans is not None:
        sync_choices(ctx, out)
    return out


def sync_choices(ctx, cmds):
    """Dòng 402 (When [...]) chỉ để hiển thị trong editor: cho khớp với lựa chọn 102 đã dịch."""
    for i, c in enumerate(cmds):
        if c.get('code') != 102:
            continue
        p = c.get('parameters') or []
        if not p or not isinstance(p[0], list):
            continue
        ind = c.get('indent')
        for j in range(i + 1, len(cmds)):
            d = cmds[j]
            if d.get('indent') != ind:
                continue
            if d.get('code') == 404:
                break
            if d.get('code') == 402:
                dp = d.get('parameters') or []
                k = dp[0] if dp else None
                if (len(dp) > 1 and isinstance(k, int) and 0 <= k < len(p[0])
                        and isinstance(p[0][k], str) and dp[1] != p[0][k]):
                    dp[1] = p[0][k]
                    ctx.changed = True


# ---------------------------------------------------------------- từng loại file
def do_db(fields):
    def run(ctx, data):
        for obj in data:
            if isinstance(obj, dict):
                for f in fields:
                    tr_item(ctx, obj, f)
    return run


def do_system(ctx, s):
    for k in ('gameTitle', 'currencyUnit'):
        tr_item(ctx, s, k)
    for k in ('elements', 'skillTypes', 'weaponTypes', 'armorTypes', 'equipTypes'):
        if isinstance(s.get(k), list):
            tr_all(ctx, s[k])
    terms = s.get('terms')
    if isinstance(terms, dict):
        for grp in terms.values():
            if isinstance(grp, (list, dict)):
                tr_all(ctx, grp)


def do_common(ctx, data):
    for ce in data:
        if isinstance(ce, dict) and isinstance(ce.get('list'), list):
            ce['list'] = tr_list(ctx, ce['list'])


def do_troops(ctx, data):
    for t in data:
        if isinstance(t, dict):
            for pg in t.get('pages') or []:
                if isinstance(pg, dict) and isinstance(pg.get('list'), list):
                    pg['list'] = tr_list(ctx, pg['list'])


def do_map(ctx, m):
    tr_item(ctx, m, 'displayName')
    for ev in m.get('events') or []:
        if isinstance(ev, dict):
            for pg in ev.get('pages') or []:
                if isinstance(pg, dict) and isinstance(pg.get('list'), list):
                    pg['list'] = tr_list(ctx, pg['list'])


def job_list(folder):
    jobs = [(f, do_db(fields)) for f, fields in DB_FILES]
    jobs.append(('System.json', do_system))
    jobs.append(('CommonEvents.json', do_common))
    maps = sorted(
        (int(m.group(1)), f.name) for f in folder.iterdir()
        for m in [re.fullmatch(r'Map(\d+)\.json', f.name)] if m)
    jobs += [(name, do_map) for _, name in maps]
    jobs.append(('Troops.json', do_troops))
    return [(folder / name, h) for name, h in jobs if (folder / name).is_file()]


# ---------------------------------------------------------------- đọc / ghi
def dump_json(data):
    enc = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    if isinstance(data, list):                      # kiểu file của RPG Maker: mỗi phần tử 1 dòng
        return '[\n' + ',\n'.join(enc(x) for x in data) + '\n]'
    return enc(data)


def process(folder, ctx):
    """Duyệt mọi file theo thứ tự cố định. Trả về [(path, bytes mới)] của file có thay đổi."""
    changed = []
    for path, handler in job_list(folder):
        raw = path.read_bytes()
        data = json.loads(raw.decode('utf-8-sig'))
        ctx.changed = False
        handler(ctx, data)
        if ctx.trans is not None and ctx.changed:
            changed.append((path, (BOM if raw.startswith(BOM) else b'') + dump_json(data).encode('utf-8')))
    return changed


def find_data_folder(path):
    p = Path(path)
    for cand in (p, p / 'data', p / 'www' / 'data'):
        if cand.is_dir() and (cand / 'System.json').is_file():
            return cand
    sys.exit('Không tìm thấy thư mục data (cần có System.json) trong: %s' % path)


def parse_lang(path):
    """lang.txt -> ({id: text}, [id trùng]). Dòng không có [id] nối vào dòng trước bằng ⤦."""
    text = path.read_text(encoding='utf-8-sig')      # tự đổi \r\n -> \n
    tag = re.compile(r'^\s*\[(\d+)\][ \t]?(.*)$')
    entries, dups, last = {}, [], None
    for line in text.split('\n'):                    # không dùng splitlines(): nó cắt cả U+2028...
        m = tag.match(line)
        if m:
            last = int(m.group(1))
            if last in entries:
                dups.append(last)
            entries[last] = m.group(2)
        elif not line.strip():
            continue
        elif last is not None:
            entries[last] += NL + line
    return {k: v.replace(NL, '\n') for k, v in entries.items()}, dups


def short(ids, limit=30):
    s = ', '.join(map(str, ids[:limit]))
    return s + (' ... (+%d)' % (len(ids) - limit) if len(ids) > limit else '')


# ---------------------------------------------------------------- main
def main():
    try:
        sys.stdout.reconfigure(errors='replace')
    except Exception:
        pass
    ap = argparse.ArgumentParser(prog='tl.py')
    ap.add_argument('path')
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument('-e', action='store_true', help='tách text -> lang.txt')
    g.add_argument('-i', action='store_true', help='ghép lang.txt vào game')
    a = ap.parse_args()
    folder = find_data_folder(a.path)

    if a.e:
        ctx = Ctx()
        process(folder, ctx)
        lines = ['[%d] %s' % (i, re.sub(r'\r\n|\r|\n', NL, t)) for i, t in enumerate(ctx.out, 1)]
        with open(LANG_FILE, 'w', encoding='utf-8', newline='\n') as f:
            f.write('\n'.join(lines) + '\n')
        print('Đã tách %d mục -> %s' % (ctx.n, LANG_FILE))
        return

    if not LANG_FILE.is_file():
        sys.exit('Không thấy %s' % LANG_FILE)
    trans, dups = parse_lang(LANG_FILE)
    ctx = Ctx(trans)
    changed = process(folder, ctx)
    extra = sorted(k for k in trans if k < 1 or k > ctx.n)

    for path, data in changed:                       # ghi sau khi mọi thứ đã xử lý xong
        tmp = path.with_name(path.name + '.tmp')
        tmp.write_bytes(data)
        os.replace(tmp, path)

    print('Đã ghép %d/%d mục, sửa %d file.' % (ctx.n - len(ctx.missing), ctx.n, len(changed)))
    if ctx.missing:
        print('CẢNH BÁO: %d mục thiếu bản dịch (giữ nguyên bản gốc): %s' % (len(ctx.missing), short(ctx.missing)))
    if extra:
        print('CẢNH BÁO: %d id không tồn tại trong game (bị bỏ qua): %s' % (len(extra), short(extra)))
    if dups:
        print('CẢNH BÁO: %d id bị trùng trong lang.txt (lấy bản cuối): %s' % (len(dups), short(sorted(set(dups)))))


if __name__ == '__main__':
    main()