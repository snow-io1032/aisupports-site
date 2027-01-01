import type { Metadata } from "next";
export const metadata: Metadata = { title: "Stripe Payouts and Japanese Tax Records: Gross, Fees, Net \u2014 AISupports", description: "Using Stripe while living in Japan? Keep gross charges, Stripe fees, refunds, disputes and net payouts reconciled month by month for kakutei shinkoku. Record-keeping guidance, not tax advice." };
export default function Page() {
  return (
    <main style={{ padding: "clamp(48px,8vw,96px) clamp(20px,6vw,80px)" }}>
      <article style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(28px,4vw,40px)", lineHeight: 1.25 }}>Stripe Payouts and Japanese Tax Records: Gross, Fees, Net</h1>
        <p style={{background:"#fff",border:"1px solid #e7e2d6",borderRadius:12,padding:16,lineHeight:1.8}}>This article covers record-keeping only. It does not calculate tax, decide deductions, or determine how your income should be categorised. Check official National Tax Agency guidance and consult a licensed tax accountant (zeirishi) about your own situation.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>A Stripe payout is not your sales total</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Stripe is excellent at moving money and quiet about explaining it afterwards. A payout lands in your bank, and it is tempting to treat that deposit as &quot;income&quot; and move on. The problem appears at filing season, when the deposits for the year do not match what customers paid, and no one can say exactly why.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>The reason is structural. A Stripe payout is a net figure. Before it reaches you, Stripe has deducted its fees from each charge. Refunds have been taken back. Disputes or chargebacks may have removed amounts, sometimes with additional fees. Payouts may bundle several days of charges, skip days with no activity, or arrive on a schedule that does not follow calendar months. If you charge in a foreign currency, conversion adds another layer between the customer&#x27;s payment and your yen deposit.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>None of this is a problem if the underlying lines are preserved. All of it becomes a problem if only the deposits survive.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Keep three layers separate: charges, balance, payouts</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Stripe records naturally fall into three layers, and your file should respect that structure.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}><strong>Charges</strong> are what customers paid: each payment, its date, amount, currency, and what it was for. This is your gross layer.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}><strong>Balance transactions</strong> show what happened to that money inside Stripe: fees deducted, refunds issued, dispute amounts and fees, adjustments, and the net change to your Stripe balance from each event.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}><strong>Payouts</strong> show money leaving Stripe for your bank: the amount sent, the date, and the bank account it went to.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>Reconciliation means being able to walk from one layer to the next. Gross charges, minus fees, minus refunds and dispute deductions, should explain the change in your Stripe balance. Payouts should explain money leaving that balance and arriving in your bank. When a month does not walk cleanly from layer to layer, the difference itself is information: something happened that you have not recorded yet.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Export the data; do not rely on the dashboard</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Download Stripe&#x27;s reports and transaction exports for the full calendar year, keep the originals unchanged, and work on copies. A screenshot of a total cannot be re-added. If you run more than one Stripe account, or sell through a platform that pays via Stripe Connect, keep each account&#x27;s records separate and labelled.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Build a monthly reconciliation table</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>One row per month, with columns along these lines, is enough to make a year explainable:</p>
<ul>
<li>Gross charges</li>
<li>Refunds issued</li>
<li>Dispute or chargeback amounts, and any related fees, shown separately</li>
<li>Stripe fees</li>
<li>Other adjustments shown on the statement</li>
<li>Net change in Stripe balance</li>
<li>Payouts sent, with dates</li>
<li>Yen amount arrived in your bank, with arrival dates</li>
</ul>
<p style={{lineHeight:1.9,color:"#33363f"}}>Keep fee types distinguishable where Stripe distinguishes them. Do not decide in advance how each column should be treated on a Japanese return. Whether fees are presented one way or another, and how refunds across a year-end are handled, are judgments for a zeirishi who can see the complete picture. Your contribution is a table where every column can be traced back to an export.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Refunds and disputes need their own trail</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>A refund reduces your balance in the month it is issued, which may not be the month of the original charge. A dispute can remove money weeks or months after a sale, and the outcome may later reverse again. If you quietly edit the original sale to reflect these events, the history vanishes and the months stop reconciling.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>Instead, keep the original charge, and record the refund or dispute as its own dated line, linked by the payment reference. If a dispute is later won and the money returned, record that as another line rather than deleting the earlier ones. The sequence is the record. A professional can advise on presentation from a complete sequence; no one can advise reliably from a rewritten one.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Currency: preserve the original and the arrival</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>If you charge customers in dollars or another currency and receive yen, keep both figures for each payout: the amount and currency sent, the yen amount that arrived, the arrival date, and any conversion detail Stripe or your bank shows. If Stripe holds a balance in a foreign currency before payout, note that too, because money earned, money held, and money received are three different states.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>Do not re-convert the year at a single exchange rate found online, and do not fill missing rates from memory. Mark gaps as gaps. How foreign-currency amounts should be treated for a Japanese return is a professional question; preserving the inputs, with dates, is what makes it answerable.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Timing at year-end</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>December charges may be paid out in January. A payout sent in late December may arrive in your bank in January. Your Stripe balance at 31 December may hold money that has been earned but not yet paid out.</p>
<p style={{lineHeight:1.9,color:"#33363f"}}>Record all of these dates and balances as they are. Kakutei shinkoku covers income from 1 January to 31 December, and in principle the filing period runs from 16 February to 15 March of the following year, with 15 March as the filing and payment deadline. For 2026 income, that is 16 February to 15 March 2027. Source: National Tax Agency, Tax Answer No. 2020: <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm</a></p>
<p style={{lineHeight:1.9,color:"#33363f"}}>Which timing treatment applies in your case is for a zeirishi to advise on. A record that shows charge dates, payout dates, bank arrival dates, and the year-end balance lets that advice be given quickly and confidently.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Check payouts against the bank</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Finally, match every payout in your table to a bank deposit, and every Stripe deposit in your bank statement to a payout record. Investigate mismatches rather than adjusting figures to force agreement. A deposit with no payout record often reveals a second account or a platform paying through Stripe. A payout with no deposit may reveal a bank fee, a conversion difference, or a payout still in transit.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>What to hand over</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Bring your monthly table, the original Stripe exports, bank records for the payout account, and your open questions. Ask specifically how fees, refunds, disputes, foreign-currency amounts, and year-end timing should be presented in your case.</p>
<h2 style={{fontSize:24,margin:"32px 0 10px"}}>Free checklist and sample tab</h2>
<p style={{lineHeight:1.9,color:"#33363f"}}>Our free registration includes an English/Japanese document checklist and a sample tab showing how gross charges, fees, refunds and net payouts can be reconciled month by month. An optional full workbook is available for USD 39. Free registration: <a href="https://aisupports.cc/en/creator-workbook">https://aisupports.cc/en/creator-workbook</a></p>
<p style={{lineHeight:1.9,color:"#33363f"}}>It is a record-keeping aid only, not tax advice. For your own Stripe income in Japan, rely on official guidance and a licensed zeirishi.</p>
        <p style={{marginTop:40}}><a href="/en/creator-workbook" style={{display:"inline-block",padding:"12px 20px",borderRadius:999,background:"#1d4ed8",color:"#fff",fontWeight:700,textDecoration:"none"}}>Free checklist + workbook — USD 39 →</a></p>
      </article>
    </main>
  );
}
