"""Optional authoring audit against the instructor's local Mock Final C TeX.

Usage: python3 tests/verify_mock_final.py /path/to/Mock_Final_C_2026.tex
The source document is not bundled or needed by the static app or normal tests.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

source = Path(sys.argv[1])
source_text = source.read_text()
root = Path(__file__).resolve().parents[1] / 'courses/corporate-finance'
questions = [q for i in range(1, 8) for q in json.loads((root / f'final-exam-prep-{i}.json').read_text())['questions']]

def plain(text, tex=False):
    text = text.replace(r"Padm\'e", 'Padmé').replace(r'\$', 'CURRENCYSIGN')
    if tex: text = text.replace('$', '')
    text = text.replace('CURRENCYSIGN', '$')
    text = text.replace(r'\(', '').replace(r'\)', '').replace(r'\%', '%').replace('{,}', ',')
    text = re.sub(r'\\textbf\{([^{}]*)\}', r'\1', text)
    return re.sub(r'\s+', ' ', text).strip()

blocks = re.split(r'% Q\d+:[^\n]+\n', source_text)[1:]
assert len(blocks) == len(questions) == 42
for n, (body, q) in enumerate(zip(blocks, questions), 1):
    body = body.removeprefix(r'\question \begin{minipage}[t]{\linewidth}').strip()
    solution = re.search(r'\\begin\{solution\}(.*?)\\end\{solution\}', body, re.S)[1]
    assert plain(q['detail']) == plain(solution, True), (n, 'solution changed')
    prompt = re.split(r'\\begin\{choices\}|\\medskip', body)[0].strip()
    prompt = re.sub(r'^\\textbf\{[^}]*\}\s*', '', prompt)
    prompt = re.sub(r'\\begin\{center\}.*?\\end\{center\}', '', prompt, flags=re.S)
    assert plain(q['context'] + ' ' + q['prompt']) == plain(prompt, True), (n, 'question changed')
    if q['type'] == 'numerical':
        expected = float(re.search(r'\\fillin\[([^]]+)\]', body)[1].replace(',', ''))
        assert q['answer'] == expected, (n, 'number changed')
    else:
        choices = re.search(r'\\begin\{choices\}(.*?)\\end\{choices\}', body, re.S)[1]
        originals = re.findall(r'\\(CorrectChoice|choice)\s+(.*?)(?=\\(?:CorrectChoice|choice)|\Z)', choices, re.S)
        assert len(q['options']) == len(originals), (n, 'choice missing')
        for i, ((kind, text), option) in enumerate(zip(originals, q['options'])):
            assert plain(option['text']) == plain(text, True), (n, i, 'choice changed')
            if kind == 'CorrectChoice':
                assert q['answer'] == option['id'], (n, 'correct choice changed')
    if n == 40:
        table = re.search(r'\\begin\{tabular\}\{[^}]*\}(.*?)\\end\{tabular\}', body, re.S)[1]
        rows = [[plain(c, True) for c in line.replace(r'\\', '').split('&')] for line in table.splitlines() if '&' in line]
        assert q['table']['rows'] == rows[1:]
print('Verified all 42 prompts, choices, answers, full solutions, and the four-project table against Mock Final C.')
print('Source SHA-256:', hashlib.sha256(source.read_bytes()).hexdigest())
