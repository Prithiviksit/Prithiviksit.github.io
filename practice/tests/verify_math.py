"""Independent arithmetic checks; no use of the JavaScript grading engine."""
import json
import math
from fractions import Fraction
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'courses/corporate-finance'
course = json.loads((root / 'course.json').read_text())
questions = {q['id']: q for u in course['units'] for f in u['lessons'] for q in json.loads((root / f['file']).read_text())['questions']}

compound = (math.sqrt(1.25 * .80) - 1) * 100
assert compound == int(compound)
no_price = 1 / 1.25 - .25
capm = 3 + 2 * (9 - 3)
assert capm == int(capm)
checks = {
    'lec15-compound-round-trip': compound,
    'lec16-no-price': no_price,
    'lec16-replication': 800 * .25 + 200 * no_price,
    'lec18-cost-equity': capm,
    'lec18-alpha': 13.4 - (3 + 1.4 * (9 - 3)),
    'prep1-market-premium': 11 - 3,
    'prep1-capm': 3 + 1.5 * (11 - 3),
    'prep2-mm-equity': 10 + .5 * (10 - 4),
    'prep3-wacc': .5 * 14 + .5 * 8 * (1 - .25),
    'prep3-tax-shield': .20 * 80,
    'lec19-equity-return': 12 + 1 * (12 - 4),
    'lec19-wacc': Fraction(100, 150) * 14 + Fraction(50, 150) * 8,
    'lec19-unlever-beta': 3 / (1 + 2),
    'lec20-annual-shield': .25 * .08 * 100,
    'lec20-levered-value': 360 + .25 * 160,
    'lec20-after-tax-wacc': .5 * 18 + .5 * 8 * (1 - .25),
    'lec20-buyback-price': (480 + .20 * 120) / 12,
    'final-c-q11': 3 + 5.5,
    'final-c-q12': .25 * .4 + .75 * 1.2,
    'final-c-q13': 10 - (14 - 10) / 1,
    'final-c-q14': (12 - 9) / (12 - 5 * .8) * 100,
    'final-c-q15': 150 + .25 * 60,
    'final-c-q26': 180 / (720 / 36),
    'final-c-q27': max(230 - 150 - 60, 0),
    'final-c-q28': .5 * min(300, 120) + .5 * min(20, 120),
    'final-c-q29': (.5 * min(210, 100) + .5 * min(90, 100)) - (.5 * min(160, 100) + .5 * min(40, 100)),
    'final-c-q30': 500 * (4 + .4 - max(4 - 6, 0)),
    'lec23-shares-retired': 120 / (600 / 30),
    'lec23-acquisition-npv': 80 + 25 - 90,
    'lec23-forward-pe': 1 / .2,
    'lec23-lbo-multiple': (360 - 120) / (300 - 180),
    'lec24-proxy-votes': 7 + 48,
    'lec24-poison-pill-price': (12 * 40 + 8 * 20) / (12 + 8),
    'lec24-executive-options': 100000 * (.25 * max(60 - 40, 0) + .75 * max(10 - 40, 0)),
    'lec25-tradeoff-value': 200 + 30 - 10,
    'lec25-creditor-recovery': (50 - 20) / 40 * 100,
    'lec26-fair-loan': .5 * min(200, 100) + .5 * min(20, 100),
    'lec26-owner-net': .5 * max(200 - 100, 0) - (120 - 60),
    'lec26-debt-overhang': .5 * max(180 - 100, 0) - .5 * max(140 - 100, 0) - 30,
    'lec27-swap-rate': (4 + 2) + 7 - (4 + 2),
    'lec27-call-hedge-cost': 90 + 4 - max(90 - 70, 0),
    'lec27-delay-option': .5 * 11 / 1.1,

}
for name, answer in checks.items():
    assert math.isclose(questions[name]['answer'], answer, abs_tol=1e-12), (name, answer)
assert set(checks) == {key for key, q in questions.items() if q['type'] == 'numerical'}
assert math.isclose(100 * 1.25 * .8, 100)
assert (25 - 20) / 2 == 2.5
assert not math.isclose(100 * 1.025**2, 100)
assert math.isclose(1 - .85, .15)
assert math.isclose((.25 + no_price) * 1.25, 1)
assert 800 * 1 + 200 * 0 == 800 and 800 * 0 + 200 * 1 == 200
assert math.isclose(capm - 3, 12)
assert 3 + .5 * 6 == 6 < 10 < 12 == 3 + 1.5 * 6
assert questions['lec18-project-hurdle']['answer'] == 'reject'
assert all(float(v).is_integer() for k, v in checks.items() if k.startswith('prep'))
assert (1 / 3) * 3 + (2 / 3) * 0 == 1
assert 400 - 160 == 240
assert 480 / 12 == 40 and (.20 * 120) / 12 == 2
assert math.isclose((504 - 120) / (12 - 120 / 42), 42)
assert all(float(v).is_integer() for k, v in checks.items() if k.startswith(('lec19-', 'lec20-')))
print(f'Verified all {len(checks)} numeric answers, compounding, replication, CAPM, MM, WACC, beta and tax-shield/buyback arithmetic.')

# Independently check numerical reasoning inside the new conceptual questions.
assert 100 * 1.5 * .5 == 75 and (50 - 50) / 2 == 0
assert .5 * max(300 - 120, 0) > max(180 - 120, 0)  # Q28 equity chooses Hyperdrive.
assert 8 - 11 == -3 and 95 - 75 == 20
assert math.isclose(3 + (300/400*.6 + 100/400*1.4)*5, 7)
assert 70 + 20 - 80 == 10
price = 480 / 24
remaining_shares = 24 - 120 / price
eps = (48 - .04 * 120) / remaining_shares
assert math.isclose(eps, 2.4) and round(price / eps, 2) == 8.33
assert 200 + 65 - 50 == 215
assert (1000 - 200) / 50 + 200 / 50 == 20
assert (1000 - 200) / (50 - 200 / (1000/50)) == 20
projects = [( .9,180,120),(.6,260,40),(.3,450,20),(.1,1000,0)]
equity = [p*max(up-100,0)+(1-p)*max(down-100,0) for p,up,down in projects]
creditors = [p*min(up,100)+(1-p)*min(down,100) for p,up,down in projects]
assert equity.index(max(equity)) == 2 and creditors[2] == 44
assert max(140-180,0) == 0 and 6 + 46 == 52
assert (500-100)/25 + 100/25 == 20
assert .5 * max(200-100,0) == 50 > 30 == 130-100
assert .5 * (200+20) - 120 == -10 and 130-120 == 10
assert .5 * max(180-30-100,0) == 25 > 20 == .5 * max(140-100,0)
assert min(80,30) == 30 and 40 - 30 == 10
assert max(3,5) == 5 and max(12,5) == 12
print('Verified Mock Final C and Lectures 23–27 conceptual arithmetic, including all four project choices and their creditor payoffs.')
