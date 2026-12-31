---
layout: fun-article
title: "How a 1% Wealth Tax Can Kill the 401(k) Entirely"
description: "How a 1% annual tax on retirement accounts could change where workers save and how employers pay them."
group: Economics
subtitle: "A worker can stop contributing years before a single dollar leaves the account."
lead: "Suppose you are 35 and have 100,000 dollars in your 401(k). Would you take the money out? Would you put another dollar in?"
permalink: /fun-stuff/economics/killing-the-401k.html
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
Leave the match at zero for now. After the section on employers, try a 50% match and change the payroll tax from 7.65% to 1.45%.

<style>
#levy {font:16px/1.45 system-ui,sans-serif;background:white;border:1px solid #dedacf;border-radius:14px;padding:clamp(14px,3vw,26px);margin:24px 0;color:#20332e;font-variant-numeric:tabular-nums}
#levy .grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:14px}
#levy label {display:block;font-size:14px;font-weight:550}
#levy input[type=number] {display:block;width:100%;margin-top:5px;padding:8px;border-radius:6px;border:1px solid #abaea5;font:inherit;font-size:16px;background:#fbfaf6;color:inherit}
#levy input:invalid {border-color:#993e27}
#levy button {font:inherit;font-size:14px;padding:7px 12px;cursor:pointer;color:#16473a;border:1px solid #b6ccc4;background:#f3f9f6;border-radius:20px;margin:6px 5px 6px 0}
#levy button:hover {background:#daebe4}
#levy .answers {background:#123f35;color:white;padding:16px;border-radius:9px;margin:14px 0}
#levy .answers div+div {border-top:1px solid #ffffff50;padding-top:12px;margin-top:12px}
#levy .answers strong {color:#f3d697;display:block;font-size:14px}
#levy .row {display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:12px}
#levy .track {background:#f0eee7;height:8px;margin-top:5px;border-radius:4px;overflow:hidden}
#levy .track div {height:100%;background:#26745e}
#levy small {display:block;margin-top:12px;color:#455a51}
</style>
<div id="levy" class="mathjax_ignore">
<div style="margin-bottom:12px"><button type="button" data-case="base">Reset to age 35</button><button type="button" data-case="young">Age 25</button><button type="button" data-case="old">Age 62, spend at 75</button><button type="button" data-case="zero">No levy</button></div>
<div class="grid" id="levy-fields"></div>
<label style="margin:15px 0"><input type="checkbox" id="levy-lock"> Block voluntary withdrawals before 59½</label>
<div id="levy-out" aria-live="polite" aria-atomic="true"></div>
<small>Amounts are in today's dollars. Each year starts on your birthday. A 59-year-old first clears the penalty at the next annual decision, age 60. The current income rate applies until the spending date, when the final rate applies. Choose a spending age of at least 60. The calculator assumes one full withdrawal, a fully vested match on new contributions only, and no forced distributions or penalty exceptions.</small>
<noscript>Enable JavaScript to change the assumptions. The tables above give the baseline results.</noscript>
</div>
<script>
(function(){
 const root=document.getElementById('levy'),out=root.querySelector('#levy-out');
 const fields=[
 ['Pretax amount (USD)',100000,1,1000000000,'any'],['Current age',35,18,99,1],['Spending age',65,60,100,1],
 ['Annual return (%)',10,0,30,'any'],['Annual levy (%)',1,0,10,'any'],['Capital gains tax (%)',15,0,60,'any'],
 ['Income tax now (%)',20,0,70,'any'],['Tax at spending age (%)',20,0,70,'any'],['Early penalty (%)',10,0,25,'any'],['Match on next dollar (%)',0,0,200,'any'],['Payroll tax per side (%)',7.65,0,20,'any']];
 const inputs=fields.map(function(f){
  const label=document.createElement('label'),i=document.createElement('input');
  label.textContent=f[0];Object.assign(i,{type:'number',value:f[1],min:f[2],max:f[3],step:f[4],required:true});
  label.appendChild(i);root.querySelector('#levy-fields').appendChild(label);return i;
 });
 const lock=root.querySelector('#levy-lock');
 const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2,minimumFractionDigits:2});
 function usd(x){return money.format(Math.abs(x)<0.005?0:x);}
 function draw(){
  const [B,age,end,r,w,g,t,u,p,m,f]=inputs.map((i,j)=>i.valueAsNumber/(j<3?1:100));
  if(inputs.some(i=>!i.validity.valid)||end<=age){out.textContent='Check the highlighted fields and choose a spending age above your current age.';return;}
  const T=end-age,q=(1+r-w)/(1+r),A=n=>1-g+g/(1+r)**n;
  const value=s=>B*q**s*(1-(s===T?u:t)-(age+s<59.5?p:0))*A(T-s);
  const broker=B*(1-t)*A(T),plain=B*(1-u),stay=value(T),first=lock.checked?Math.max(0,60-age):0;
  function best(start){
   let s=T;
   for(let j=T-1;j>=start;j--)if(value(j)>value(s)+1e-7)s=j;
   return s;
  }
  const s=best(first),next=best(Math.max(1,first)),gap=(1+m)*value(next)-broker;
  const cash=(1-t-f)/(1+f)*A(T),deposit=value(next)/B;
  const firm=Math.abs(cash-deposit)<1e-7?'Either form pays the same.':cash>deposit?'Salary buys more.':'An unconditional deposit buys more.';
  const when=j=>j===T?'stay until age '+end:j===0?'withdraw now':'withdraw at age '+(age+j);
  const action=gap>0.005?'Use the 401(k) and '+when(next)+'.':gap< -0.005?'Use the brokerage account.':'Either account gives the same value to the cent.';
  const exit=when(s);
  const rows=[['Brokerage from day one',broker],['401(k) without levy, held to '+end,plain],['401(k) with levy, held to '+end,stay],['Best permitted exit on existing savings',value(s)]];
  if(!first)rows.push(['Withdraw today and reinvest',value(0)]);
  const max=Math.max(...rows.map(x=>x[1]));
  out.innerHTML='<div class="answers"><div><strong>New savings</strong>'+action+' '+(Math.abs(gap)>=0.005?'Advantage of '+usd(Math.abs(gap))+'.':'')+'</div><div><strong>Existing balance</strong>'+exit[0].toUpperCase()+exit.slice(1)+'. '+(s===T?'No earlier permitted exit pays more.':'Gain over staying until '+end+' is '+usd(value(s)-stay)+'.')+'</div></div>'+
  (m?'<small>With the match, new 401(k) savings at the best exit are worth '+usd((1+m)*value(next))+'. The comparisons below exclude the match.</small>':'')+
  rows.map(x=>'<div class="row"><span>'+x[0]+'</span><b>'+usd(x[1])+'</b></div><div class="track"><div style="width:'+100*x[1]/max+'%"></div></div>').join('')+
  '<hr style="border:0;border-top:1px solid #ddd8cc;margin:20px 0 12px">'+
  [['Tax deferral advantage before levy',plain-broker],['Cost of levy if held to spending age',plain-stay],['Net advantage if held to spending age',stay-broker]].map(x=>'<div class="row"><span>'+x[0]+'</span><b>'+usd(x[1])+'</b></div>').join('')+
  '<div class="answers"><strong>Employer’s choice per 100 dollars of cost</strong>'+firm+' Salary is worth '+usd(100*cash)+' versus '+usd(100*deposit)+' in the plan, assuming the best permitted exit.</div>'+
  '<small>New money stays in the plan for at least one year. The recommendations check each permitted exit year. The three differences above compare holding to the end. Ties favor waiting.</small>';
 }
 root.addEventListener('input',draw);
 root.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
  inputs.forEach((i,j)=>i.value=fields[j][1]);lock.checked=false;
  const c=btn.dataset.case;
  if(c==='young')inputs[1].value=25;
  if(c==='old'){inputs[1].value=62;inputs[2].value=75;}
  if(c==='zero')inputs[4].value=0;
  draw();
 }));
 draw();
})();
</script>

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
