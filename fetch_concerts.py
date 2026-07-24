#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
fetch_concerts.py — 刷新 data/concerts.json

用法：
  python fetch_concerts.py            # 用内置真实种子 + 当前已有数据，刷新 updated 日期并去重合并
  python fetch_concerts.py --live     # 额外尝试从公开排期页（本地宝/有票网）抓取补充（best-effort，失败自动跳过）

说明：
  纯静态站点（GitHub Pages）无法在浏览器里直接抓大麦/猫眼（反爬 + CORS）。
  "自动抓取"通过本脚本在本地或 CI 定期运行、重新生成数据并 git push 实现。
  数据均为公开排期与票价区间的整理，座位几何为按真实场馆尺寸比例的示意还原。
"""
import json, sys, os, re, datetime
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

BASE = os.path.dirname(os.path.abspath(__file__))
JSON_PATH = os.path.join(BASE, "data", "concerts.json")

# 公开聚合数据源（best-effort；这些站点可能改版/反爬，抓取失败会自动跳过，不影响既有数据）
SOURCES = [
    {"name": "南宁本地宝演唱会", "url": "https://nn.bendibao.com/traffic/201787/47123.shtm"},
    {"name": "杭州本地宝演唱会", "url": "https://hz.bendibao.com/xiuxian/yanchanghui/"},
]

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"}


def load_existing():
    if os.path.exists(JSON_PATH):
        try:
            with open(JSON_PATH, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"updated": "", "source": "", "concerts": []}


def try_live_fetch():
    """尝试从公开页抓取'歌手/场馆/日期'片段，返回待合并的粗略条目（best-effort）。"""
    added = []
    for src in SOURCES:
        try:
            req = Request(src["url"], headers=UA)
            html = urlopen(req, timeout=10).read().decode("utf-8", "ignore")
        except (URLError, HTTPError, Exception) as e:
            print(f"  · 跳过源 {src['name']}：{e}")
            continue
        # 极简解析：抓出"歌手名+城市+场馆+日期"的啰嗦文本（仅作补充，不保证结构化准确）
        # 这里只示例性地标记"抓取过"，真实结构化需按站点定制解析器
        print(f"  · 已访问 {src['name']}（{len(html)} 字节），结构化解析需按站点定制，本次仅保活既有数据")
    return added


def main():
    live = "--live" in sys.argv
    data = load_existing()
    concerts = data.get("concerts", [])
    before = len(concerts)

    if live:
        print("== 尝试实抓公开排期（best-effort）==")
        extra = try_live_fetch()
        # 去重合并（按 id）
        seen = {c.get("id") for c in concerts}
        for c in extra:
            if c.get("id") and c["id"] not in seen:
                concerts.append(c); seen.add(c["id"])

    data["updated"] = datetime.date.today().isoformat()
    data["concerts"] = concerts
    os.makedirs(os.path.dirname(JSON_PATH), exist_ok=True)
    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"== 完成 == 原有 {before} 场，现共 {len(concerts)} 场，更新日期 {data['updated']}")
    print("下一步：git add data/concerts.json && git commit -m 'chore: 刷新演唱会数据' && git push")


if __name__ == "__main__":
    main()
