#!/usr/bin/env python3
"""Finds what must not go online: open placeholders, test mode, outside files and private addresses."""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
pages = sorted(root.glob("*.html"))
problems = []

for page in pages:
    text = page.read_text(encoding="utf-8")
    seen = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    for found in re.findall(r"\[[^\]\n]{2,80}\]", re.sub(r"<[^>]+>", " ", seen)):
        problems.append(f"{page.name}: still open: {found}")
    for action in re.findall(r'<form[^>]*action="([^"]*)"', seen):
        if not re.match(r"https://[^/]+\.sibforms\.com/serve/", action):
            problems.append(f"{page.name}: the form is in test mode ({action})")
    for tag, url in re.findall(r'<(script|link|img|iframe)\b[^>]*?(?:src|href)="(https?:[^"]+)"', seen):
        if not url.startswith("https://lulapon.com/"):
            problems.append(f"{page.name}: <{tag}> loads {url}")
    for link in re.findall(r'(?:href|src)="([^"#:]+)(?:#[^"]*)?"', seen):
        if not (root / link).exists():
            problems.append(f"{page.name}: {link} doesn't exist")

if (root / "test-answer.html").exists():
    problems.append("test-answer.html: only for test mode, delete it")

for file in root.rglob("*"):
    if ".git" in file.parts or file.suffix not in {".html", ".css", ".js", ".md", ".txt", ".py", ".svg"}:
        continue
    for address in set(re.findall(r"[\w.+-]+@[\w-]+\.[\w.-]*\w", file.read_text(encoding="utf-8"))):
        if not re.search(r"@(lulapon\.com|example\.com|users\.noreply\.github\.com)$", address):
            problems.append(f"{file.relative_to(root)}: address {address}")
    if re.search(r"xkeysib-|xsmtpsib-", file.read_text(encoding="utf-8")) and file.name != "check.py":
        problems.append(f"{file.relative_to(root)}: looks like a Brevo key")

print("\n".join(problems) or "Nothing found: ready to go online.")
sys.exit(bool(problems))
