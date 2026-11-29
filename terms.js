// Business terms: [term, plain meaning, how people say it]. 4 new terms unlock per day, in this order.
// Each block of 4 matches that day's lesson in lessons.js.
const TERMS = [
 // 1 Inversion
 ["Revenue","All the money that comes in from sales, before any costs are taken out.","“Walmart's revenue is over $600 billion a year.”"],
 ["Profit","What's left after paying every cost. Money in minus money out.","“Revenue's up, but profit fell because shipping got pricier.”"],
 ["Downside","The worst realistic result if a decision goes wrong.","“What's the downside if nobody buys it? We lose $500. Fine, let's try.”"],
 ["Pre-mortem","Before starting, imagining the project has already failed and listing why.","“Let's do a pre-mortem: it's a year from now and this flopped. What happened?”"],
 // 2 First principles
 ["COGS","Cost of goods sold: what it directly costs to make the things you sold (materials, factory labour).","“Our COGS on each hoodie is $9, and we sell it for $40.”"],
 ["Margin","Profit as a percentage of the price. 30% margin means you keep 30¢ of every $1.","“Software has 80% margins. Groceries have about 3%.”"],
 ["Bill of materials","A list of every part in a product and what each costs.","“The bill of materials for the battery pack came to $80 per kWh.”"],
 ["Commodity","A basic product that's the same whoever sells it, so price is all that matters (oil, wheat, copper).","“Memory chips became a commodity, and Intel couldn't win on price.”"],
 // 3 Customers
 ["Customer acquisition cost (CAC)","What you spend on ads and sales to win one new customer.","“Our CAC is $40, but each customer is worth $200 to us.”"],
 ["Lifetime value (LTV)","Total profit you expect from one customer over the whole time they stay.","“Prime members have a much higher lifetime value.”"],
 ["Churn","The share of customers who quit or cancel in a period.","“Monthly churn is 5%, so we lose 1 in 20 subscribers a month.”"],
 ["Retention","How many customers keep coming back or keep paying. The opposite of churn.","“Prime has famously high retention: few members cancel.”"],
 // 4 Two-way doors
 ["Bias for action","Preferring to act fast and adjust, rather than waiting for perfect information.","“Bezos wants a bias for action. Most calls are reversible.”"],
 ["MVP","Minimum viable product: the simplest version you can test with real customers.","“Spanx's MVP was pantyhose with the feet cut off.”"],
 ["Iterate","Improve in quick rounds: try, get feedback, fix, repeat.","“Ship it Friday and iterate based on what users say.”"],
 ["Pivot","Changing your business's direction after learning the first plan won't work.","“Instagram pivoted from a check-in app to just photos.”"],
 // 5 Start with $5,000
 ["Bootstrapping","Building a business with your own money and sales, no outside investors.","“Blakely bootstrapped Spanx for 21 years.”"],
 ["Patent","A legal right that stops others copying your invention for about 20 years.","“She wrote her own patent from a textbook to save on lawyers.”"],
 ["Prototype","An early sample built to test whether an idea works.","“The first prototype was ugly, but it proved the idea.”"],
 ["Valuation","What a whole company is judged to be worth.","“Spanx sold at a $1.2 billion valuation.”"],
 // 6 Selling
 ["Cold call","Contacting someone who doesn't know you to try to sell them something.","“She cold-called hosiery mills until one said yes.”"],
 ["Pitch","A short, persuasive explanation of what you're selling and why it matters.","“Her pitch to Neiman Marcus happened in a bathroom.”"],
 ["Objection","A reason a buyer gives for saying no, which you can try to answer.","“The main objection is price. Show them it saves money long-term.”"],
 ["Close","Getting the buyer to actually say yes and commit.","“Great demo, but you never asked for the close.”"],
 // 7 Think big from one store
 ["Market share","Your portion of all sales in your market.","“Walmart grew its market share by opening in towns Kmart ignored.”"],
 ["Economies of scale","Costs per item fall as you make or buy more.","“With 10,000 stores, Walmart gets economies of scale on everything.”"],
 ["Benchmarking","Comparing your business with the best competitors to find what to improve.","“Walton benchmarked every Kmart he walked into.”"],
 ["Supply chain","Every step that gets a product from raw materials to the customer.","“Walmart's supply chain is its secret weapon.”"],
 // 8 Low price, more sales
 ["Markup","How much you add on top of what something cost you, to set the price.","“They buy at $2 and sell at $5, a 150% markup.”"],
 ["Volume","How many units you sell.","“Lower prices, but triple the volume.”"],
 ["Price elasticity","How much sales change when the price changes.","“Underwear turned out very price-elastic: cut 25%, sell 3x more.”"],
 ["Loss leader","Something sold at a loss to get customers in, who then buy other things.","“The $1.50 Costco hot dog is a loss leader.”"],
 // 9 Partners
 ["Equity","Ownership of a company, usually as shares.","“Early employees got equity instead of big salaries.”"],
 ["Shares","Equal slices of a company's ownership that can be bought and sold.","“She owns 1,000 shares of Walmart.”"],
 ["Profit sharing","Giving employees a cut of the company's profits.","“Walmart's profit sharing made some truck drivers rich.”"],
 ["Vesting","Earning your equity gradually over time, so you must stay to get all of it.","“Four-year vesting with a one-year cliff is standard.”"],
 // 10 Keep score
 ["KPI","Key performance indicator: one of the few numbers that shows if you're winning.","“Our main KPI is weekly active users.”"],
 ["Year-over-year (YoY)","Comparing a number with the same period last year.","“Sales are up 12% year-over-year.”"],
 ["Same-store sales","Sales growth only from stores open over a year, so new stores don't flatter the number.","“Same-store sales tell you if the stores are really getting better.”"],
 ["Dashboard","One screen or page showing your key numbers at a glance.","“The first thing she checks each morning is the dashboard.”"],
 // 11 Leverage
 ["Leverage","Getting a large result from a small effort, like a lever lifting a big weight.","“Hiring a great manager is the highest-leverage thing you can do.”"],
 ["Delegation","Handing a task, and the authority to do it, to someone else.","“Founders who can't delegate become the bottleneck.”"],
 ["Bottleneck","The slowest step, which limits the speed of everything else.","“The egg is the bottleneck in the breakfast factory.”"],
 ["Throughput","How much work or product gets finished in a period.","“Fixing the bottleneck doubled our throughput.”"],
 // 12 OKRs
 ["OKR","Objectives and Key Results: a goal plus 3–4 numbers that prove you reached it.","“Google sets OKRs every quarter.”"],
 ["Objective","The direction or goal: where you want to get.","“Our objective: become the default app for students.”"],
 ["Key result","A number showing whether you hit the objective.","“Key result: 10,000 sign-ups by June.”"],
 ["Stretch goal","A goal set deliberately high. Hitting 70% of it is still a win.","“Treat it as a stretch goal. Nobody expects 100%.”"],
 // 13 Quit your core
 ["Strategic inflection point","A moment when a market changes so much that the old strategy stops working.","“Cheap Japanese memory chips were Intel's strategic inflection point.”"],
 ["Core business","The main thing a company does and earns from.","“Selling ads is still Google's core business.”"],
 ["Divest","To sell off or shut down part of a business.","“Intel divested memory chips to focus on processors.”"],
 ["Sunk cost","Money or time already spent that you can't get back. It shouldn't drive future decisions.","“Don't keep going because of sunk cost. Would you start it today?”"],
 // 14 30 days from going under
 ["Cash flow","Money actually moving in and out of the business over time.","“Profitable on paper, but cash flow is negative because customers pay late.”"],
 ["Burn rate","How much cash a company loses each month.","“Our burn rate is $50,000 a month.”"],
 ["Runway","How many months until the money runs out at the current burn rate.","“$300k in the bank and $50k burn: six months of runway.”"],
 ["Bankruptcy","When a company can't pay its debts and a court steps in to sort it out.","“Japan Airlines filed for bankruptcy in 2010.”"],
 // 15 Bet early
 ["R&D","Research and development: spending to invent new products.","“Nvidia poured R&D into CUDA for years before it paid off.”"],
 ["Platform","A product others build on top of, like an app store or an operating system.","“CUDA turned Nvidia's chips into a platform.”"],
 ["Ecosystem","All the developers, partners and products that grow around a platform.","“The iPhone ecosystem keeps people buying Apple.”"],
 ["First-mover advantage","The head start from being first into a new market.","“Nvidia had first-mover advantage in AI chips.”"],
 // 16 Moats
 ["Moat","A lasting advantage that protects a business from competitors.","“Coca-Cola's brand is a moat no one can cross.”"],
 ["Pricing power","Being able to raise prices without losing customers.","“See's has pricing power. It raises prices every year.”"],
 ["Switching costs","The pain, time or money it takes a customer to change to a rival.","“Switching costs keep companies on Microsoft Office.”"],
 ["Brand equity","The extra value a product has just because of its name and reputation.","“The Nike logo has huge brand equity.”"],
 // 17 Stay in your circle
 ["Circle of competence","The areas you truly understand well enough to make good bets in.","“Tech was outside Buffett's circle of competence for decades.”"],
 ["Bubble","When prices rise far above real value because everyone's buying, then crash.","“The dot-com bubble burst in 2000.”"],
 ["Intrinsic value","What a business is really worth, based on the cash it will produce.","“The stock is $50 but its intrinsic value is closer to $80.”"],
 ["Margin of safety","Buying well below what you think something's worth, in case you're wrong.","“At that price there's no margin of safety.”"],
 // 18 Compounding
 ["Compounding","Growth on top of growth: your gains start earning their own gains.","“Compounding is why starting at 20 beats starting at 40.”"],
 ["CAGR","Compound annual growth rate: the average yearly growth over several years.","“Revenue grew at a 25% CAGR over five years.”"],
 ["Reinvest","Putting profits back into the business instead of taking them out.","“Amazon reinvested almost every dollar for 20 years.”"],
 ["Dividend","Part of profits paid out to shareholders, usually in cash.","“Berkshire has paid almost no dividends, preferring to reinvest.”"],
 // 19 Incentives
 ["Incentive","A reward or penalty that drives behaviour.","“Pay per shift, not per hour. Fix the incentive and the problem fixes itself.”"],
 ["Commission","Pay based on how much someone sells.","“Salespeople earn a 10% commission.”"],
 ["Alignment","When everyone's goals and rewards point in the same direction.","“Giving managers shares creates alignment with owners.”"],
 ["Principal-agent problem","When the person doing the work (agent) wants something different from the owner (principal).","“Bonuses for short-term sales create a principal-agent problem.”"],
 // 20 Capital allocation
 ["Capital allocation","Deciding where a company's money goes: invest, buy companies, pay debt, or return it.","“Capital allocation is the CEO's most important job.”"],
 ["Share buyback","A company buying its own shares, so each remaining share owns more.","“Teledyne's buybacks shrank its share count by about 90%.”"],
 ["P/E ratio","Share price divided by earnings per share. A high P/E means investors pay a lot for each $1 of profit.","“When Teledyne's P/E was high, Singleton paid for deals with stock.”"],
 ["Dilution","When new shares are issued and each existing owner's slice gets smaller.","“Raising money again means more dilution for founders.”"],
 // 21 Push decisions down
 ["Decentralization","Letting teams make decisions locally instead of everything going through the top.","“Constellation's decentralization keeps each unit fast.”"],
 ["Business unit","A part of a company run like its own business, with its own results.","“Each business unit has its own boss and its own profit.”"],
 ["Overhead","Ongoing costs not tied to making products: rent, admin, head office.","“Constellation keeps overhead tiny: its head office is barely a few rooms.”"],
 ["Bureaucracy","Layers of rules and approvals that slow things down.","“Every new layer of bureaucracy adds a week to decisions.”"],
 // 22 Buy boring
 ["Vertical market software","Software built for one specific industry, like dental clinics or bus companies.","“Constellation only buys vertical market software.”"],
 ["Niche","A small, specific segment of a market.","“Owning a niche beats being small in a huge market.”"],
 ["ROIC","Return on invested capital: profit earned for every dollar put into the business.","“Leonard tracks ROIC above almost everything.”"],
 ["Hurdle rate","The minimum return a deal must promise before you'll invest.","“That deal doesn't clear our hurdle rate.”"],
 // 23 Amoebas
 ["P&L","Profit and loss statement: a report of revenue, costs and profit over a period.","“Every amoeba has its own P&L.”"],
 ["Fixed cost","A cost that stays the same however much you sell, like rent.","“Rent is a fixed cost, so more customers spread it thinner.”"],
 ["Variable cost","A cost that rises with each unit you make or sell, like materials.","“Coffee beans are a variable cost for a café.”"],
 ["Value added","How much more something is worth after your work than the inputs cost.","“Kyocera measures value added per hour.”"],
 // 24 Turnaround
 ["Turnaround","Rescuing a failing company and returning it to profit.","“Inamori's JAL turnaround took about a year.”"],
 ["Restructuring","Reorganising a company's debts, staff or operations, usually to survive.","“The restructuring cut a third of the jobs.”"],
 ["Break-even","The point where revenue exactly covers costs: no profit, no loss.","“We need 400 customers a month to break even.”"],
 ["Creditor","Someone the company owes money to, like a bank or supplier.","“Creditors took big losses in JAL's bankruptcy.”"],
 // 25 Learn-it-alls
 ["Company culture","The shared habits, values and unwritten rules of how people work together.","“Nadella says culture change was his biggest job.”"],
 ["Growth mindset","Believing skills can be built through effort, rather than being fixed.","“Microsoft hires for growth mindset.”"],
 ["Market capitalization","A public company's total value: share price × number of shares.","“Microsoft's market cap passed $3 trillion.”"],
 ["Cloud computing","Renting computing power and storage over the internet instead of owning servers.","“Azure made Microsoft a cloud computing giant.”"],
 // 26 Partner with rivals
 ["Strategic partnership","Two companies teaming up so both get something they couldn't easily get alone.","“The OpenAI deal was a strategic partnership.”"],
 ["Coopetition","Competing with a company in some areas while cooperating in others.","“Apple and Samsung are a classic case of coopetition: rivals, but Samsung makes iPhone parts.”"],
 ["Open source","Software whose code anyone can see, use and improve for free.","“Linux is open source.”"],
 ["Acquisition","One company buying another.","“The GitHub acquisition cost $7.5 billion.”"],
 // 27 Focus
 ["Product line","The full range of products a company sells.","“Jobs cut Apple's product line by about 70%.”"],
 ["Opportunity cost","What you give up by choosing one option over the next best one.","“The opportunity cost of this project is the one we can't do.”"],
 ["Product-market fit","When a product clearly satisfies a market that wants it, and demand pulls it forward.","“Once we hit product-market fit, sales came without ads.”"],
 ["Positioning","How you want customers to see your product compared with rivals.","“Apple's positioning: premium and simple.”"],
 // 28 Delete the part
 ["Streamline","Make a process simpler and faster by removing unneeded steps.","“We streamlined checkout from five screens to one.”"],
 ["Automation","Using machines or software to do work people used to do.","“Automation before simplification was Tesla's mistake.”"],
 ["Lead time","How long from ordering or starting something until it's ready.","“Cutting steps cut our lead time from 6 weeks to 2.”"],
 ["Lean","A way of working that cuts waste everywhere, pioneered by Toyota.","“The factory runs lean, with almost no spare stock.”"],
 // 29 Flywheel
 ["Flywheel","A loop where each part pushes the next, so growth gets easier over time.","“More customers bring more sellers. That's the Amazon flywheel.”"],
 ["Network effect","When a product gets more valuable as more people use it.","“WhatsApp has a network effect. It's useless if none of your friends use it.”"],
 ["Marketplace","A platform connecting buyers and sellers, taking a cut of each sale.","“eBay and Airbnb are marketplaces.”"],
 ["Take rate","The percentage of each sale a marketplace keeps.","“Apple's App Store take rate is up to 30%.”"],
 // 30 Your playbook
 ["Strategy","The plan for how you'll win, including what you won't do.","“Our strategy is to be cheapest, so we don't do luxury.”"],
 ["Execution","Actually carrying out the plan, well and on time.","“Ideas are cheap. Execution is everything.”"],
 ["Competitive advantage","Something you do better than rivals that customers care about.","“Our competitive advantage is speed.”"],
 ["Long-term thinking","Making decisions for where you'll be in 5–10+ years, not this quarter.","“Long-term thinking let Amazon lose money for years and win.”"],
];
