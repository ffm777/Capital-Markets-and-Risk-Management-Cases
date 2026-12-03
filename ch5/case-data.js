/* Chapter 5 case: "The dollar deal". Numbers are base64-encoded so they are not readable at a glance. */
window.CASE = {
  id: "ch5",
  title: "The dollar deal",
  short: "The dollar deal",
  optionalFrom: 6,
  intro: `
    <h1>The dollar deal</h1>
    <p class="lede">Voltaq, the German battery maker you met in the last two cases, has just won its first big order in the United States. You are two analysts in Voltaq’s treasury team in Frankfurt. Sales is celebrating. Your job: make sure the euros actually arrive.</p>
    <table class="given">
      <tr><th>The order</th><th class="r"></th></tr>
      <tr><td>Customer</td><td class="r">Ridgeway Motors, Ohio</td></tr>
      <tr><td>Amount, payable in one year</td><td class="r">$56 million</td></tr>
      <tr><td>Spot rate today</td><td class="r">$1.12/€</td></tr>
    </table>
    <p>Voltaq reports in euros. All exchange rates in this case are quoted in dollars per euro.</p>
    <ul class="rules">
      <li>Six tasks, about 30 minutes, plus one optional task on options. Work as a team of two on one device.</li>
      <li>You need a calculator and your chapter 5 slides.</li>
      <li>Enter amounts in millions as shown next to each field and round to two decimals. Exchange rates: four decimals.</li>
      <li>Wrong answers cost nothing. You get a hint and try again.</li>
    </ul>`,
  tasks: [
    {
      id: "t1", title: "Champagne and a currency problem",
      mail: { from: "Jonas Brandt, Head of Sales, 9:02", text: "We did it! Ridgeway ordered battery packs for $56 million, payable in one year. Biggest order in our history. Champagne at five!" },
      body: `<p>Mia Kovač, head of treasury, is less excited. The spot rate today is $1.12/€, and some analysts expect the dollar to weaken to $1.25/€ within a year. Our house bank quotes a one-year forward at $1.1420/€.</p>
        <p>What is the order worth in euros today and at $1.25/€? How many euros does the forward guarantee, and what would the forward gain or lose at $1.25/€ if it is settled in cash?</p>`,
      fields: [
        { key: "v0", label: "Euro value of $56 million at today’s spot rate", plain: "Value at today’s spot rate", pre: "€", unit: "million", ans: "NTA=", tol: 0.02,
          mis: [{ v: "NjIuNzI=", h: "The rate is quoted in dollars per euro. To convert dollars into euros, divide by the rate." }],
          hints: ["Euro amount = dollar amount ÷ exchange rate in $/€."] },
        { key: "v1", label: "Euro value of $56 million at $1.25/€", plain: "Value at $1.25/€", pre: "€", unit: "million", ans: "NDQuOA==", tol: 0.02,
          mis: [{ v: "NzA=", h: "The rate is quoted in dollars per euro. To convert dollars into euros, divide by the rate." }],
          hints: ["Same calculation as above, with $1.25/€."] },
        { key: "fwd", label: "Euro amount guaranteed by the forward", plain: "Guaranteed euro amount", pre: "€", unit: "million", ans: "NDkuMDQ=", tol: 0.02,
          mis: [{ v: "NjMuOTU=", h: "The forward rate is in dollars per euro. Divide the dollar amount by the forward rate." }, { v: "NTA=", h: "That is the value at today’s spot rate. The forward locks in the forward rate." }],
          hints: ["Euro amount = $56 million ÷ forward rate."] },
        { key: "gain", label: "Gain on the forward at a spot rate of $1.25/€", plain: "Gain on the forward at $1.25/€", pre: "€", unit: "million", ans: "NC4yNA==", tol: 0.02,
          mis: [{ v: "LTQuMjQ=", h: "Check the sign: with the short forward Voltaq sells the dollars at a better rate than the spot rate, so the forward gains." }, { v: "NS4y", h: "That is the loss on the receivable compared with today. Compare the forward with the spot rate in one year instead." }],
          hints: ["Gain on the short forward = euros from selling $56 million at the forward rate − euros from selling them at the spot rate of $1.25/€."] }
      ],
      mc: {
        q: "Which risk does Voltaq face, and which forward position hedges it?",
        ans: "MA==",
        options: [
          { t: "Transaction risk; a short forward on $56 million." },
          { t: "Transaction risk; a long forward on $56 million.", h: "Voltaq will receive dollars. A foreign currency receivable is hedged with a short forward on that currency." },
          { t: "Economic risk; a short forward on $56 million.", h: "Economic risk concerns the firm’s future competitiveness and value. Here a single contractual payment is at stake." },
          { t: "Translation risk; a long forward on $56 million.", h: "Translation risk concerns the consolidated statements, and a receivable is hedged with a short forward." }]
      },
      approach: `<p><span class="f">Amount in € = amount in $ ÷ S($/€)</span></p>
        <p>A contractual cash flow in foreign currency creates transaction risk. A receivable in foreign currency is hedged with a short forward on that currency.</p>
        <p><span class="f">Guaranteed amount = $56m ÷ F</span> and <span class="f">gain = $56m ÷ F − $56m ÷ S<sub>1</sub></span></p>`,
      successTitle: "€49.04 million, whatever happens",
      success: `<p>The order is worth €50 million today but only €44.80 million at $1.25/€: transaction risk. The short forward fixes €49.04 million. At $1.25/€ it gains €4.24 million, exactly what the receivable loses against the forward rate. Move the slider under the map to see it for any spot rate.</p>`
    },
    {
      id: "t2", title: "Why not the exchange?",
      mail: { from: "Jonas Brandt, Head of Sales, 9:18", text: "I read that Eurex trades EUR/USD futures. Exchange-traded, transparent, cheap. Why do we even need a bank?" },
      body: `<p>A futures contract works like a forward: it fixes today the rate for an exchange in the future. But futures are standardised and traded on an exchange. One EUR/USD contract always covers <b>€100,000</b>, and gains and losses are settled every day (daily resettlement).</p>
        <p>Voltaq would take a long position in EUR/USD futures: long euros against dollars, which is the same as being short the dollar. To hedge like the forward, the futures must cover the euro amount Voltaq wants to lock in.</p>`,
      fields: [
        { key: "cover", label: "Euro amount the futures must cover (the amount the forward guarantees)", plain: "Euro amount to cover", pre: "€", unit: "million", ans: "NDkuMDQ=", tol: 0.02,
          mis: [{ v: "NTY=", h: "The contracts are in euros. Use the euro amount, not the $56 million." }, { v: "NTA=", h: "Use the euro amount Voltaq can lock in (task 1), not today’s euro value." }],
          hints: ["The same euro amount the forward guarantees in task 1."] },
        { key: "n", label: "Number of contracts", plain: "Number of contracts", unit: "contracts", ans: "NDkw", tol: 1,
          mis: [{ v: "NTYw", h: "The contract size is in euros. Divide the euro amount, not the dollar amount." }, { v: "NTAw", h: "Use the euro amount the hedge locks in (€49.04 million), not today’s euro value." }, { v: "MC40OQ==", h: "Divide €49.04 million by €100,000, i.e. 49,040,000 ÷ 100,000." }],
          hints: ["Number of contracts = euro amount ÷ €100,000 per contract, rounded to whole contracts.", "€49.04 million = €49,040,000. Divide by €100,000."] }
      ],
      mc: {
        q: "What is the main practical drawback of the futures hedge for Voltaq?",
        ans: "MQ==",
        options: [
          { t: "Futures cannot lock in an exchange rate.", h: "They can: the daily gains and losses add up to the same result as a forward (ignoring interest)." },
          { t: "Daily resettlement can require cash at short notice, and standard contract sizes do not match the exposure exactly." },
          { t: "Futures carry more counterparty risk than a bank forward.", h: "The clearinghouse and the margins reduce counterparty risk." },
          { t: "Futures may only be used by speculators.", h: "Companies use futures for hedging as well." }]
      },
      approach: `<p><span class="f">Number of contracts = euro amount to hedge ÷ contract size</span> = €49.04 million ÷ €100,000, rounded to whole contracts.</p>
        <p>Think about what daily resettlement means for Voltaq’s cash, and whether 490 contracts match the exposure exactly.</p>`,
      successTitle: "490 contracts",
      success: `<p>490 contracts cover €49.0 million, close to but not exactly the €49.04 million: standard contracts rarely match an exposure. And daily resettlement means cash flows every day. The next task shows what that looks like.</p>`
    },
    {
      id: "t3", title: "Margin calls",
      mail: { from: "Mia Kovač, Head of Treasury, 9:24", text: "Before Jonas falls in love with futures: show me what the first three trading days would mean for our cash, per contract." },
      body: `<p>Each contract requires an initial margin of <b>$2,400</b> in a margin account. Every evening the account is credited or debited with the day’s gain or loss: <span class="f">daily result = (today’s futures price − yesterday’s price) × €100,000</span>, in dollars. If the balance falls below $2,400, Voltaq must pay in the difference (margin call) the same day.</p>
        <table class="given"><tr><th>Day</th><th class="r">0</th><th class="r">1</th><th class="r">2</th><th class="r">3</th></tr><tr><td>Futures price ($/€)</td><td class="r">1.1420</td><td class="r">1.1380</td><td class="r">1.1300</td><td class="r">1.1450</td></tr></table>
        <p>Work day by day for one long contract: daily result, account balance after the daily result (before any margin call), and the margin call (0 if none). Enter losses with a minus sign.</p>`,
      grid: 3,
      fields: [
        { key: "r1", label: "Day 1: daily result", plain: "Day 1 result", pre: "$", big: true, ans: "LTQwMA==", tol: 1,
          mis: [{ v: "NDAw", h: "The futures price fell. For a long position that is a loss: enter it with a minus sign." }, { v: "LTAuMDA0", h: "Multiply the price change by the contract size of €100,000." }],
          hints: ["(1.1380 − 1.1420) × 100,000."] },
        { key: "r2", label: "Day 2: daily result", plain: "Day 2 result", pre: "$", big: true, ans: "LTgwMA==", tol: 1,
          mis: [{ v: "LTEyMDA=", h: "Compare with the previous day’s price (1.1380), not with day 0." }, { v: "ODAw", h: "The price fell again: a loss for the long position." }],
          hints: ["(1.1300 − 1.1380) × 100,000."] },
        { key: "r3", label: "Day 3: daily result", plain: "Day 3 result", pre: "$", big: true, ans: "MTUwMA==", tol: 1,
          mis: [{ v: "MzAw", h: "Compare with the previous day’s price (1.1300), not with day 0." }],
          hints: ["(1.1450 − 1.1300) × 100,000."] },
        { key: "b1", label: "Day 1: account balance", plain: "Day 1 balance", pre: "$", big: true, ans: "MjAwMA==", tol: 1,
          mis: [{ v: "MjgwMA==", h: "The daily result is a loss: subtract it from the $2,400." }],
          hints: ["Balance at the start of the day ($2,400) + daily result."] },
        { key: "b2", label: "Day 2: account balance", plain: "Day 2 balance", pre: "$", big: true, ans: "MTYwMA==", tol: 1,
          mis: [{ v: "MTIwMA==", h: "After the margin call on day 1 the account starts day 2 at $2,400 again." }],
          hints: ["After a margin call the balance is back at $2,400. Add the day’s result."] },
        { key: "b3", label: "Day 3: account balance", plain: "Day 3 balance", pre: "$", big: true, ans: "MzkwMA==", tol: 1,
          mis: [{ v: "MjcwMA==", h: "After the margin call on day 2 the account starts day 3 at $2,400 again." }],
          hints: ["Start of day 3: $2,400 (after the margin call). Add the day’s result."] },
        { key: "c1", label: "Day 1: margin call", plain: "Day 1 margin call", pre: "$", big: true, ans: "NDAw", tol: 1,
          mis: [{ v: "LTQwMA==", h: "Enter the margin call as a positive amount that Voltaq pays in." }, { v: "MjAwMA==", h: "The margin call is only the amount needed to get back to $2,400." }],
          hints: ["If the balance is below $2,400: margin call = $2,400 − balance. Otherwise 0."] },
        { key: "c2", label: "Day 2: margin call", plain: "Day 2 margin call", pre: "$", big: true, ans: "ODAw", tol: 1,
          mis: [{ v: "MTIwMA==", h: "The account was topped up to $2,400 after day 1. Start from there." }],
          hints: ["If the balance is below $2,400: margin call = $2,400 − balance. Otherwise 0."] },
        { key: "c3", label: "Day 3: margin call", plain: "Day 3 margin call", pre: "$", big: true, ans: "MA==", tol: 0.5,
          mis: [{ v: "MTUwMA==", h: "The balance is above $2,400: no margin call." }],
          hints: ["Is the balance below $2,400?"] },
        { key: "mcall", label: "Total margin calls over the three days for all 490 contracts", plain: "Margin calls, all contracts", pre: "$", big: true, ans: "NTg4MDAw", tol: 600,
          mis: [{ v: "NjcyMDAw", h: "Use 490 contracts." }, { v: "MTIwMA==", h: "That is per contract. Multiply by 490 contracts." }],
          hints: ["(Margin calls per contract over the three days) × 490."] }
      ],
      approach: `<p>Daily result per contract = price change × €100,000 (in dollars). Each day: balance = start of day + daily result. If the balance is below $2,400, the margin call tops it up to $2,400, so the next day starts at $2,400.</p>`,
      successTitle: "Hedged, but with cash calls",
      success: `<p>Over three days the futures gain only $300 per contract (1.1450 − 1.1420 = 0.0030 × €100,000), yet Voltaq pays $1,200 per contract into the margin account: $588,000 for 490 contracts. For a firm whose cash arrives in a year, the tailor-made bank forward is often the more practical tool.</p>`
    },
    {
      id: "t4", title: "The do-it-yourself hedge",
      mail: { from: "Mia Kovač, Head of Treasury, 9:26", text: "Before we sign the forward: our bank lends dollars for one year at 4.0% and pays 2.0% on euro deposits. Could we build the hedge ourselves?" },
      body: `<p>Build a money market hedge for the $56 million receivable at the spot rate of $1.12/€.</p>`,
      fields: [
        { key: "bor", label: "Dollars to borrow today", plain: "Dollars to borrow today", pre: "$", unit: "million", ans: "NTMuODU=", tol: 0.02,
          mis: [{ v: "NTguMjQ=", h: "Borrow the present value: loan plus 4% interest must equal the $56 million that arrive in one year." }, { v: "NTQuOQ==", h: "Use the dollar interest rate for the dollar loan." }],
          hints: ["Dollars to borrow = $56 million ÷ (1 + dollar interest rate)."] },
        { key: "eur0", label: "Euros received today after converting at spot", plain: "Euros today", pre: "€", unit: "million", ans: "NDguMDg=", tol: 0.02,
          mis: [{ v: "NjAuMzE=", h: "Divide by the exchange rate to convert dollars into euros." }, { v: "NTA=", h: "Convert the borrowed amount, not the $56 million." }],
          hints: ["Borrowed dollars ÷ spot rate."] },
        { key: "eur1", label: "Euros in one year after investing at 2.0%", plain: "Euros in one year", pre: "€", unit: "million", ans: "NDkuMDQ=", tol: 0.02,
          mis: [{ v: "NTA=", h: "Invest the euros at the euro interest rate of 2.0%." }, { v: "NDcuMTM=", h: "Multiply by (1 + euro rate): the deposit grows over the year." }],
          hints: ["Euros today × (1 + euro interest rate)."] }
      ],
      approach: `<p>Receivable in dollars: borrow dollars today, convert them at spot, invest the euros. In one year the $56 million repay the loan.</p>
        <p><span class="f">$ to borrow = $56m ÷ (1 + i<sub>$</sub>)</span>, <span class="f">€ today = $ borrowed ÷ S</span>, <span class="f">€ in one year = € today × (1 + i<sub>€</sub>)</span></p>`,
      successTitle: "Same result as the forward",
      success: `<p>The money market hedge delivers €49.04 million in one year, exactly what the forward guarantees. That is no coincidence: the forward rate is tied to the two interest rates.</p>`
    },
    {
      id: "t5", title: "Too good to be true?",
      mail: { from: "Jonas Brandt, Head of Sales, 9:33", text: "A second bank, Nordbank, wants our business and offers the one-year forward at $1.1350/€. Should we switch?" },
      body: `<p>Reminder: the house bank’s forward at $1.1420/€ guarantees €49.04 million, and so does the money market hedge.</p>
        <p>Calculate the forward rate that is consistent with no arbitrage, given the spot rate of $1.12/€ and the interest rates of 4.0% (dollar) and 2.0% (euro). Then compare Nordbank’s offer.</p>`,
      fields: [
        { key: "cip", label: "No-arbitrage forward rate (covered interest parity)", plain: "No-arbitrage forward rate", unit: "$/€", ans: "MS4xNDI=", tol: 0.0006,
          mis: [{ v: "MS4wOTg1", h: "The ratio of interest rates is upside down. The rate is quoted in dollars per euro, so the dollar rate goes on top." }, { v: "MS4xMg==", h: "That is the spot rate. The forward rate adjusts it for the interest rate difference." }],
          hints: ["F($/€) = S($/€) × (1 + i$) ÷ (1 + i€)."] },
        { key: "nord", label: "Euros from Nordbank’s forward", plain: "Euros with Nordbank", pre: "€", unit: "million", ans: "NDkuMzQ=", tol: 0.02,
          mis: [{ v: "NjMuNTY=", h: "Divide the dollar amount by the forward rate." }],
          hints: ["$56 million ÷ Nordbank’s forward rate."] }
      ],
      mc: {
        q: "Which hedge should Voltaq choose?",
        ans: "Mg==",
        options: [
          { t: "The house bank’s forward, because its rate equals covered interest parity.", h: "A fair price, but Nordbank gives more euros for the same dollars." },
          { t: "The money market hedge, because it needs no forward contract.", h: "It delivers €49.04 million, less than Nordbank’s forward." },
          { t: "Nordbank’s forward: it delivers the most euros for the same $56 million." },
          { t: "It makes no difference, because covered interest parity makes all hedges equal.", h: "Parity gives $1.1420/€. Nordbank’s quote deviates from it." }]
      },
      approach: `<p>Law of one price: forward hedge and money market hedge must deliver the same amount.</p>
        <p><span class="f">F($/€) = S($/€) × (1 + i<sub>$</sub>) ÷ (1 + i<sub>€</sub>)</span></p>`,
      successTitle: "Take Nordbank’s offer",
      success: `<p>Parity gives $1.1420/€, exactly the house bank’s quote. Nordbank’s $1.1350/€ is below parity and gives Voltaq €49.34 million, €0.30 million more. For an arbitrageur this would even be free money: a short dollar forward with Nordbank combined with the reverse money market trade. Such offers do not last long.</p>`
    },
    {
      id: "t6", title: "One year later",
      mail: { from: "Jonas Brandt, Head of Sales, one year later", text: "The money from Ridgeway has arrived, and the dollar has strengthened to $1.00/€! Without your hedge we would have got far more euros. Your hedge cost us a fortune." },
      body: `<p>Check his numbers for the $56 million receivable hedged with the house bank’s forward at $1.1420/€.</p>`,
      fields: [
        { key: "un", label: "Euros without a hedge at $1.00/€", plain: "Euros without a hedge", pre: "€", unit: "million", ans: "NTY=", tol: 0.02,
          mis: [{ v: "NDkuMDQ=", h: "That is the hedged amount. Without a hedge Voltaq converts at the spot rate." }],
          hints: ["$56 million ÷ spot rate in one year."] },
        { key: "he", label: "Euros with the forward hedge", plain: "Euros with the hedge", pre: "€", unit: "million", ans: "NDkuMDQ=", tol: 0.02,
          mis: [{ v: "NTY=", h: "With the forward, the spot rate in one year does not matter." }],
          hints: ["The forward fixed this amount in task 1."] },
        { key: "diff", label: "Difference", plain: "Difference", pre: "€", unit: "million", ans: "Ni45Ng==", tol: 0.02,
          mis: [{ v: "LTYuOTY=", h: "Enter the difference as a positive number." }],
          hints: ["Unhedged amount − hedged amount."] }
      ],
      mc: {
        q: "What do you answer Jonas?",
        ans: "MQ==",
        options: [
          { t: "He is right: hedging was a mistake, and Voltaq should not hedge next time.", h: "At $1.25/€ the same hedge would have saved €4.24 million. Judge a hedge by what was known when it was made." },
          { t: "The hedge did its job: it fixed €49.04 million in advance. Nobody knew which way the dollar would move, and at $1.25/€ it would have saved €4.24 million." },
          { t: "The bank charged a fee of €6.96 million for the forward.", h: "There is no fee: the difference comes from the spot rate moving, not from the price of the forward." },
          { t: "Next time Voltaq should hedge only when it expects the dollar to weaken.", h: "That is speculation, not hedging." }]
      },
      approach: `<p>Compare the euro amount without a hedge (spot rate in one year) with the amount the forward fixed in advance.</p>`,
      successTitle: "Certainty has two sides",
      success: `<p>A hedge removes the uncertainty in both directions: Voltaq gives up the upside of a strong dollar to be protected against a weak one. Whether that is worth it for a firm is the hedging decision discussed at the end of the chapter.</p>`
    },
    {
      id: "t7", title: "Optional: The second bid",
      mail: { from: "Jonas Brandt, Head of Sales, 10:02", text: "Next deal! We have bid $28 million for a battery contract with a US bus maker. We hear in one year whether we have won, and if we have, they pay right away." },
      body: `<p>A forward is risky here: if the bid fails, Voltaq would have to deliver dollars it never receives. Mia suggests an option: the right, but not the obligation, to sell $28 million in one year at $1.14/€. It costs €0.015 per dollar today. Ignore interest on the premium.</p>`,
      fields: [
        { key: "prem", label: "Option premium", plain: "Premium", pre: "€", unit: "million", ans: "MC40Mg==", tol: 0.005,
          mis: [{ v: "NDIwMDAw", h: "Enter the amount in € million." }, { v: "MC4wMDE1", h: "€0.015 per dollar times $28 million." }],
          hints: ["Premium per dollar × $28 million."] },
        { key: "w125", label: "Bid won, spot rate $1.25/€: euros net of the premium", plain: "Bid won at $1.25/€", pre: "€", unit: "million", ans: "MjQuMTQ=", tol: 0.02,
          mis: [{ v: "MjQuNTY=", h: "Deduct the premium." }, { v: "MjEuOTg=", h: "At $1.25/€ Voltaq exercises the option and sells the dollars at $1.14/€." }],
          hints: ["At $1.25/€ selling at the strike gives more euros than the spot market: exercise. Then deduct the premium."] },
        { key: "w100", label: "Bid won, spot rate $1.00/€: euros net of the premium", plain: "Bid won at $1.00/€", pre: "€", unit: "million", ans: "MjcuNTg=", tol: 0.02,
          mis: [{ v: "Mjg=", h: "Deduct the premium." }, { v: "MjQuMTQ=", h: "At $1.00/€ the spot market gives more euros than the strike: let the option expire." }],
          hints: ["Compare the strike with the spot rate: which gives more euros for $28 million? Then deduct the premium."] },
        { key: "lostf", label: "Bid lost, spot rate $1.00/€: loss if Voltaq had used a short forward on $28 million at $1.1420/€ instead", plain: "Forward loss if the bid fails", pre: "€", unit: "million", ans: "My40OA==", tol: 0.02,
          mis: [{ v: "LTMuNDg=", h: "Enter the loss as a positive number." }, { v: "MC40Mg==", h: "That is the most Voltaq can lose with the option. The question asks about the forward." }],
          hints: ["Under the short forward Voltaq must deliver $28 million it never receives: it buys them at the spot rate. Loss = euros paid − euros received."] }
      ],
      mc: {
        q: "Why is the option the better instrument for this bid?",
        ans: "MA==",
        options: [
          { t: "The exposure is uncertain: the option protects the euros if the bid is won and limits the loss to the premium if it is lost." },
          { t: "The option is free, while a forward costs a fee.", h: "The option costs €0.42 million. A forward has no premium." },
          { t: "The option always gives more euros than the forward.", h: "If the bid is won and the dollar weakens, the forward gives more (€24.52 million versus €24.14 million net)." },
          { t: "With an option Voltaq does not need to watch the exchange rate.", h: "It still has to decide at maturity whether to exercise." }]
      },
      approach: `<p>Exercise the option only if the strike gives more euros than the spot market. Net result = euros received − premium.</p>
        <p>Forward if the bid fails: Voltaq buys $28 million at spot (<span class="f">$28m ÷ S<sub>1</sub></span>) and sells them at the forward rate (<span class="f">$28m ÷ F</span>).</p>`,
      successTitle: "Insurance for an uncertain deal",
      success: `<p>The option costs €0.42 million but leaves the upside open and protects the downside. If the bid fails, the premium is all Voltaq loses, while the forward could cost €3.48 million. Options are made for contingent exposures like this one.</p>`
    }
  ],
  finale: `
    <h1>Your treasury memo</h1>
    <p>You finished the case in about {min} minutes. Ways to hedge the $56 million receivable:</p>
    <table class="given">
      <tr><th>Hedge</th><th class="r">Euros in one year</th><th>Comment</th></tr>
      <tr><td>No hedge</td><td class="r">€44.80m to €56.00m</td><td>depends on the spot rate ($1.25/€ to $1.00/€)</td></tr>
      <tr><td>House bank forward, $1.1420/€</td><td class="r">€49.04m</td><td>fixed, no cash until maturity</td></tr>
      <tr><td>Futures (490 contracts)</td><td class="r">≈ €49.04m</td><td>daily margin calls</td></tr>
      <tr><td>Money market hedge</td><td class="r">€49.04m</td><td>same as the forward (covered interest parity)</td></tr>
      <tr><td class="best">Nordbank forward, $1.1350/€</td><td class="r best">€49.34m</td><td>below parity: take it while it lasts</td></tr>
    </table>
    <p>While the others finish, prepare answers to these questions for the discussion:</p>
    <ol class="rules">
      <li>The forward gives fewer euros (€49.04 million) than today’s spot rate (€50 million). Is this a fee the bank charges?</li>
      <li>Nordbank’s quote lies below parity. How could a bank with no customer business at all make a riskless profit from it?</li>
      <li>Suppose the dollar weakens permanently. Which risk remains for Voltaq’s US business even if every contract is hedged, and how could Voltaq reduce it?</li>
    </ol>`
};
