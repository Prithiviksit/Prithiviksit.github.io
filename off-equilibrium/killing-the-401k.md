---
layout: fun-article
title: "How a 1% Wealth Tax Can Kill the 401(k) Entirely"
description: "How a 1% annual tax on retirement accounts could change where workers save and how employers pay them."
group: Retirement policy
section_name: Off Equilibrium
section_url: /off-equilibrium/
subtitle: "A worker can stop contributing years before a single dollar leaves the account."
lead: "Suppose you are 35 and have 100,000 dollars in your 401(k). Would you take the money out? Would you put another dollar in?"
permalink: /off-equilibrium/killing-the-401k.html
date: 2026-12-30T20:00:00-07:00
published: true
unlisted: true
---

## A 1% tax on retirement balances

Matt Bruenig, [criticizing Jessica Riedl](https://www.peoplespolicyproject.org/2026/12/28/jessica-riedl-is-a-hack/) for going after Social Security while older Americans sit on large tax-favored retirement balances, floats an annual tax on 401(k) and IRA balances.
On the 34.22 trillion dollars he counts, 0.1% raises 34.22 billion a year and 1% raises 342.2 billion.
The multiplication is right.
The question is how much money would still be there to tax.

Assume the rules are known before the tax takes effect.
I get three decisions: where the next paycheck goes, what to do with money already saved, and eventually what compensation package to negotiate.
Start with the first two; the compensation package comes back at the end, once we know who holds the money.

## Would you put another dollar in?

Start with no employer contribution.
Same index fund, traditional 401(k) or brokerage account.
Take 100,000 dollars of pretax savings — a round number; read it as many small contributions scaled up, since nobody defers that much salary in one year.
Baseline assumptions:

| Assumption | Value |
|:---|---:|
| Annual investment return | 10% |
| Return in the taxed 401(k) | 9% |
| Income tax rate today and at withdrawal | 20% |
| Tax on capital gains when you sell | 15% |
| Years until you spend the money | 30 |

In the brokerage account you invest 80,000 after income tax and pay capital gains tax on the gain when you sell.
In the 401(k) you invest the full 100,000 and pay income tax on everything you take out.
Discounting all three outcomes at 10%, in today's dollars:

| Where you save | After-tax value today |
|:---|---:|
| Traditional 401(k) under current rules | 80,000 |
| Brokerage account | 68,688 |
| Traditional 401(k) with the annual tax | 60,828 |

The first row looks like a puzzle: where did the benefit of postponing a 20% tax for 30 years go?
There isn't one.
The government owns one fifth of every share in your 401(k), lets you invest its share for 30 years, then takes back its share **including everything that share earned**.
You end up exactly where paying upfront and investing 80,000 tax-free would have put you.

So the whole advantage over the brokerage account is avoiding capital gains tax.
That is worth 11,312 dollars here.
The annual tax — the levy, from here on — costs 19,172.
The next dollar goes in the brokerage account.

## Why the levy eventually wins

The same comparison in general.
Let $$B$$ be the pretax amount, $$T$$ the years until you spend it, $$r$$ the annual return, and $$\tau_g$$ the capital gains rate.
Per dollar invested in a brokerage account, the fraction you keep in present value is

$$
A(T)=1-\tau_g+\frac{\tau_g}{(1+r)^T}.
$$

The rate $$\tau_g$$ applies only to the profit.
Equivalently: pay $$\tau_g$$ on the entire sale, then get $$\tau_g$$ refunded for the original dollar.
The first term is what you keep from the sale; the last is the refund in today's dollars.

Write $$\tau_0$$ for today's income tax rate, $$\tau_T$$ for the rate at withdrawal, and $$\lambda$$ for the annual levy on the opening balance.

$$
\begin{aligned}
V_{\rm brokerage}&=B(1-\tau_0)A(T),\\
V_{\rm 401(k)}&=B(1-\tau_T)q^T,\\
q&=\frac{1+r-\lambda}{1+r}.
\end{aligned}
$$

$$1-\tau_0$$ is what is left of today's paycheck after income tax; $$1-\tau_T$$ is what you keep of the eventual withdrawal.
At a 10% return and a 1% levy, a dollar grows to 1.09 instead of 1.10, and $$q$$ is the ratio.
After 30 years $$q^{30}$$ is about 0.76: almost a quarter of the accumulated wealth, gone.

The asymmetry is the whole story.
In present value the capital gains tax can take at most $$\tau_g$$ times what you invested outside the plan — a one-time haircut with a ceiling.
The wealth tax takes another bite every year, and for any positive levy below the gross return, $$q^T$$ goes to zero as $$T$$ grows.
Give it enough time and even a small annual tax wipes out the advantage of contributing with no employer money behind it.
At 1% and 30 years, we are already well past that point.

## Would you take the old money out?

Different question, different answer.
The 100,000 dollars is already in the 401(k).
At 35, cashing out — if the plan even lets you — ordinarily means income tax plus the additional 10% early withdrawal tax, leaving 70,000 to invest.

| Years until you spend the money | Leave it in the taxed 401(k) | Move it without penalty | Move it with penalty |
|---:|---:|---:|---:|
| 5 | 76,429 | 75,451 | 66,020 |
| 10 | 73,018 | 72,627 | 63,548 |
| 12 | 71,696 | 71,824 | 62,846 |
| 20 | 66,645 | 69,784 | 61,061 |
| 30 | 60,828 | 68,688 | 60,102 |
| 40 | 55,519 | 68,265 | 59,732 |

After-tax values in today's dollars, each column following one strategy to the spending date.

At 35, spending at 65, I leave the old money where it is: paying the penalty costs 726 dollars more than staying.
And I stop contributing immediately.
Both decisions are correct; they are answers to different questions.

At 60 it gets more interesting.
Money earmarked for spending at 65 stays in the 401(k); money earmarked for 80 moves to the brokerage account.
**The same retiree has both a five-year and a twenty-year horizon**, and the levy treats those dollars completely differently.

Back to the 35-year-old baseline: moving first wins in year 12 without the penalty, year 32 with it.
The table holds each strategy fixed; waiting a few years and reconsidering is often better still.
[Plan rules can restrict access](https://www.irs.gov/retirement-plans/plan-participant-employee/401k-resource-guide-plan-participants-general-distribution-rules), the additional tax generally ends at 59½, and a large withdrawal can push you into a higher bracket — so the exit, when it comes, may be gradual.

## When should you get out?

Withdrawal timing is itself a choice.
Cash out after $$s$$ years, reinvest, spend at year $$T$$:

$$
V(s)=B\,q^s(1-\tau_s-p_s)A(T-s).
$$

Left to right: start with $$B$$; pay the levy for $$s$$ years, leaving $$Bq^s$$ in today's dollars; subtract income tax $$\tau_s$$ and any penalty $$p_s$$, both on the pretax distribution; invest the rest outside for $$T-s$$ years, where only post-transfer gains are taxable.
$$s=0$$ is cashing out today, $$s=T$$ is staying to the end.
Pick the permitted date with the largest value.
Often that means waiting for the penalty to expire and leaving immediately after.

## Try it with your own numbers

The calculator uses the amount twice: first as pretax pay you are deciding where to invest, then as money already in the 401(k).
The two decisions can go in opposite directions, and usually do.
Move the horizon marker and watch the answer flip.
The match slider and the Employer tab preview the employer argument below; for now, the first two tabs are the two decisions above.

<style>
#levy{font:14px/1.4 system-ui,sans-serif;color:#213c38;border:1px solid #d6dad3;border-radius:14px;background:white;padding:clamp(12px,2vw,20px);font-variant-numeric:tabular-nums;margin:20px 0}
#levy *{box-sizing:border-box;min-width:0}
#levy button,#levy input{font:inherit;color:inherit;accent-color:#126c60}
#levy button{border:0;background:transparent;cursor:pointer;padding:7px;border-radius:6px;font-weight:600}
#levy button[aria-pressed=true]{background:#19594f;color:white}
#levy :focus-visible{outline:2px solid #be611e;outline-offset:2px}
#levy .bar,#levy label{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap}
#levy input[type=number]{width:7em;font-size:16px;border:1px solid #bccbc7;border-radius:5px;padding:3px 5px;background:white}
#levy input:invalid{border-color:#c15226}
#levy .fields{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 18px;margin:10px 0}
#levy .fields label{font-size:13px}
#levy input[type=range]{margin:0;width:100%;height:18px;cursor:pointer}
#levy output{font-weight:700}
#levy details{border:none;background:transparent;padding:0;margin:6px 0;font:inherit}
#levy summary{cursor:pointer;color:#41605b;font:inherit;padding:4px 0}
#levy .opts label{display:grid;grid-template-columns:1fr auto;gap:3px}
#levy .opts input[type=number]{width:5em}
#levy .tabs{display:flex;gap:3px;border-top:1px solid #dde4df;padding-top:9px;margin-top:7px}
#levy .tabs button{flex:1}
#levy .result{margin:9px 0;background:#eef5f1;border-radius:7px;padding:9px 11px;font-size:15px;font-weight:600}
#levy svg{width:100%;display:block;touch-action:pan-y;cursor:crosshair}
#levy .key{display:flex;gap:4px 14px;flex-wrap:wrap;font-size:13px;justify-content:center}
#levy .key i{display:inline-block;width:16px;vertical-align:middle;margin-right:5px}
#levy .note401{color:#526560;font-size:12px;margin-top:6px}
@media(max-width:650px){#levy .fields{grid-template-columns:1fr 1fr;gap:6px 12px}#levy .tabs button{font-size:12px;padding:7px 2px}#levy .opts{grid-template-columns:1fr}#levy label{font-size:13px}#levy .bar{font-size:13px}}
</style>
<div id="levy" class="mathjax_ignore">
<div class="bar"><label>Pretax amount (USD) <input id="amount401" type="number" min="1" max="1000000000" step="any" value="100000" required></label><button type="button" id="reset401">Reset ↺</button></div>
<div class="fields" id="sliders401"></div>
<details><summary>Tax rates, return and withdrawal rules</summary>
<div class="fields opts" id="opts401"></div>
<label style="justify-content:flex-start"><input type="checkbox" id="lock401"> Block withdrawals before 59½</label>
<div class="note401">Federal defaults for ordinary wages below the Social Security cap and long-term gains. Use 1.45% per side above the cap, excluding Additional Medicare Tax. The usual long-term gains rates are 0%, 15% and 20%. Enter your own rates if different.</div>
</details>
<div class="tabs" role="group" aria-label="Choose a comparison">
<button type="button">New savings</button><button type="button">Withdrawals</button><button type="button">Tax benefit</button><button type="button">Employer</button>
</div>
<div class="result" aria-live="polite"></div>
<div id="plot401"></div>
<div class="key"></div>
<div class="note401" id="caption401"></div>
<noscript>Enable JavaScript to use the calculator. The examples above show the baseline.</noscript>
</div>
<script data-cfasync="false">
(function(){
const el=document.getElementById('levy'), get=s=>el.querySelector(s), buttons=Array.from(el.querySelectorAll('.tabs button'));
const controls={},plot=get('#plot401'),answer=get('.result'),key=get('.key'),caption=get('#caption401');
let tab=0,scale;
const fields=[
 ['age','Age',35,18,90,1],['years','Years invested',30,1,50,1],
 ['levy','Annual levy',1,0,3,.05],['now','Income tax now',20,0,55,1],
 ['later','Tax at spending',20,0,55,1],['match','Match',0,0,150,5],
 ['gain','Capital gains tax (%)',15,0,60],['fica','Payroll tax per side (%)',7.65,0,25],
 ['ret','Annual return (%)',10,0,30],['pen','Early penalty (%)',10,0,30]];
fields.forEach(([id,name,val,min,max,step],j)=>{
 const label=document.createElement('label'),input=document.createElement('input');
 label.textContent=name;
 Object.assign(input,{type:step?'range':'number',min,max,step:step||'any',defaultValue:val,value:val,required:!step});
 input.setAttribute('aria-label',name);
 if(step)label.append(document.createElement('output'));
 label.append(input);get(step?'#sliders401':'#opts401').append(label);controls[id]=input;
});
const fmt=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:Math.abs(n)<100?2:0}).format(n);
const tick=n=>new Intl.NumberFormat('en-US',{notation:'compact',maximumSignificantDigits:3}).format(n);
const colors=['#087466','#bc501f','#4758a3'],dash=['','6 3','2 3'];
function draw(){
 const v={};
 fields.forEach(([id],j)=>{
  const c=controls[id];v[id]=c.valueAsNumber/(j<2?1:100);
  if(j<6)c.previousElementSibling.value=c.value+(j<2?'':'%');
 });
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tab)));
 const B=get('#amount401').valueAsNumber,locked=get('#lock401').checked;
 if(el.querySelector('input:invalid')){answer.textContent='Enter a valid amount and rates in the indicated ranges.';key.textContent=plot.textContent=caption.textContent='';scale=null;return;}
 const {age,years,levy:w,now:t,later:u,match:m,gain:g,fica:f,ret:r,pen:p}=v;
 const q=(1+r-w)/(1+r), A=n=>1-g+g/(1+r)**n;
 function calc(T){
  const broker=B*(1-t)*A(T),pay=100*(1-t-f)/(1+f)*A(T);
  const first=locked?Math.max(0,60-age):0;
  if(T<first)return {lines:[[broker,null],[null,null,null],[null,null,null],[pay,null]][tab],msg:'The plan is locked at this horizon. Try age 60 or later.'};
  const value=s=>B*q**s*(1-(s===T?u:t)-(age+s<59.5?p:0))*A(T-s);
  let exit=T;
  for(let s=T-1;s>=Math.max(first,1);s--)if(value(s)>value(exit)+1e-8)exit=s;
  const deposit=value(exit),matched=deposit*(1+m),hold=value(T),cash=first?null:value(0);
  const best=cash!==null&&cash>deposit+1e-8?0:exit;
  const plain=B*(1-u-(age+T<59.5?p:0)),cost=plain-hold,benefit=plain-broker;
  const when=s=>s===T?'hold until age '+(age+T):s===0?'withdraw now':'withdraw at age '+(age+s);
  const win=(diff,x,y)=>Math.abs(diff)<.005?'Tie to the cent.':(diff>0?x:y)+' wins by '+fmt(Math.abs(diff))+'.';
  return [
   {lines:[broker,matched],msg:win(matched-broker,'401(k)','Brokerage')+' Best plan exit: '+when(exit)+'.'},
   {lines:[hold,cash,value(best)],msg:'Best exit: '+when(best)+'. '+(best===T?'No earlier exit pays more.':'Gain over holding: '+fmt(value(best)-hold)+'.')},
   {lines:[benefit,cost,benefit-cost],msg:'Net 401(k) advantage: '+fmt(benefit-cost)+' if held to age '+(age+T)+'.'},
   {lines:[pay,deposit*100/B],msg:win(deposit*100/B-pay,'Plan deposit','Salary')+' Per 100 dollars of employer cost.'}
  ][tab];
 }
 const names=[['Brokerage','401(k) incl. match'],['Hold','Exit now','Best exit'],['Benefit before levy','Levy cost','Net benefit'],['Salary','Plan deposit']][tab];
 const data=Array.from({length:50},(_,i)=>calc(i+1)),current=data[years-1];
 answer.textContent=years+' yr · '+current.msg;
 key.innerHTML=names.map((n,j)=>'<span><i style="border-top:3px '+['solid','dashed','dotted'][j]+' '+colors[j]+'"></i>'+n+' <b>'+(current.lines[j]===null?'Locked':fmt(current.lines[j]))+'</b></span>').join('');
 caption.textContent=['The match applies to new money only. New deposits stay at least one year.','The best exit checks every permitted year. Lines coincide when strategies tie.','No match. The net benefit subtracts the levy cost from the original tax advantage.','The employer can pay salary or contribute unconditionally. Both use the same budget.'][tab]+' Tap the plot or move Years invested. '+(age<60?'Spending before age 60 incurs the selected penalty.':'');
 const W=Math.max(270,plot.clientWidth),H=W<500?191:202,L=54,R=W-16,top=21,bt=H-33;
 const vals=data.flatMap(d=>d.lines).filter(n=>n!==null);
 let lo=Math.min(...vals),hi=Math.max(...vals);
 if(tab===2){lo=Math.min(lo,0);hi=Math.max(hi,0);}
 const pad=Math.max(0.01,(hi-lo)*.1,Math.abs(hi)*.01);lo-=pad;hi+=pad;
 const x=i=>L+(i-1)*(R-L)/49,y=n=>bt-(bt-top)*(n-lo)/(hi-lo);
 scale={L,R,W};
 let svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Present value in dollars by years invested. '+current.msg+'"><g font-size="11" fill="#415c55"><text x="1" y="11">Present value (USD)</text>';
 for(let j=0;j<=4;j++){
  const z=lo+(hi-lo)*j/4;
  svg+='<path d="M'+L+' '+y(z)+'H'+R+'" stroke="#dbe3df"/><text text-anchor="end" x="'+(L-6)+'" y="'+(y(z)+4)+'">'+tick(z)+'</text>';
 }
 if(lo<0&&hi>0)svg+='<path d="M'+L+' '+y(0)+'H'+R+'" stroke="#70867e"/>';
 for(const t of [1,10,20,30,40,50])svg+='<text x="'+x(t)+'" y="'+(bt+14)+'" text-anchor="middle">'+t+'</text>';
 svg+='<text x="'+((L+R)/2)+'" y="'+(H-3)+'" text-anchor="middle">Years invested</text></g><path d="M'+x(years)+' '+top+'V'+bt+'" stroke="#45483f" stroke-dasharray="3 2"/>';
 names.forEach((n,j)=>{
  let path='',move=true;
  data.forEach((d,k)=>{const z=d.lines[j];if(z===null){move=true;return;}path+=(move?'M':'L')+x(k+1)+' '+y(z);move=false;});
  if(path)svg+='<path d="'+path+'" fill="none" stroke="'+colors[j]+'" stroke-width="2.4" stroke-dasharray="'+dash[j]+'"/>';
  if(current.lines[j]!==null)svg+='<circle cx="'+x(years)+'" cy="'+y(current.lines[j])+'" r="'+(4.5-j)+'" fill="'+colors[j]+'" stroke="white"/>';
 });
 plot.innerHTML=svg+'</svg>';
}
buttons.forEach((b,j)=>b.onclick=()=>{tab=j;draw();});
get('#reset401').onclick=()=>{fields.forEach(([id,,v])=>controls[id].value=v);get('#amount401').value=100000;get('#lock401').checked=false;tab=0;draw();};
plot.onclick=e=>{if(!scale)return;const pos=e.clientX-plot.getBoundingClientRect().left;controls.years.value=Math.round(1+49*(pos-scale.L)/(scale.R-scale.L));draw();};
el.addEventListener('input',draw);window.addEventListener('resize',draw);draw();
})();
</script>

