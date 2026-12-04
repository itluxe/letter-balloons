"""Record every phrase in lang.js with a Microsoft neural voice (edge-tts) and pack them as audio/<lang>.json.

Usage: python gen-audio.py [en uk fr es]     (needs: pip install edge-tts; node)
Clips are cached by voice+text in .clips/, so only changed phrases are re-recorded.
"""
import asyncio, base64, hashlib, json, os, subprocess, sys

import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
RATE = "-10%"


def phrases(lang):
    js = f'require("./lang.js");const l=LB.LANGS["{lang}"];console.log(JSON.stringify({{voice:l.tts,p:LB.phrases("{lang}")}}))'
    return json.loads(subprocess.check_output(["node", "-e", js], cwd=HERE))


async def record(voice, text, path, sem):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=RATE).save(path + ".tmp")
                os.replace(path + ".tmp", path)
                return
            except Exception as e:  # network hiccups: retry
                if attempt == 3:
                    raise RuntimeError(f"{voice}: {text!r}: {e}")
                await asyncio.sleep(2 * (attempt + 1))


async def build(lang):
    data = phrases(lang)
    voice, p = data["voice"], data["p"]
    cache = os.path.join(HERE, ".clips", voice)
    os.makedirs(cache, exist_ok=True)
    sem = asyncio.Semaphore(6)
    paths = {k: os.path.join(cache, hashlib.sha1(f"{RATE}|{t}".encode()).hexdigest() + ".mp3") for k, t in p.items()}
    await asyncio.gather(*(record(voice, p[k], paths[k], sem) for k in p))
    pack = {k: base64.b64encode(open(paths[k], "rb").read()).decode() for k in p}
    os.makedirs(os.path.join(HERE, "audio"), exist_ok=True)
    out = os.path.join(HERE, "audio", f"{lang}.json")
    with open(out, "w") as f:
        json.dump({"voice": voice, "clips": pack}, f, separators=(",", ":"))
    print(f"{lang}: {len(pack)} clips, {os.path.getsize(out) // 1024} KB, voice {voice}")


async def main():
    for lang in sys.argv[1:] or ["en", "uk", "fr", "es"]:
        await build(lang)


asyncio.run(main())
