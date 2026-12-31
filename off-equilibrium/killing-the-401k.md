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

## Where the 342 billion comes from

I came across an interesting suggestion near the end of [Matt Bruenig’s criticism of Jessica Riedl](https://www.peoplespolicyproject.org/2026/12/28/jessica-riedl-is-a-hack/).
Riedl was concerned about how much wealth older Americans hold.
Why, Bruenig asked, go after Social Security when so much of that wealth sits in tax-favored retirement accounts?

Bruenig considered two possible annual taxes on 401(k) and IRA balances.
On the 34.22 trillion dollars he counted, a 0.1% tax would raise 34.22 billion dollars a year.
A 1% tax would raise 342.2 billion.
That multiplication is easy.
What I want to know is how much money would still be there to tax.

Suppose everyone knows the rules before the tax takes effect.
I can change where I put my next paycheck, decide what to do with the money I have already saved, and eventually negotiate a different compensation package with my employer.
Let's take those decisions one at a time.

## Would you put another dollar in?

For now, suppose your employer contributes nothing.
You can buy the same index fund in a traditional 401(k) or in an ordinary brokerage account.
Which account should you use?

Start with 100,000 dollars of pretax savings.
I'm using a round number to make the comparison easy.
You can think of it as many small contributions scaled up to the same amount, since you can't ordinarily defer that much salary into a 401(k) in a single year.

| Assumption | Value |
|:---|---:|
| Annual investment return | 10% |
| Return in the taxed 401(k) | 9% |
| Income tax rate today and at withdrawal | 20% |
| Tax on capital gains when you sell | 15% |
| Years until you spend the money | 30 |

In the brokerage account you start with 80,000 dollars after income tax.
You pay capital gains tax only on the gain when you sell.
In the 401(k) you start with the full 100,000 and pay income tax on everything you take out.

Here is what you get, in today's dollars.
I discount all three outcomes at the same 10% so we can see how much of our original savings survives each tax treatment.

| Where you save | After-tax value today |
|:---|---:|
| Traditional 401(k) under current rules | 80,000 |
| Brokerage account | 68,688 |
| Traditional 401(k) with the annual tax | 60,828 |

There is a small puzzle in the first row.
What happened to the benefit of postponing a 20% income tax for 30 years?

Imagine the government owns one fifth of every share in your 401(k).
It lets you invest its share for 30 years, then takes back its share **including everything that share earned**.
You end up with precisely what you would have had if you had paid the income tax upfront and invested the remaining 80,000 dollars tax-free.

The advantage over the brokerage account is that you avoid the capital gains tax.
That saves you 11,312 dollars.
The proposed annual tax costs you 19,172.

I'd put the next dollar in the brokerage account.

## Where does the tax advantage come from?

Here is the calculation if you want to try it with your own numbers.
Let $$B$$ be the pretax amount, $$T$$ the number of years until you spend it, and $$r$$ the annual return.
For each dollar invested in a brokerage account, the fraction you keep in present value is

$$
A(T)=1-g+\frac{g}{(1+r)^T}.
$$

Why the last term?
You pay the capital gains tax rate $$g$$ only on the profit.
Imagine paying it on the entire sale and then getting a refund of $$g$$ dollars for the original dollar you invested.
The first term is what you keep from the sale, and the last term is the value today of that refund.

Now compare the two accounts.

$$
\begin{aligned}
V_{\rm brokerage}&=B(1-\tau_0)A(T),\\
V_{\rm 401(k)}&=B(1-\tau_T)q^T,\\
q&=\frac{1+r-w}{1+r}.
\end{aligned}
$$

- $$1-\tau_0$$ is the share of today's paycheck you have left after income tax to invest outside the plan.
- $$1-\tau_T$$ is the share of your eventual 401(k) withdrawal you keep after income tax.
- $$w$$ is the annual levy on the opening balance. At a 10% return and a 1% levy, each dollar grows to 1.09 instead of 1.10.
- $$q$$ compares those two amounts. After 30 years, $$q^{30}$$ is about 0.76. You have lost almost a quarter of the wealth you would otherwise have accumulated.

There is an asymmetry here.
The most the capital gains tax can take in present value is $$g$$ times the amount you invested outside the plan.
The wealth tax takes another bite every year.
For any positive levy smaller than the gross return, $$q^T$$ eventually approaches zero.
Given enough time, even a small annual tax can wipe out the advantage of keeping an unmatched contribution in the account until the spending date.

## Would you take the old money out?

Now suppose the 100,000 dollars is already in the 401(k).
At 35, even if the plan lets you cash out, you would ordinarily owe an additional 10% early withdrawal tax.
You would have only 70,000 dollars left to invest.

That changes the answer.

| Years until you spend the money | Leave it in the taxed 401(k) | Move it without penalty | Move it with penalty |
|---:|---:|---:|---:|
| 5 | 76,429 | 75,451 | 66,020 |
| 10 | 73,018 | 72,627 | 63,548 |
| 12 | 71,696 | 71,824 | 62,846 |
| 20 | 66,645 | 69,784 | 61,061 |
| 30 | 60,828 | 68,688 | 60,102 |
| 40 | 55,519 | 68,265 | 59,732 |

All figures are after-tax values in today's dollars.
Each column follows one strategy all the way to the spending date.

At 35, if I plan to spend the money at 65, I'd leave the old money where it is.
Paying the penalty would cost me 726 dollars more than staying.
Yet I would stop contributing immediately.

At 60, I face a more interesting choice.
I might keep the money I expect to spend at 65 in the 401(k) and move the money I expect to spend at 80 to a brokerage account.
**The same retiree can have both a five-year and a twenty-year investment horizon.**

The first whole year in which moving wins is year 12 without the penalty and year 32 with it.
These comparisons leave out the option of waiting a few years and reconsidering.
[Plan rules can restrict access](https://www.irs.gov/retirement-plans/plan-participant-employee/401k-resource-guide-plan-participants-general-distribution-rules), the additional tax generally ends at 59½, and a large withdrawal can push you into a higher tax bracket.
A worker who would like to move the money may have to wait, or may prefer to withdraw gradually.

## When would you get out?

You can also choose *when* to leave.
Suppose you withdraw the entire balance after $$s$$ years, reinvest what you keep, and spend it at year $$T$$.

$$
V(s)=B\,q^s(1-\tau_s-p_s)A(T-s).
$$

Read the formula from left to right.

1. Start with the existing balance $$B$$.
2. Pay the annual levy for the $$s$$ years you stay in the plan. The balance is now worth $$Bq^s$$ in today's dollars.
3. Subtract income tax $$\tau_s$$ and any early withdrawal penalty $$p_s$$. Both apply to the pretax distribution.
4. Invest the proceeds in the brokerage account for the remaining $$T-s$$ years. Only gains earned after the transfer are taxable there.

Set $$s=0$$ to cash out today or $$s=T$$ to stay until the end.
The best response is the permitted withdrawal date with the largest value.
In particular, you may prefer to wait until the penalty expires and then leave immediately.

## Try it with your own numbers

The calculator uses the amount twice.
First imagine it is pretax pay you are deciding where to invest.
Then imagine it is already in your 401(k).
The two decisions can go in opposite directions.
Choose a comparison and move the horizon marker to see how the answer changes.
The plots vary the years until you spend the money, holding your age today fixed.
Try changing the match from zero to 50% and see which decisions change.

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
The calculator checks a single full withdrawal at each annual date, assumes immediate vesting, and uses your current tax rate before the spending date and your final rate at that date.
It applies the penalty before age 59½, so a 59-year-old clears it at the next birthday.
It ignores mandatory distributions and special exemptions.
You can type your own [long-term capital gains rate](https://www.irs.gov/taxtopics/tc409) and [payroll tax rate](https://www.irs.gov/taxtopics/tc751) under tax rates.

## Who holds the money?

I went to the Federal Reserve's [2022 Survey of Consumer Finances](https://www.federalreserve.gov/econres/scf_2022.htm).
The survey lets us identify workers who report a positive 401(k) balance at their current employer.
They represent about 50 million people holding 7.4 trillion dollars.
This is a narrower group than Bruenig's, which also includes IRAs.

Suppose, for the moment, everyone spends the money at 65.
Here is how the two decisions line up under the assumptions above.

| Age | Share of holders | Share of balances | Next dollar | Existing balance |
|:---|---:|---:|:---|:---|
| 33 or younger | 21.6% | 3.5% | Brokerage | Moving wins even with the penalty, if allowed |
| 34–53 | 52.0% | 46.4% | Brokerage | Leave it in |
| 54–59 | 13.4% | 23.6% | 401(k) | Leave it in |
| 60–64 | 9.5% | 18.6% | 401(k) | Leave it in |
| 65 or older | 3.6% | 7.9% | No time left in this example | Spend as assumed |

The youngest group is the most willing to get out and has the least money to take out.
The largest group faces a different choice.
They would leave their balances alone and change the destination of their next paycheck.

The annual flow of new deposits could fall sharply while the stock of existing assets barely changes.

## Whose tax rate falls in retirement?

The equal income tax rates did a lot of work.
If I can avoid paying 32% today and pay 22% in retirement, I have a second reason to like my 401(k).
How much money might be in that position?

Here is the same wealth broken down by age and approximate current federal income tax bracket.
Each cell is a percentage of **all** the 401(k) dollars in the sample.

| Age | 12% or less | 22% | 24% | 32% or more |
|:---|---:|---:|---:|---:|
| 33 or younger | 0.6% | 0.8% | 1.5% | 0.6% |
| 34–53 | 3.2% | 14.2% | 12.3% | 16.7% |
| 54–59 | 1.6% | 4.5% | 7.4% | 10.1% |
| 60–64 | 1.1% | 4.4% | 6.0% | 7.1% |
| 65 or older | 0.7% | 0.9% | 0.4% | 5.9% |
| **All ages** | **7.2%** | **24.8%** | **27.7%** | **40.4%** |

About two fifths of the money is in the highest group.
We don't know what rate these workers will pay when they withdraw.
So I varied both the tax rate and the date at which they spend the money.

**Share of holders for whom the next dollar goes further in a brokerage account**

| Income tax rate at withdrawal | Spend at 65 | Spend at 75 |
|:---|---:|---:|
| Same as today | 73.5% | 94.6% |
| 5 percentage points lower | 46.2% | 71.3% |
| 10 percentage points lower | 25.7% | 51.3% |

That first figure is easy to misread.
If 73.5% of workers prefer to put their next dollar elsewhere, how much of next year's contributions disappears?
We can't tell.
We'd need to know how much each worker was planning to contribute and how responsive they are to the difference in returns.

And I've left out what is probably the first thing you checked when you signed up for your plan.

## How much could the government collect?

Start with the money already in the accounts.
I added the survey's regular and rollover IRAs to the current-job 401(k)s.
That gives me 17.60 trillion dollars, of which 7.38 trillion is in the 401(k)s.
At 1%, the first year's levy would bring in 176 billion dollars if nobody moved.

Suppose the government announces the tax before the first assessment.
For each owner I compared every annual withdrawal date, including today.
If cashing out today wins, that balance leaves the tax base.
If waiting wins, the government collects 1% of the opening balance this year, even if the owner plans to leave next year.

| Assumed spending age | Balance leaving immediately | First-year levy in survey | Scaled to Bruenig's base |
|:---|---:|---:|---:|
| No withdrawals | 0% | 176 billion | 342 billion |
| 65 | 1.9% | 173 billion | 336 billion |
| 75 | 23.8% | 134 billion | 261 billion |
| 85 | 51.2% | 86 billion | 167 billion |

Why does the spending age matter so much?
Consider someone who is 62.
If she spends at 65, she can avoid only three annual levies by leaving.
If she spends at 75, she can avoid thirteen, and she already qualifies for a penalty-free withdrawal.

In the middle case, about 4.20 trillion dollars leaves immediately.
If I prevent everyone under 60 from cashing out a current-job 401(k), while leaving IRAs accessible, the survey estimate rises from 134 billion to **146 billion dollars**.
On Bruenig's base that would be about **284 billion**.

The last column simply applies the survey's exit shares to 34.22 trillion dollars.
That extrapolation assumes the accounts missing from my sample behave like the ones I observe.
The survey predates Bruenig's figures and omits, among other things, old employer plans and separately reported Roth IRAs.
I would treat the figures as scenarios, especially since a large one-time distribution could raise the owner's income tax rate substantially.

These are gross receipts from the levy alone.
Accelerated withdrawals bring some future income taxes forward, and fewer new contributions shrink the base in later years.
You cannot multiply the first year's proceeds by ten to score a decade of this policy.

## Surely you would take the match?

Of course.
If my employer offers me 50 cents for every dollar I put in, I'd happily take it.
In fact, in the baseline calculation, every worker in the sample with a positive horizon comes out ahead on a fully vested, matched dollar.

This is hardly an obscure arrangement.
In [Vanguard's 2024 data](https://workplace.vanguard.com/content/dam/inst/iig-transformation/insights/pdf/2025/has/2025_How_America_Saves.pdf), 96% of participants were in plans offering a match.
The most common formula paid 50 cents per dollar on the first 6% of salary.

But why would my employer keep offering it?

Suppose I earn 100,000 dollars a year.
I put in 6,000 and my employer adds 3,000.
Now imagine we sit down to renegotiate my compensation.
My employer is willing to spend exactly the same amount on me as before.
What should I ask for?

One complication makes this question particularly interesting.
[Employer retirement contributions escape payroll taxes](https://www.irs.gov/retirement-plans/retirement-plan-faqs-regarding-contributions-are-retirement-plan-contributions-subject-to-withholding-for-fica-medicare-or-federal-income-tax).
Salary is subject to payroll taxes on both sides, even when I put it into my 401(k).
With a [7.65% employer rate](https://www.irs.gov/taxtopics/tc751), my employer's 3,000 dollars buys me only 2,787 dollars of extra salary, before my own taxes.

There is a third possibility.
My employer could simply put the 3,000 dollars into my retirement account **without requiring me to put in the 6,000**.

Here is how much the three deals are worth to me over 30 years, in today's dollars.
I hold my other compensation fixed and compare only the money affected by the deal.

| What my employer does | What I do with my 6,000 | After-tax value |
|:---|:---|---:|
| Matches half | Put it in the 401(k) | 5,475 |
| Replaces the match with salary | Invest after-tax pay outside | 5,852 |
| Contributes unconditionally | Invest after-tax pay outside | 5,946 |

You can see why the winner changes by following a dollar of the employer's budget.
If both sides pay the same payroll tax rate $$f$$, the two ways of paying it are worth

$$
\begin{aligned}
V_{\rm salary}&=\frac{1-\tau_0-f}{1+f}A(T),\\
V_{\rm employer\ deposit}&=(1-\tau_T)q^T.
\end{aligned}
$$

The denominator $$1+f$$ accounts for the employer's payroll tax.
The numerator subtracts my income tax and my share of payroll tax.
I invest the remainder outside the plan.
The employer deposit avoids both payroll taxes but faces the annual levy.
Once I pass the Social Security wage cap, much of the payroll tax advantage disappears.

The last comparison between a match and an unconditional deposit requires almost no arithmetic.
The employer's 3,000 ends up in exactly the same place under the first and third deals.
All that changes is whether I have to put my own 6,000 in an account I'd rather avoid.

Now repeat the exercise for a worker already above the Social Security wage cap, keeping the same 3,000 dollar employer budget and other assumptions.
With only the regular Medicare tax on the extra salary, the cash deal is worth 6,116 dollars.
It wins.

Real employers design a plan for many workers at once.
A match can encourage participation, and [plan rules](https://www.irs.gov/publications/p560) give firms reasons to care who participates.
An unconditional contribution to everyone eligible can also cost more than a match that some workers never claim.
Our comparison holds cost fixed for one worker who takes the full match.

## What would disappear first?

I started out wondering whether I would cash out my 401(k).
I ended up wondering what would be on the benefits page of my next job offer.

A 1% tax might collect a great deal of money in its first year.
The old balances are large, and many people have good reasons to leave them alone.
The harder question is who will replace those dollars as retirees spend them.

My guess is that the first thing to disappear would be the contribution above the match.
The second might be the requirement that you contribute to get the match.
For some workers the employer contribution itself could go next.

If cash beats even an unconditional employer contribution and workers prefer to save outside the plan, who is left to put money in?
That is how the 401(k) could disappear entirely for some workplaces.
The numbers also show why I would hesitate to predict that outcome for every employer.

## What if people don't notice?

I left out one part of Bruenig's suggestion.
He would collect the tax from custodians, who could pass it on as a management fee.
In his words, “Most people probably wouldn't even notice.”

So far I have assumed precisely the opposite.
If nobody responds, Bruenig's arithmetic is a much better guide to first-year collections.
But there are two problems with relying on that assumption.

First, how many people need to notice?
One benefits manager who redesigns a plan can change the compensation of thousands of workers who have never read a fee disclosure.

Second, suppose the fee really does escape everyone's attention.
Go back to the 35-year-old at the beginning.
The cost of the levy on the existing balance is still 19,172 dollars in today's money.
I find it hard to see why failing to understand that cost should count in the policy's favor.

---

**A note on the numbers.**
I used both partners' current-job plans coded as 401(k)s in the full public SCF, summed positive balances by owner, and averaged over the five survey imputations using the family weights.
I approximated brackets using 2021 household income, the standard deduction and the [2021 federal schedules](https://www.irs.gov/pub/irs-prior/f1040es--2021.pdf), treating joint filers as married and everyone else as single.
This can overstate brackets, particularly for households with multiple tax returns or large deductions.
For the rate-cut exercises I used 12% for the bottom group and 32%, 35% or 37% at the top.
I set remaining years to zero for anyone already past the assumed spending age and counted only strict preferences for the brokerage account.
Percentages may differ slightly from sums of rounded cells.

The survey describes who owns the accounts.
The decisions are my calculations under hypothetical rules.
For the revenue exercise I add each partner’s regular and rollover IRA balances, use a common 20% income tax rate and 15% capital gains rate, and give owners already at or beyond the target age one year until spending. I assume the standard 10% penalty before 59½, allow annual decisions at integer ages, and ignore required minimum distributions. In the restricted-access case, workers can first exit their current plan at 60.
I treat all balances as traditional, model the levy as a one-percentage-point reduction in annual return, and assume no state taxes, interim dividends, trading, or changes in future Social Security benefits.
Taxable dividends and realized gains along the way would make the brokerage account less attractive.
The 10% return is an illustration, and the annual tax is a thought experiment.