All four plots show after-tax values in today's dollars.
The calculator checks a single full withdrawal at each annual date, assumes immediate vesting (any match is yours at once), uses your current tax rate before the spending date and your final rate at that date, applies the penalty before 59½, and ignores mandatory distributions and special exemptions.
You can enter your own [long-term capital gains rate](https://www.irs.gov/taxtopics/tc409) and [payroll tax rate](https://www.irs.gov/taxtopics/tc751) under tax rates.

## Who holds the money?

So much for one worker. How many workers are in each position, and how much money sits with them?
The Federal Reserve's [2022 Survey of Consumer Finances (SCF)](https://www.federalreserve.gov/econres/scf_2022.htm) identifies workers with a positive 401(k) balance at their current employer: about 50 million people holding 7.4 trillion dollars.
Narrower than Bruenig's base, which includes IRAs.
Assume everyone spends at 65 and apply the baseline assumptions:

| Age | Share of holders | Share of balances | Next dollar | Existing balance |
|:---|---:|---:|:---|:---|
| 33 or younger | 21.6% | 3.5% | Brokerage | Moving wins even with the penalty, if allowed |
| 34–53 | 52.0% | 46.4% | Brokerage | Leave it in |
| 54–59 | 13.4% | 23.6% | 401(k) | Leave it in |
| 60–64 | 9.5% | 18.6% | 401(k) | Leave it in |
| 65 or older | 3.6% | 7.9% | No time left in this example | Spend as assumed |

The group most willing to leave holds almost none of the money.
The big group, 34 to 53, leaves its balances alone and redirects the next paycheck.
New deposits can collapse while the stock of existing assets barely moves — which is exactly the pattern that makes first-year revenue look good and tenth-year revenue look nothing like it.

## What if your tax rate falls in retirement?

Equal tax rates did real work above.
Avoid 32% today, pay 22% in retirement, and the 401(k) has a second advantage, on top of avoiding capital gains tax.
How much of the money sits in that position?
The same balances by age and approximate current federal bracket, each cell a percentage of **all** 401(k) dollars in the sample:

| Age | 12% or less | 22% | 24% | 32% or more |
|:---|---:|---:|---:|---:|
| 33 or younger | 0.6% | 0.8% | 1.5% | 0.6% |
| 34–53 | 3.2% | 14.2% | 12.3% | 16.7% |
| 54–59 | 1.6% | 4.5% | 7.4% | 10.1% |
| 60–64 | 1.1% | 4.4% | 6.0% | 7.1% |
| 65 or older | 0.7% | 0.9% | 0.4% | 5.9% |
| **All ages** | **7.2%** | **24.8%** | **27.7%** | **40.4%** |

Two fifths of the money is in the top group.
Their withdrawal rate is unknowable, so vary it, and the spending age with it.

**Share of holders for whom the next dollar goes further in a brokerage account**

| Income tax rate at withdrawal | Spend at 65 | Spend at 75 |
|:---|---:|---:|
| Same as today | 73.5% | 94.6% |
| 5 percentage points lower | 46.2% | 71.3% |
| 10 percentage points lower | 25.7% | 51.3% |

Read the first number carefully.
73.5% of holders preferring the brokerage account for the next dollar does not mean 73.5% of contributions vanish.
That depends on how much each worker contributes and how strongly they respond to the return difference, neither of which the survey tells us.

## How much could the government collect?

Add the survey's regular and rollover IRAs to the current-job 401(k)s: 17.60 trillion dollars, 7.38 trillion of it in 401(k)s.
At 1%, year one brings in 176 billion if nobody moves.

Now let people move.
Announce the tax before the first assessment; each owner compares every annual withdrawal date, today included.
If cashing out today wins, that balance leaves the base.
If waiting wins, the government collects 1% of the opening balance this year, even from someone leaving next year.

| Assumed spending age | Balance leaving immediately | First-year levy in survey | Scaled to Bruenig's base |
|:---|---:|---:|---:|
| No withdrawals | 0% | 176 billion | 342 billion |
| 65 | 1.9% | 173 billion | 336 billion |
| 75 | 23.8% | 134 billion | 261 billion |
| 85 | 51.2% | 86 billion | 167 billion |

The spending age matters because it sets how many levies exit avoids.
A 62-year-old spending at 65 dodges three by leaving; spending at 75 dodges thirteen, penalty-free.
In the spend-at-75 case about 4.20 trillion leaves at once.
Block under-60s from cashing out a current-job 401(k) while leaving IRAs accessible and the survey estimate rises from 134 to **146 billion** — about **284 billion** on Bruenig's base.

The last column applies the survey's exit shares to 34.22 trillion, which assumes the accounts missing from my sample — old employer plans, separately reported Roth IRAs — behave like the ones I see.
Treat these as scenarios.
A large one-time distribution also shoves the owner into a higher bracket, which the calculation ignores, so if anything exit is overstated.

These are gross receipts from the levy alone.
Accelerated withdrawals pull future income tax forward; fewer new contributions shrink the base later.
Multiplying year one by ten does not score a decade of this policy.

And so far I have ignored the first thing you checked when you signed up for your plan.

## Surely you would take the match?

Yes.
Fifty cents per dollar is fifty cents.
In the baseline, every worker in the sample with a positive horizon comes out ahead on a fully vested matched dollar.
And this is the normal arrangement: in [Vanguard's 2024 data](https://workplace.vanguard.com/content/dam/inst/iig-transformation/insights/pdf/2025/has/2025_How_America_Saves.pdf), 96% of participants were in plans offering a match, most commonly 50 cents per dollar on the first 6% of salary.

The question is why the employer keeps offering it.

I earn 100,000, contribute 6,000, my employer adds 3,000.
Renegotiate: the employer spends exactly what it spent before.
What do I ask for?

One wrinkle makes this interesting.
[Employer retirement contributions escape payroll taxes](https://www.irs.gov/retirement-plans/retirement-plan-faqs-regarding-contributions-are-retirement-plan-contributions-subject-to-withholding-for-fica-medicare-or-federal-income-tax); salary does not, even salary I route into the 401(k).
At a [7.65% employer rate](https://www.irs.gov/taxtopics/tc751), the employer's 3,000 buys only 2,787 dollars of extra salary, before my own taxes.

Or the employer puts the 3,000 into my account **without requiring my 6,000**.
Three deals, 30 years, today's dollars, other compensation held fixed:

| What my employer does | What I do with my 6,000 | After-tax value |
|:---|:---|---:|
| Matches half | Put it in the 401(k) | 5,475 |
| Replaces the match with salary | Invest after-tax pay outside | 5,852 |
| Contributes unconditionally | Invest after-tax pay outside | 5,946 |

Per dollar of employer budget, with both sides paying payroll tax at rate $$\tau_p$$:

$$
\begin{aligned}
V_{\rm salary}&=\frac{1-\tau_0-\tau_p}{1+\tau_p}A(T),\\
V_{\rm employer\ deposit}&=(1-\tau_T)q^T.
\end{aligned}
$$

The $$1+\tau_p$$ is the employer's payroll tax; the numerator is what survives my income and payroll taxes to be invested outside.
The deposit dodges both payroll taxes and eats the levy instead.
Above the Social Security wage cap — where the Social Security part of payroll tax no longer applies to extra salary — most of that payroll advantage evaporates.

Match versus unconditional deposit needs almost no arithmetic.
The employer's 3,000 lands in the same place either way.
The only difference is whether I must park my own 6,000 in an account I would rather avoid.
Under a 1% levy, that requirement is a tax on claiming the match, and I would pay to be rid of it.

Redo it above the wage cap, same 3,000 budget: with only Medicare tax on the extra salary, the cash deal is worth 6,116, against 5,946 for the unconditional deposit, and wins outright.
For high earners, the employer's best move is to stop contributing to the plan at all and hand over salary.

Employers design plans for many workers at once, and a match does things this comparison leaves out: it pulls in participants, and [plan rules](https://www.irs.gov/publications/p560) give firms reasons to care who participates.
An unconditional contribution to everyone eligible also costs more than a match some workers never claim.
The comparison holds cost fixed for one worker taking the full match — which is the right comparison for that worker's negotiation, and an incomplete one for the firm's plan design.

## What would disappear first?

I started out asking whether I would cash out my 401(k).
I ended up asking what will be on the benefits page of my next job offer.

Year one, a 1% levy collects a lot.
The old balances are large and most owners should leave them alone.
The problem is replacement: who puts new money in as retirees spend the old money down?

My guess at the sequence: first the contribution above the match goes.
Then the requirement to contribute in order to get the match.
Then, for some workers — the ones above the wage cap, where cash already wins — the employer contribution itself.

When cash beats even an unconditional deposit and workers prefer to save outside, nobody is left putting money in.
That is how the 401(k) disappears entirely at some workplaces.
The same numbers say it survives at others, which is why the title says *can*.

## What if people don't notice?

Bruenig's version collects the tax from custodians, who pass it through as a management fee.
“Most people probably wouldn't even notice.”
Everything above assumes the opposite: people notice, calculate, and move.

Two problems with counting on inattention.
First, the margin that matters is not millions of account holders reading fee disclosures.
It is one benefits manager redesigning a plan, changing compensation for thousands of workers at a stroke.
Second, take the 35-year-old from the start of this post.
The levy on that existing balance costs 19,172 dollars in today's money whether you notice or not.
A tax whose selling point is that the people paying it don't understand what it costs them is not obviously a good tax.

---

**A note on the numbers.**
I used both partners' current-job plans coded as 401(k)s in the full public SCF, summed positive balances by owner, and averaged over the five survey imputations using the family weights.
Brackets are approximated from 2021 household income, the standard deduction and the [2021 federal schedules](https://www.irs.gov/pub/irs-prior/f1040es--2021.pdf), treating joint filers as married and everyone else as single; this can overstate brackets, particularly for households with multiple tax returns or large deductions.
For the rate-cut exercises I used 12% for the bottom group and 32%, 35% or 37% at the top, set remaining years to zero for anyone past the assumed spending age, and counted only strict preferences for the brokerage account.
Percentages may differ slightly from sums of rounded cells.

For the revenue exercise I add each partner's regular and rollover IRA balances, use a common 20% income tax rate and 15% capital gains rate, and give owners at or beyond the target age one year until spending.
Standard 10% penalty before 59½, annual decisions at integer ages, no required minimum distributions, all balances treated as traditional, the levy modeled as a one-percentage-point return reduction, no state taxes, interim dividends, trading, or changes in future Social Security benefits.
In the restricted-access case, current-plan exit starts at 60.
Taxable dividends along the way would make the brokerage account worse than shown; the 10% return is an illustration, and the annual tax is a thought experiment.
