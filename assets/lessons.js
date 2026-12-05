/* Dollar Matters course content.
   Each lesson is plain data. To add a lesson, fill in a `soon: true` entry with
   `blocks`, `glossary`, `faq` and `quiz` and remove the `soon` flag.

   Block types:
     { t: 'p', x: 'text' }                       paragraph (supports <strong>)
     { t: 'h2', x: 'heading' }                   section heading (shows in "On this page")
     { t: 'card', k: 'insight'|'mistake'|'try', x: 'text' }
     { t: 'example', title, bar: [[pct, 'navy'|'sky'|'azure']], amounts: [[label, value]] }
*/
window.DM_COURSE = [
  {
    id: 'foundations', title: 'Money Foundations', icon: 0,
    summary: 'What money is for, and how to think about it before you spend a dollar.',
    lessons: [
      {
        id: 'foundations-1', title: 'What money is for', min: 5,
        blocks: [
          { t: 'p', x: 'Money is not the goal. It is a tool that turns the work you do today into things you need, things you enjoy, and a cushion for later. Before you learn any budgeting trick, it helps to know what you are actually using money for.' },
          { t: 'h2', x: 'Money does three jobs' },
          { t: 'p', x: 'First, it covers what you need now: housing, food, and getting to work or school. Second, it pays for things you enjoy now, because a life with no room for fun is hard to keep up. Third, it protects and builds your future: a cushion for surprises and a head start on bigger goals.' },
          { t: 'card', k: 'insight', x: 'Every dollar has a job. When you give it one on purpose, you stop wondering where your money went.' },
          { t: 'h2', x: 'Why money feels stressful' },
          { t: 'p', x: 'Most money stress comes from not knowing: not knowing what is coming in, what is going out, or whether a surprise bill would sink you. You do not need to be good at math to fix that. You need a clear picture, and the next lessons help you build one.' },
          { t: 'card', k: 'mistake', x: 'Thinking money is only for people who have a lot of it. The habits matter most when money is tight, because there is less room for surprises.' },
          { t: 'h2', x: 'Start by naming the jobs' },
          { t: 'p', x: 'Write down what you want your money to do over the next year. Rent and food will be on the list. So might a trip, a laptop, or paying off a card.' },
          { t: 'card', k: 'try', x: 'Open a note on your phone and list three things you want your money to do this year. Put a rough price next to each one.' }
        ],
        glossary: [
          ['Income', 'Money you receive, such as pay from a job.'],
          ['Expense', 'Money you spend.'],
          ['Emergency fund', 'Money set aside for surprises, like a car repair or a lost shift.']
        ],
        faq: [
          ['Do I need a lot of money to start?', 'No. The habits work the same at any amount, and starting small is how most people begin.'],
          ['Is it bad to spend on things I enjoy?', 'No. Spending on things you enjoy is part of a plan you can stick with. The goal is to choose it on purpose.']
        ],
        quiz: [
          { p: 'Which best describes what money is?', o: ['A score for how successful you are', 'A tool for covering needs, enjoying life and preparing for later', 'Something to avoid thinking about', 'Only useful once you earn a lot'], a: 1, why: 'Money is a tool. Its three jobs are covering needs, paying for things you enjoy, and preparing for the future.' },
          { p: 'Which of these is a way of giving your dollars a job?', o: ['Checking your balance once a month', 'Deciding ahead of time what part goes to rent, fun and savings', 'Spending first and seeing what is left', 'Keeping all of it in cash'], a: 1, why: 'Deciding in advance is what gives each dollar a job, instead of finding out afterward where it went.' },
          { p: 'A friend says budgeting is only for people with lots of money. What is the best reply?', o: ['Right, wait until you earn more', 'The habits matter most when money is tight, because there is less room for surprises', 'It only matters if you have debt', 'Budgeting does not really work'], a: 1, why: 'When money is tight, one surprise can cause real trouble, so having a plan matters even more.' }
        ]
      },
      {
        id: 'foundations-2', title: 'Income, expenses and net worth', min: 6,
        blocks: [
          { t: 'p', x: 'Three numbers describe almost everything about your money: what comes in, what goes out, and what you are worth on paper. You can find all three in about ten minutes.' },
          { t: 'h2', x: 'Income and expenses: the two sides' },
          { t: 'p', x: '<strong>Income</strong> is everything that comes in: paychecks, side gigs, and gifts you can count on. <strong>Expenses</strong> are everything that goes out. If income is bigger than expenses, you have room to save. If it is smaller, the gap gets covered by debt or by your savings, and neither lasts.' },
          { t: 'card', k: 'insight', x: 'The gap between income and expenses matters more than the size of either number.' },
          { t: 'h2', x: 'Fixed and variable expenses' },
          { t: 'p', x: '<strong>Fixed</strong> expenses stay about the same each month, like rent or a phone plan. <strong>Variable</strong> expenses move around, like groceries and eating out. Variable ones are where you can change things fastest.' },
          { t: 'h2', x: 'Net worth: a snapshot' },
          { t: 'p', x: '<strong>Net worth</strong> is what you own minus what you owe. Add up your assets, such as cash and savings, then subtract your debts, such as a student loan or card balance. It can be negative early on, especially with student loans, and that is normal. What matters is the direction it moves over time.' },
          { t: 'example', title: 'Example', amounts: [['What you own', '$3,500'], ['What you owe', '$2,000'], ['Net worth', '$1,500']] },
          { t: 'card', k: 'mistake', x: 'Judging yourself by one month of net worth. Check it every few months and look at the trend.' },
          { t: 'card', k: 'try', x: 'List what you own and what you owe today, then subtract. Write the number down with today\'s date so you can compare it in three months.' }
        ],
        glossary: [
          ['Net worth', 'Everything you own minus everything you owe.'],
          ['Fixed expense', 'A cost that stays about the same each month, like rent.'],
          ['Variable expense', 'A cost that changes from month to month, like groceries.']
        ],
        faq: [
          ['Is a negative net worth bad?', 'Not necessarily. Many people start out negative because of student loans. What you want to see is the number rising over time.'],
          ['Do I count my car as something I own?', 'Yes, at what you could sell it for, not what you paid. If you still owe a loan on it, subtract that too.']
        ],
        quiz: [
          { p: 'You have $4,000 in savings and owe $1,500 on a credit card. What is your net worth?', o: ['$1,500', '$2,500', '$4,000', '$5,500'], a: 1, why: '$4,000 minus $1,500 is $2,500.' },
          { p: 'Which of these is a variable expense?', o: ['Rent', 'A phone plan', 'Groceries', 'A fixed loan payment'], a: 2, why: 'Groceries change from month to month. The others stay about the same.' },
          { p: 'If your income is smaller than your expenses, what usually happens?', o: ['The gap gets covered by debt or savings', 'Nothing, it balances out', 'Your expenses shrink on their own', 'Your net worth goes up'], a: 0, why: 'A gap has to be covered somehow, and that is usually borrowing or using up savings.' }
        ]
      },
      {
        id: 'foundations-3', title: 'Needs, wants and trade-offs', min: 6,
        blocks: [
          { t: 'p', x: 'Every budget, however simple, rests on one question: is this spending something I need, or something I want? Getting good at that question is most of the skill.' },
          { t: 'h2', x: 'Needs: costs with real consequences' },
          { t: 'p', x: 'A <strong>need</strong> is something you cannot skip without real consequences: a place to live, food, transportation to work or school, basic health care, and minimum debt payments.' },
          { t: 'h2', x: 'Wants: things that make life better' },
          { t: 'p', x: 'A <strong>want</strong> improves your life but could pause: eating out, streaming, new clothes, trips. Wants are not bad. They are the part of your spending you get to choose.' },
          { t: 'card', k: 'insight', x: 'Many things sit in between. You need food, but not the delivery fee. You need a phone, but not the newest model.' },
          { t: 'h2', x: 'Trade-offs' },
          { t: 'p', x: 'Every dollar spent on one thing is a dollar not spent on another. A <strong>trade-off</strong> is not a loss when you choose it on purpose. Skipping two dinners out can pay for the concert you actually care about.' },
          { t: 'card', k: 'mistake', x: 'Calling a want a need when money gets tight. Ask yourself what would really happen if you skipped it for a month.' },
          { t: 'card', k: 'try', x: 'Look at last month\'s spending and mark each item N for need or W for want. Pick one want to trim and one to protect.' }
        ],
        glossary: [
          ['Need', 'Spending you cannot skip without real consequences.'],
          ['Want', 'Spending that improves your life but could pause.'],
          ['Trade-off', 'Choosing one use of money means giving up another.']
        ],
        faq: [
          ['Are subscriptions a need or a want?', 'Almost always a want, unless you need one for work or school.'],
          ['What about things that are a bit of both?', 'Split them. The basic version can be a need and the upgrade a want.']
        ],
        quiz: [
          { p: 'Which of these is the best example of a need?', o: ['A streaming subscription', 'Groceries', 'New sneakers', 'Concert tickets'], a: 1, why: 'Food is something you cannot skip. The others could pause without real consequences.' },
          { p: 'A friend\'s phone works fine, but they want the newest model. That is best described as:', o: ['A need', 'A want', 'A debt', 'An emergency'], a: 1, why: 'A working phone covers the need. Upgrading is a want.' },
          { p: 'What is a trade-off?', o: ['Choosing one use of money means giving up another', 'A fee a bank charges', 'Selling something you own', 'A type of tax'], a: 0, why: 'Because money is limited, spending on one thing means not spending on another.' }
        ]
      },
      {
        id: 'foundations-4', title: 'Setting a financial goal', min: 5,
        blocks: [
          { t: 'p', x: 'Goals turn vague worry into a plan. A good one takes five minutes to write and makes every later money decision easier.' },
          { t: 'h2', x: 'Make it specific' },
          { t: 'p', x: '"Save more" is a wish. "Save $600 for a laptop by August" is a goal. A good goal has an amount, a deadline, and a reason you care about it.' },
          { t: 'h2', x: 'Do the math backward' },
          { t: 'p', x: 'Divide the amount by the months you have. If that number feels too big, move the deadline or lower the amount before you give up on it.' },
          { t: 'example', title: 'Example: a $600 laptop', amounts: [['Goal', '$600'], ['Months', '6'], ['Per month', '$100']] },
          { t: 'card', k: 'insight', x: 'A goal you can finish in a few months builds the habit faster than a huge goal that feels far away.' },
          { t: 'h2', x: 'Make it automatic' },
          { t: 'p', x: 'Move the money on payday, before you can spend it. Many banks let you schedule a transfer to a separate savings account.' },
          { t: 'card', k: 'mistake', x: 'Setting a goal with no deadline. Without one there is no way to tell whether you are on track.' },
          { t: 'card', k: 'try', x: 'Pick one goal. Write the amount, the deadline and the monthly number, then set up a transfer for your next payday.' }
        ],
        glossary: [
          ['Goal', 'A specific amount of money you want by a specific date.'],
          ['Automatic transfer', 'A payment your bank moves for you on a schedule.'],
          ['Savings account', 'A bank account meant for money you are not spending right away.']
        ],
        faq: [
          ['How many goals should I have at once?', 'One to three. More than that and each one gets too little.'],
          ['What if I miss a month?', 'Spread the missed amount over the remaining months, or push the deadline a little. Do not drop the goal.']
        ],
        quiz: [
          { p: 'Which of these is a well-formed goal?', o: ['Save more', 'Save $600 for a laptop by August', 'Be rich someday', 'Spend less'], a: 1, why: 'It has an amount, a deadline and a purpose.' },
          { p: 'You want to save $900 in 9 months. How much is that per month?', o: ['$50', '$100', '$150', '$900'], a: 1, why: '$900 divided by 9 months is $100 a month.' },
          { p: 'What makes saving automatic?', o: ['Checking your balance every day', 'Scheduling a transfer on payday', 'Saving whatever is left at month end', 'Keeping cash at home'], a: 1, why: 'A scheduled transfer moves the money before you have a chance to spend it.' }
        ]
      },
      {
        id: 'foundations-5', title: 'The order of financial priorities', min: 6,
        blocks: [
          { t: 'p', x: 'When money is limited, the order you use it in matters. Here is a common order that works for many people, and the reason behind each step.' },
          { t: 'h2', x: 'A sensible order' },
          { t: 'p', x: 'Cover your needs first. Then build a small starter emergency fund. Then pay off high-interest debt. Then grow the emergency fund to a few months of basic costs. Then invest for the long term.' },
          { t: 'h2', x: 'Why the starter fund comes first' },
          { t: 'p', x: 'Surprises are certain; only the timing is unknown. A small cushion, even $500 to $1,000, keeps a flat tire from turning into a credit card balance.' },
          { t: 'card', k: 'mistake', x: 'Skipping the starter fund to attack debt. Without a cushion, the next surprise lands right back on the card.' },
          { t: 'h2', x: 'Debt, then the bigger picture' },
          { t: 'p', x: '<strong>High-interest debt</strong>, like most credit card balances, often costs more each year than savings or investments earn. That is why paying it down comes before investing. Once it is gone, build the fuller emergency fund and start investing for long-term goals such as retirement.' },
          { t: 'card', k: 'insight', x: 'If your employer matches contributions to a retirement account, many people take at least the match, because it is extra pay.' },
          { t: 'card', k: 'try', x: 'Write the five steps in order on a sticky note. Circle the one you are on right now.' }
        ],
        glossary: [
          ['Emergency fund', 'Money set aside for surprises so they do not become debt.'],
          ['Interest', 'The cost of borrowing money, or the money you earn on savings.'],
          ['Employer match', 'Extra money an employer adds when you contribute to a retirement account.']
        ],
        faq: [
          ['Do I have to follow this order exactly?', 'No. It is a guide. Your situation may call for changes, such as a different cushion size.'],
          ['How big should a full emergency fund be?', 'A common target is three to six months of basic costs. A starter fund is much smaller.']
        ],
        quiz: [
          { p: 'Which usually comes first?', o: ['Investing for retirement', 'A small starter emergency fund', 'A vacation fund', 'Paying off a low-interest loan early'], a: 1, why: 'A small cushion keeps small surprises from becoming debt.' },
          { p: 'Why does high-interest debt get priority over investing?', o: ['It is always the smallest balance', 'It often costs more than savings or investments earn', 'It is required by law', 'It improves your net worth fastest on paper'], a: 1, why: 'A card charging 25% a year is hard for any investment to beat.' },
          { p: 'What is an employer match?', o: ['Extra money your employer adds when you contribute to a retirement account', 'A loan from your employer', 'A tax on your paycheck', 'A yearly bonus'], a: 0, why: 'It is extra pay for contributing, which is why many people take at least the full match.' }
        ]
      }
    ]
  },
  {
    id: 'budgeting', title: 'Budgeting', icon: 1,
    summary: 'A plan for every paycheck that you will actually follow.',
    lessons: [
      {
        id: 'budgeting-1', title: 'Why budgets fail', min: 6,
        blocks: [
          { t: 'p', x: 'Almost everyone has started a budget and quit. That usually says more about the budget than about you. Here are the three most common reasons budgets fall apart, and how to avoid each one.' },
          { t: 'h2', x: 'Reason 1: Too many categories' },
          { t: 'p', x: 'A budget with thirty categories needs thirty decisions every time you spend. By week two it feels like a second job. A few broad buckets are easier to keep up and almost as useful.' },
          { t: 'card', k: 'insight', x: 'A simple budget you follow beats a perfect one you quit.' },
          { t: 'h2', x: 'Reason 2: It is built for a perfect month' },
          { t: 'p', x: 'Real months have a birthday, a repair, a busy week with no time to cook. A budget with no room for any of that breaks the first time life happens. Leave a little slack, and plan for the irregular costs you already know about.' },
          { t: 'card', k: 'mistake', x: 'Giving up after one bad week. One overspent week does not break a budget. Adjust and keep going.' },
          { t: 'h2', x: 'Reason 3: It feels like punishment' },
          { t: 'p', x: 'If a budget leaves no room for anything you enjoy, you will eventually rebel against it. A good plan includes money for fun on purpose, so you can spend it without guilt.' },
          { t: 'card', k: 'try', x: 'Think of the last budget you tried. Write down which of the three reasons ended it, then keep that in mind for the next lesson.' }
        ],
        glossary: [
          ['Budget', 'A plan for how you will use your money before you spend it.'],
          ['Category', 'A group of similar spending, like groceries or transportation.'],
          ['Slack', 'Room in a budget for things that do not go as planned.']
        ],
        faq: [
          ['How many categories should I use?', 'Start with three to five broad ones. You can always split them later if you need more detail.'],
          ['What if I overspend one week?', 'Look at what happened, adjust next week, and keep going. One week does not decide the month.']
        ],
        quiz: [
          { p: 'Which is a common reason budgets fail?', o: ['They have too few categories', 'They have so many categories they are tiring to keep up', 'They include money for fun', 'They are written down'], a: 1, why: 'Too much detail makes budgets hard to maintain.' },
          { p: 'Why should a budget leave some slack?', o: ['Real months include surprises', 'It makes the math easier', 'Banks require it', 'It lowers your income'], a: 0, why: 'A budget with no room for surprises breaks the first time something unplanned happens.' },
          { p: 'You overspend one week. What is the best response?', o: ['Quit budgeting', 'Adjust and keep going', 'Skip the next month', 'Hide the numbers'], a: 1, why: 'One week does not decide the month. Adjust and continue.' }
        ]
      },
      {
        id: 'budgeting-2', title: 'The 50/30/20 starting point', min: 6,
        blocks: [
          { t: 'p', x: 'Most budgets fail for the same reason: they ask you to track thirty categories, and you quit by week two. The 50/30/20 rule gives you <strong>three buckets</strong> instead, so you can set up a working budget in about ten minutes.' },
          { t: 'p', x: 'Here is the whole idea. Take your <strong>take-home pay</strong>, send half to <strong>needs</strong>, thirty percent to <strong>wants</strong>, and the last twenty percent to <strong>savings and debt</strong>. Three steps. Learn them in order.' },
          { t: 'h2', x: 'Step 1: Start with take-home pay' },
          { t: 'p', x: 'Use the money that actually lands in your account after taxes and payroll deductions, not the salary on paper. If you take home $2,400 a month, that is the number you split. If your income changes from month to month, plan around your lowest recent month so the budget never depends on a good one.' },
          { t: 'card', k: 'insight', x: 'Decide the split <strong>before</strong> the money arrives. When savings leaves your account first, whatever remains in the wants bucket is yours to spend without guilt.' },
          { t: 'h2', x: 'Step 2: Fill the three buckets' },
          { t: 'p', x: '<strong>Needs</strong> are costs you cannot skip without real consequences: rent, groceries, transportation to work or school, insurance, and minimum debt payments. <strong>Wants</strong> make life better but could pause: eating out, streaming, hobbies, new clothes. The last 20% is for your future: an emergency fund first, then extra debt payments and investing.' },
          { t: 'example', title: 'Example: $2,400 take-home pay', bar: [[50, 'navy'], [30, 'sky'], [20, 'azure']], amounts: [['Needs', '$1,200'], ['Wants', '$720'], ['Savings and debt', '$480']] },
          { t: 'card', k: 'mistake', x: 'Filing a subscription you barely use under needs. If you could cancel it this month without real consequences, it is a want, and it belongs in the 30%.' },
          { t: 'h2', x: 'Step 3: Adjust it to your life' },
          { t: 'p', x: 'The rule is a starting point, not a law. If rent pushes your needs to 60%, trim wants before you touch savings. If you are paying off high-interest debt, you may shrink wants for a while. What matters is that all three buckets exist and the savings bucket never drops to zero.' },
          { t: 'card', k: 'try', x: 'Take last month\'s take-home pay and multiply it by 0.5, 0.3 and 0.2. Then compare each result with what you actually spent in that bucket. The gap is your first adjustment.' }
        ],
        glossary: [
          ['Take-home pay', 'What you actually receive after taxes and deductions come out of your paycheck. Also called net pay.'],
          ['Needs', 'Spending you cannot skip without real consequences, such as rent, groceries and insurance.'],
          ['Wants', 'Spending that improves your life but could pause if money gets tight.'],
          ['Minimum payment', 'The smallest amount a lender requires each month to keep a loan or card in good standing.']
        ],
        faq: [
          ['Does 50/30/20 work on a low income?', 'It can, but needs often take more than half. When that happens, keep the savings bucket small but alive, even 5%, and shrink wants first. The habit matters more than hitting the exact percentages.'],
          ['Do loan payments count as needs or savings?', 'The minimum payment is a need, because you have to make it. Anything you pay above the minimum counts toward the 20% bucket.'],
          ['Is it based on gross or take-home pay?', 'Take-home pay, the amount that lands in your account after taxes. That is the money you actually get to allocate.']
        ],
        quiz: [
          { p: 'Under the 50/30/20 rule, where does your monthly rent belong?', o: ['Needs (50%)', 'Wants (30%)', 'Savings and debt (20%)', 'It depends on how nice the apartment is'], a: 0, why: 'Housing is a need. If rent is more than your needs share allows, trim wants before you touch savings.' },
          { p: 'You take home $3,000 a month. How much goes to the savings and debt bucket?', o: ['$300', '$600', '$900', '$1,500'], a: 1, why: '20% of $3,000 is $600. Needs would be $1,500 and wants $900.' },
          { p: 'Which of these is the best example of a want?', o: ['Your minimum student loan payment', 'Groceries', 'A streaming subscription you rarely watch', 'Renters insurance'], a: 2, why: 'You could cancel a streaming service without real consequences, so it belongs in the 30%.' }
        ]
      },
      {
        id: 'budgeting-3', title: 'Tracking where it goes', min: 6,
        blocks: [
          { t: 'p', x: 'A plan only works if it matches what you actually spend. Tracking gives you that picture. You do not need to do it forever. A few weeks is enough to learn a lot.' },
          { t: 'h2', x: 'Start with 30 days of real data' },
          { t: 'p', x: 'Look back through the last month of bank and card statements. Most banks let you download them or see them in the app. Put each purchase into one of a few broad groups: needs, wants, and savings or debt.' },
          { t: 'card', k: 'insight', x: 'You are not judging yourself. You are collecting information, the same way you would check a map before a trip.' },
          { t: 'h2', x: 'Look for the surprises' },
          { t: 'p', x: 'Most people find one or two things that cost more than they expected: small purchases that add up, or a subscription they forgot. Those are the easiest places to make a change.' },
          { t: 'card', k: 'mistake', x: 'Skipping the cash and small purchases. Five-dollar items feel like nothing, but twenty of them is a hundred dollars.' },
          { t: 'h2', x: 'Make it a ten-minute weekly habit' },
          { t: 'p', x: 'Once a week, open your accounts, glance at the last seven days, and ask whether anything surprised you. Ten minutes is enough. The goal is to notice early, not to catch every dollar.' },
          { t: 'card', k: 'try', x: 'Pick a day and time each week for a ten-minute money check, and put it in your calendar with a reminder.' }
        ],
        glossary: [
          ['Statement', 'A summary of everything that went in and out of an account during a period.'],
          ['Tracking', 'Recording what you spend so you can see where your money goes.'],
          ['Subscription', 'A service you pay for on a regular schedule until you cancel it.']
        ],
        faq: [
          ['Do I need an app?', 'No. Bank statements, a notes app or a spreadsheet all work. Use whatever you will actually open.'],
          ['How long should I track?', 'A month gives you a good picture. After that, a quick weekly check is enough for most people.']
        ],
        quiz: [
          { p: 'What is the first step in tracking your spending?', o: ['Cancel everything', 'Look at the last month of statements and group purchases', 'Open a new bank account', 'Buy a budgeting app'], a: 1, why: 'Real data from the past month shows where your money actually goes.' },
          { p: 'Why include small purchases when you track?', o: ['They never matter', 'They can add up to a lot', 'Banks require it', 'They are always needs'], a: 1, why: 'Many small purchases can add up to a meaningful amount over a month.' },
          { p: 'How often is a quick money check a good habit?', o: ['Once a year', 'Once a week', 'Only when you are stressed', 'Never'], a: 1, why: 'A short weekly check lets you notice problems early.' }
        ]
      },
      {
        id: 'budgeting-4', title: 'Sinking funds for irregular costs', min: 7,
        blocks: [
          { t: 'p', x: 'Some costs do not show up every month: a yearly subscription, car registration, holiday gifts. Because they are irregular, they feel like surprises, even though you know they are coming. A sinking fund fixes that.' },
          { t: 'h2', x: 'What a sinking fund is' },
          { t: 'p', x: 'A <strong>sinking fund</strong> is money you set aside a little at a time for a cost you know is coming. When the bill arrives, the money is already there, so it does not wreck your month.' },
          { t: 'h2', x: 'How to set one up' },
          { t: 'p', x: 'List your irregular costs for the year and add up what each will be. Divide the total by twelve. That is the amount to set aside each month.' },
          { t: 'example', title: 'Example: a $360 yearly cost', amounts: [['Yearly cost', '$360'], ['Months', '12'], ['Set aside monthly', '$30']] },
          { t: 'card', k: 'insight', x: 'A sinking fund turns a big, scary bill into a small, boring monthly habit.' },
          { t: 'h2', x: 'Where to keep it' },
          { t: 'p', x: 'Keep sinking fund money apart from your everyday spending, such as in a separate savings account or a labeled sub-account, so it does not get spent by accident.' },
          { t: 'card', k: 'mistake', x: 'Mixing the money into your checking account. If it looks available, it will get spent.' },
          { t: 'card', k: 'try', x: 'List three irregular costs you expect in the next year. Write the amount and month for each, then divide by the months you have left.' }
        ],
        glossary: [
          ['Sinking fund', 'Money set aside gradually for a known future cost.'],
          ['Irregular expense', 'A cost that does not happen every month.'],
          ['Sub-account', 'A labeled section inside a bank account for a specific purpose.']
        ],
        faq: [
          ['Is a sinking fund the same as an emergency fund?', 'No. A sinking fund is for costs you know are coming. An emergency fund is for surprises.'],
          ['What if I cannot afford to save for everything?', 'Start with the biggest or earliest cost. Even a partial fund makes the bill easier to handle.']
        ],
        quiz: [
          { p: 'What is a sinking fund?', o: ['Money set aside gradually for a known future cost', 'A type of loan', 'A fee for overdrawing an account', 'A retirement account'], a: 0, why: 'You save a little at a time so the money is ready when the cost arrives.' },
          { p: 'A cost of $480 is due in 12 months. How much should you set aside each month?', o: ['$20', '$30', '$40', '$48'], a: 2, why: '$480 divided by 12 is $40 a month.' },
          { p: 'Why keep sinking fund money separate from your everyday account?', o: ['It earns more interest', 'So it does not get spent by accident', 'It is required by law', 'It lowers your taxes'], a: 1, why: 'Money that looks available tends to get spent.' }
        ]
      }
    ]
  },
  {
    id: 'banking', title: 'Banking', icon: 2,
    summary: 'Accounts, fees and where your money is safest.',
    lessons: [
      {
        id: 'banking-1', title: 'Checking vs savings', min: 7,
        blocks: [
          { t: 'p', x: 'Most people open a checking account first and a savings account second, and many never learn why both exist. They do different jobs. Once you see the difference, deciding where each dollar should sit gets much easier.' },
          { t: 'h2', x: 'Checking: money you are about to use' },
          { t: 'p', x: 'A <strong>checking account</strong> is built for spending. Your paycheck lands there, and your debit card, bill payments and transfers come out of it. It is designed to move money easily, so it usually pays little or no interest.' },
          { t: 'h2', x: 'Savings: money you are not about to use' },
          { t: 'p', x: 'A <strong>savings account</strong> is built for holding money. It pays interest, and it is a little harder to spend by accident because there is usually no debit card attached. That small bit of friction is a feature.' },
          { t: 'example', title: 'Example: one paycheck, two accounts', amounts: [['Lands in checking', '$1,800'], ['Bills and spending this month', '$1,300'], ['Moved to savings', '$500']] },
          { t: 'card', k: 'insight', x: 'Think of checking as your wallet and savings as your cushion. Keep roughly one month of spending in checking, and let the rest of your cushion sit in savings where it can earn interest.' },
          { t: 'h2', x: 'How much belongs in each' },
          { t: 'p', x: 'Keep enough in checking to cover your bills and normal spending until the next paycheck, plus a small buffer so you never overdraw. Everything beyond that is a candidate for savings. There is no perfect number, only a cushion that lets you stop worrying about the next bill.' },
          { t: 'card', k: 'mistake', x: 'Leaving a large balance in checking for months. It earns almost nothing, and it is easy to spend without noticing.' },
          { t: 'card', k: 'try', x: 'Look at your checking balance today. Subtract what you need for the next month. Whatever is left over could be sitting in savings.' }
        ],
        glossary: [
          ['Checking account', 'An account for everyday spending, bills and getting paid.'],
          ['Savings account', 'An account for holding money you do not need right away, which pays interest.'],
          ['Interest', 'Money a bank pays you for keeping your money with them.'],
          ['Overdraft', 'Spending more than you have in your account, which often triggers a fee.']
        ],
        faq: [
          ['Do I need both accounts?', 'Most people benefit from both. Checking handles daily life, and savings keeps your cushion separate so it does not get spent.'],
          ['Can I use my savings account for bills?', 'You can transfer money to checking when you need it. Keeping them separate just makes it harder to spend your cushion by accident.']
        ],
        quiz: [
          { p: 'What is a checking account mainly for?', o: ['Everyday spending and bills', 'Long-term investing', 'Borrowing money', 'Building a credit score'], a: 0, why: 'Checking is designed to move money in and out easily.' },
          { p: 'Why do many people prefer a savings account for their cushion?', o: ['It has no rules at all', 'It pays interest and is harder to spend by accident', 'It lowers your taxes', 'It never needs a bank'], a: 1, why: 'Interest helps your money grow, and the small friction protects it from impulse spending.' },
          { p: 'A large balance has sat in checking for months. What is a sensible move?', o: ['Leave it, since it is safe', 'Move the extra to savings where it can earn interest', 'Withdraw it all in cash', 'Close the account'], a: 1, why: 'Money you will not use soon works harder in savings.' }
        ]
      },
      {
        id: 'banking-2', title: 'High-yield savings accounts', min: 6,
        blocks: [
          { t: 'p', x: 'Not all savings accounts pay the same. Two accounts that look identical can pay interest rates that differ by many times over. A <strong>high-yield savings account</strong> is simply a savings account that pays a much better rate, and it takes about fifteen minutes to open one.' },
          { t: 'h2', x: 'Why the rates differ' },
          { t: 'p', x: 'Traditional banks with many branches have large costs, and they often pay very little on savings. Many online banks have no branches, so they can pass savings along as a higher rate. Both kinds can be insured and safe. The difference is the interest you earn.' },
          { t: 'h2', x: 'APY: the number to compare' },
          { t: 'p', x: '<strong>APY</strong> stands for annual percentage yield. It is the amount you would earn in a year, including interest earned on your interest. When you compare accounts, compare the APY, not the marketing language around it.' },
          { t: 'example', title: 'Example: $2,000 for one year at different rates (illustrative)', amounts: [['At 0.5% APY', '$10'], ['At 4% APY', '$80'], ['Difference', '$70']] },
          { t: 'card', k: 'insight', x: 'High-yield rates are variable, which means they can rise and fall over time. Compare current rates before you open one, and check back once or twice a year.' },
          { t: 'h2', x: 'What to check before you open one' },
          { t: 'p', x: 'Confirm the bank is FDIC insured, or that a credit union is NCUA insured. Look for monthly fees and minimum balances. Make sure you can easily link it to your checking account so transfers are simple.' },
          { t: 'card', k: 'mistake', x: 'Chasing a rate that is only an introductory offer. Read whether the rate drops after a few months.' },
          { t: 'card', k: 'try', x: 'Find your current savings account\'s APY. Then look up two online banks and compare. If yours is far lower, moving your cushion is worth fifteen minutes.' }
        ],
        glossary: [
          ['High-yield savings account', 'A savings account that pays a much higher interest rate than a typical one.'],
          ['APY', 'Annual percentage yield: what you earn in a year, including interest on your interest.'],
          ['Variable rate', 'A rate that can change over time.'],
          ['Online bank', 'A bank that operates mostly or entirely online, often with lower costs and higher rates.']
        ],
        faq: [
          ['Are online banks safe?', 'If the bank is FDIC insured, your deposits are protected up to the limit, the same as at a branch bank. Always confirm insurance before you deposit.'],
          ['Is my interest taxed?', 'Yes. Interest you earn is generally taxable income, though the amounts are usually small for beginners.']
        ],
        quiz: [
          { p: 'What does APY tell you?', o: ['How much a bank charges in fees', 'What you would earn in a year, including interest on interest', 'Your credit score', 'The bank\'s total deposits'], a: 1, why: 'APY is the standard number for comparing savings rates.' },
          { p: 'Why can online banks pay higher rates?', o: ['They skip insurance', 'They often have lower costs and pass savings to customers', 'They lend to riskier borrowers only', 'They are not regulated'], a: 1, why: 'Fewer branches means lower costs, which can fund better rates.' },
          { p: 'Which should you confirm before opening a high-yield account?', o: ['That it is FDIC or NCUA insured', 'That it has a branch nearby', 'That it offers a paper checkbook', 'That the logo looks professional'], a: 0, why: 'Deposit insurance is what protects your money if the institution fails.' }
        ]
      },
      {
        id: 'banking-3', title: 'Fees and how to avoid them', min: 8,
        blocks: [
          { t: 'p', x: 'Bank fees look small, but they add up. A few dollars here and there can quietly cost you well over a hundred dollars in a year. The good news is that nearly every common fee is avoidable once you know what to look for.' },
          { t: 'h2', x: 'The fees that catch people' },
          { t: 'p', x: '<strong>Monthly maintenance fees</strong> are charged just for having the account, often unless you keep a minimum balance or set up direct deposit. <strong>Overdraft fees</strong> are charged when you spend more than you have. <strong>ATM fees</strong> are charged for using a machine outside your bank\'s network. <strong>Minimum balance fees</strong> hit you when your balance dips below a set amount.' },
          { t: 'example', title: 'Example: a year of avoidable fees', amounts: [['Monthly fee ($8 x 12)', '$96'], ['Two overdrafts ($30 each)', '$60'], ['Eight out-of-network ATM uses ($4 each)', '$32'], ['Total', '$188']] },
          { t: 'card', k: 'insight', x: 'Many accounts have no monthly fee at all. If your account charges one, it is worth asking whether a free option exists at the same bank or somewhere else.' },
          { t: 'h2', x: 'How to avoid each one' },
          { t: 'p', x: 'Pick an account with no monthly fee, or learn the exact condition that waives it. Turn on balance alerts so you see a low balance before you overdraw. Use your bank\'s own ATMs, or choose a bank that refunds out-of-network ATM fees. Ask your bank how overdraft protection works, and whether you can set it to decline a purchase instead of charging a fee.' },
          { t: 'card', k: 'mistake', x: 'Never reading the fee schedule. Every bank publishes one, and it tells you exactly what you could be charged.' },
          { t: 'h2', x: 'What to do if you are charged' },
          { t: 'p', x: 'If you were charged a fee you did not expect, call and ask for a refund. Banks often reverse a first-time fee when you ask politely. It costs nothing to try.' },
          { t: 'card', k: 'try', x: 'Search for your bank\'s fee schedule and find the monthly fee, overdraft fee and out-of-network ATM fee. Write down how to avoid each.' }
        ],
        glossary: [
          ['Maintenance fee', 'A monthly charge for keeping an account open.'],
          ['Overdraft fee', 'A charge when you spend more than your balance.'],
          ['Out-of-network ATM', 'A cash machine that does not belong to your bank, which may charge a fee.'],
          ['Fee schedule', 'The bank\'s official list of everything it can charge you.']
        ],
        faq: [
          ['Can I ask a bank to refund a fee?', 'Yes. Many banks refund a fee once, especially for a customer in good standing. A short, polite call is worth it.'],
          ['What is the simplest way to avoid fees?', 'Choose an account with no monthly fee, turn on low balance alerts, and use in-network ATMs.']
        ],
        quiz: [
          { p: 'Which fee is charged for spending more than you have?', o: ['Maintenance fee', 'Overdraft fee', 'ATM fee', 'Wire fee'], a: 1, why: 'An overdraft happens when a purchase exceeds your balance.' },
          { p: 'What is a good first step to avoid a monthly maintenance fee?', o: ['Ignore the statement', 'Pick an account with no monthly fee or learn how to waive it', 'Keep your balance at zero', 'Use only cash'], a: 1, why: 'Many accounts have no monthly fee, and others waive it under simple conditions.' },
          { p: 'You were charged a fee you did not expect. What can you do?', o: ['Nothing, it is final', 'Call and politely ask for a refund', 'Close the account at once', 'Pay it twice'], a: 1, why: 'Banks often reverse a first-time fee when asked.' }
        ]
      },
      {
        id: 'banking-4', title: 'Is my money safe?', min: 6,
        blocks: [
          { t: 'p', x: 'Handing your money to a bank takes some trust. In the United States, that trust is backed by government deposit insurance. Understanding how it works lets you keep your money safe without worrying about it.' },
          { t: 'h2', x: 'FDIC insurance' },
          { t: 'p', x: 'The Federal Deposit Insurance Corporation, or <strong>FDIC</strong>, insures deposits at member banks. The standard coverage is <strong>$250,000 per depositor, per insured bank, for each account ownership category</strong>. If an insured bank fails, you are paid back up to that limit.' },
          { t: 'h2', x: 'Credit unions have their own version' },
          { t: 'p', x: 'Credit unions are insured by the <strong>NCUA</strong>, the National Credit Union Administration, with the same $250,000 standard limit per person, per credit union, per ownership category. Both are backed by the federal government.' },
          { t: 'example', title: 'Example: what is covered', amounts: [['$20,000 in savings at one insured bank', 'Fully covered'], ['$250,000 in one single account', 'Fully covered'], ['$300,000 in one single account at one bank', '$50,000 above the limit']] },
          { t: 'card', k: 'insight', x: 'Deposit insurance covers money in deposit accounts like checking and savings. It does not cover stocks, bonds, mutual funds or crypto, even if you buy them through a bank.' },
          { t: 'h2', x: 'How to check an account is insured' },
          { t: 'p', x: 'Look for the FDIC logo or ask the bank directly. The FDIC and NCUA both have tools on their websites where you can look up an institution. Always do this before opening an account at a bank you have not heard of.' },
          { t: 'card', k: 'mistake', x: 'Trusting an app or fintech company to be a bank. Many apps partner with an insured bank behind the scenes. Check that your money is held at an insured bank, not only at the app.' },
          { t: 'card', k: 'try', x: 'Find the name of the institution that holds your main account. Then look it up on the FDIC or NCUA website to confirm it is insured.' }
        ],
        glossary: [
          ['FDIC', 'The federal agency that insures deposits at member banks.'],
          ['NCUA', 'The federal agency that insures deposits at credit unions.'],
          ['Ownership category', 'The way an account is owned, such as single, joint or retirement. Each category has its own coverage.'],
          ['Deposit account', 'An account like checking or savings, as opposed to an investment account.']
        ],
        faq: [
          ['What is the usual insurance limit?', 'The standard limit is $250,000 per depositor, per insured bank, for each account ownership category.'],
          ['Are credit unions as safe as banks?', 'Federally insured credit unions have the same standard $250,000 coverage through the NCUA.']
        ],
        quiz: [
          { p: 'What is the standard FDIC coverage limit?', o: ['$25,000', '$100,000', '$250,000', 'Unlimited'], a: 2, why: 'The standard limit is $250,000 per depositor, per bank, per ownership category.' },
          { p: 'Which agency insures credit union deposits?', o: ['FDIC', 'NCUA', 'IRS', 'SEC'], a: 1, why: 'The NCUA insures federally insured credit unions.' },
          { p: 'Is money you invest in stocks covered by FDIC insurance?', o: ['Yes, up to $250,000', 'Yes, if the bank sold it', 'No, deposit insurance covers deposit accounts only', 'Only on weekdays'], a: 2, why: 'Investments can lose value, and deposit insurance does not cover that.' }
        ]
      }
    ]
  },
  {
    id: 'saving', title: 'Saving', icon: 3,
    summary: 'Emergency funds and saving on autopilot.',
    lessons: [
      {
        id: 'saving-1', title: 'The emergency fund', min: 7,
        blocks: [
          { t: 'p', x: 'An emergency fund is money you set aside for surprises, so that a flat tire or a lost shift does not turn into a credit card balance. It is the single most protective thing you can build, and it is smaller to start than most people think.' },
          { t: 'h2', x: 'What counts as an emergency' },
          { t: 'p', x: 'An emergency is something unexpected, necessary and urgent: a car repair you need to get to work, an urgent medical bill, a sudden loss of income. A sale, a trip or a new phone is not an emergency, even if it feels urgent.' },
          { t: 'h2', x: 'How big should it be' },
          { t: 'p', x: 'Start with a small <strong>starter fund</strong>, such as one month of essential costs or even a few hundred dollars. Then build toward <strong>three to six months</strong> of essential expenses. Essentials means rent, food, utilities, transportation and minimum debt payments, not everything you normally spend.' },
          { t: 'example', title: 'Example: monthly essentials of $1,800', amounts: [['Starter fund (one month)', '$1,800'], ['Three months', '$5,400'], ['Six months', '$10,800']] },
          { t: 'card', k: 'insight', x: 'You do not need to reach the full amount before the fund starts working. Even a small cushion changes what a bad month feels like.' },
          { t: 'h2', x: 'Where to keep it' },
          { t: 'p', x: 'Keep it somewhere safe, separate and easy to reach: a high-yield savings account is a common choice. Do not invest it in stocks, because you may need it when markets are down. Keeping it apart from your checking account makes it harder to spend by accident.' },
          { t: 'card', k: 'mistake', x: 'Dipping into the fund for things that are not emergencies. If you use it, refill it before you start other goals.' },
          { t: 'card', k: 'try', x: 'Add up one month of essential costs. That number is your first real target.' }
        ],
        glossary: [
          ['Emergency fund', 'Money saved for unexpected and necessary costs.'],
          ['Starter fund', 'A small first cushion, such as one month of essentials.'],
          ['Essential expenses', 'The costs you must pay to keep your life running, like rent, food and utilities.'],
          ['Liquid', 'Easy to turn into cash quickly without losing value.']
        ],
        faq: [
          ['Should I build an emergency fund or pay off debt first?', 'A common approach is to build a small starter fund first, then pay down high-interest debt, then grow the fund to a full cushion.'],
          ['Is it okay to keep it in cash?', 'Yes. Safety and easy access matter more than growth for this money.']
        ],
        quiz: [
          { p: 'Which is a true emergency?', o: ['A holiday sale on a TV', 'A car repair you need to get to work', 'A concert ticket', 'A new game release'], a: 1, why: 'Emergencies are unexpected, necessary and urgent.' },
          { p: 'A common long-term target for an emergency fund is…', o: ['One week of spending', 'Three to six months of essential costs', 'One year of all spending', 'Exactly $1,000 forever'], a: 1, why: 'Three to six months of essentials covers most disruptions.' },
          { p: 'Where is a good place to keep an emergency fund?', o: ['A single risky stock', 'A safe, separate, easy-to-reach savings account', 'Your checking account with your spending money', 'Cryptocurrency'], a: 1, why: 'You want safety and quick access, not growth or risk.' }
        ]
      },
      {
        id: 'saving-2', title: 'Saving for short-term goals', min: 6,
        blocks: [
          { t: 'p', x: 'A short-term goal is anything you want to pay for within the next few years: a trip, a laptop, a security deposit, a car down payment. Saving for these goals works best when you make a plan instead of hoping the money appears.' },
          { t: 'h2', x: 'Step 1: Put a price and a date on it' },
          { t: 'p', x: 'A goal with no number is only a wish. Decide what it costs and when you need the money. Both numbers matter, because together they tell you how much to save each month.' },
          { t: 'h2', x: 'Step 2: Do the division' },
          { t: 'example', title: 'Example: a $1,200 laptop in 8 months', amounts: [['Goal', '$1,200'], ['Months', '8'], ['Save each month', '$150']] },
          { t: 'p', x: 'Divide the cost by the number of months. If the monthly amount feels too high, extend the date or lower the goal. Either is better than giving up.' },
          { t: 'card', k: 'insight', x: 'Smaller, named goals are easier to stick with than one vague "savings" balance. Seeing "Laptop: $600 of $1,200" is motivating.' },
          { t: 'h2', x: 'Step 3: Keep it safe and separate' },
          { t: 'p', x: 'Money you need within a few years should not be in the stock market, because prices can drop right before you need it. A savings account is the right home. Many banks let you create separate named buckets inside one savings account.' },
          { t: 'card', k: 'mistake', x: 'Using your emergency fund for a planned goal. Keep the two separate so one does not drain the other.' },
          { t: 'card', k: 'try', x: 'Pick one goal for the next year. Write the price, the date, and the monthly amount.' }
        ],
        glossary: [
          ['Short-term goal', 'Something you plan to pay for within a few years.'],
          ['Savings bucket', 'A named portion of a savings account set aside for one goal.'],
          ['Time horizon', 'How long until you need the money.']
        ],
        faq: [
          ['What if I cannot afford the monthly amount?', 'Extend the date, lower the goal, or both. A slower plan you keep beats a fast one you drop.'],
          ['Should I invest money for a goal two years away?', 'Usually not. The market can fall and not recover in a short window, so safer savings are a better fit.']
        ],
        quiz: [
          { p: 'You want $900 in 6 months. How much should you save each month?', o: ['$100', '$125', '$150', '$180'], a: 2, why: '$900 divided by 6 is $150 a month.' },
          { p: 'Why is the stock market a poor home for money needed in two years?', o: ['It is illegal', 'Prices can drop right before you need the money', 'It pays no returns', 'Banks block it'], a: 1, why: 'Short horizons leave no time to recover from a drop.' },
          { p: 'What makes a goal easier to reach?', o: ['A vague wish', 'A price, a date and a monthly amount', 'Waiting for extra money', 'Hiding the balance'], a: 1, why: 'Specific numbers turn a wish into a plan.' }
        ]
      },
      {
        id: 'saving-3', title: 'Automating your savings', min: 5,
        blocks: [
          { t: 'p', x: 'The best savings habit is the one you do not have to remember. Automation moves money to savings before you have a chance to spend it, and it works better than willpower for almost everyone.' },
          { t: 'h2', x: 'Pay yourself first' },
          { t: 'p', x: 'Most people save whatever is left at the end of the month, and often nothing is left. <strong>Paying yourself first</strong> flips the order: savings leaves your account first, and you spend the rest.' },
          { t: 'h2', x: 'How to set it up' },
          { t: 'p', x: 'Set up an automatic transfer from checking to savings for the day after payday. Many employers will also split your direct deposit between two accounts so a set amount goes straight into savings and never touches your checking account.' },
          { t: 'example', title: 'Example: $50 a paycheck, paid every two weeks', amounts: [['Per paycheck', '$50'], ['Paychecks in a year', '26'], ['Saved in a year', '$1,300']] },
          { t: 'card', k: 'insight', x: 'Start small. A transfer you barely notice is easier to keep than a big one you cancel in month two.' },
          { t: 'h2', x: 'Raise it over time' },
          { t: 'p', x: 'Each time you get a raise or finish paying a bill, increase the automatic amount. You will not miss money that never reached your spending account.' },
          { t: 'card', k: 'mistake', x: 'Setting an amount so high that you overdraw your checking account. Pick a number that fits your real budget.' },
          { t: 'card', k: 'try', x: 'Set up a small automatic transfer today, even $10. You can change the amount later.' }
        ],
        glossary: [
          ['Automation', 'Setting a transfer or payment to happen on its own on a schedule.'],
          ['Pay yourself first', 'Saving at the start of the month instead of whatever is left at the end.'],
          ['Direct deposit', 'Having your pay sent electronically straight to your account.']
        ],
        faq: [
          ['How much should I automate?', 'Start with an amount you will not notice, and raise it whenever your income rises.'],
          ['What if I need the money back?', 'You can transfer it back. The goal is to make saving the default, not to lock the money up.']
        ],
        quiz: [
          { p: 'What does "pay yourself first" mean?', o: ['Spend on yourself before bills', 'Save before spending the rest', 'Pay off all debt first', 'Take a loan'], a: 1, why: 'Savings leaves your account first, so it actually happens.' },
          { p: '$50 saved from each of 26 paychecks totals…', o: ['$650', '$1,000', '$1,300', '$2,600'], a: 2, why: '$50 times 26 is $1,300.' },
          { p: 'Why start with a small automatic amount?', o: ['Small amounts earn more interest', 'You are more likely to keep it going', 'Banks require it', 'It avoids taxes'], a: 1, why: 'A habit you keep beats a big one you cancel.' }
        ]
      }
    ]
  },
  {
    id: 'credit', title: 'Credit', icon: 4,
    summary: 'How credit scores work and how to build one from zero.',
    lessons: [
      {
        id: 'credit-1', title: 'What a credit score is', min: 7,
        blocks: [
          { t: 'p', x: 'A credit score is a number that tells lenders how likely you are to repay borrowed money. It affects whether you can get a loan or credit card, what interest rate you are offered, and sometimes whether a landlord will rent to you.' },
          { t: 'h2', x: 'The range' },
          { t: 'p', x: 'The most common scores run from <strong>300 to 850</strong>. Higher is better. Lenders usually group scores into ranges like poor, fair, good, very good and exceptional. A score in the good range or above opens most doors at better rates.' },
          { t: 'h2', x: 'What goes into it' },
          { t: 'p', x: 'The best-known scoring model weighs five things. The biggest two are <strong>payment history</strong> (do you pay on time) and <strong>amounts owed</strong> (how much of your available credit you are using). The rest are length of credit history, new credit, and the mix of credit types.' },
          { t: 'example', title: 'Roughly how the five factors are weighted', bar: [[35, 'navy'], [30, 'azure'], [15, 'sky'], [10, 'navy'], [10, 'sky']], amounts: [['Payment history', '35%'], ['Amounts owed', '30%'], ['Length of history', '15%'], ['New credit', '10%'], ['Credit mix', '10%']] },
          { t: 'card', k: 'insight', x: 'Two habits do most of the work: pay every bill on time, and keep your balances low compared with your limits.' },
          { t: 'h2', x: 'What is not in it' },
          { t: 'p', x: 'Your income, your bank balance, your age and where you live are not part of your credit score. Checking your own score does not lower it either.' },
          { t: 'card', k: 'mistake', x: 'Thinking a score is permanent. Scores change as your habits change, and they can improve steadily.' },
          { t: 'card', k: 'try', x: 'Check whether your bank or card app shows a free credit score. Note it as your starting point.' }
        ],
        glossary: [
          ['Credit score', 'A number that estimates how reliably you repay borrowed money.'],
          ['Lender', 'A bank or company that lends you money.'],
          ['Payment history', 'Your record of paying bills on time.'],
          ['Credit mix', 'The variety of credit you use, like cards and loans.']
        ],
        faq: [
          ['Does checking my own score hurt it?', 'No. Checking your own score is a soft check and does not lower it.'],
          ['Does my income affect my score?', 'No. Income is not part of the score, though lenders may ask about it separately.']
        ],
        quiz: [
          { p: 'What is the usual range for a credit score?', o: ['0 to 100', '100 to 500', '300 to 850', '500 to 1,000'], a: 2, why: 'Common scoring models run from 300 to 850.' },
          { p: 'Which factor matters most?', o: ['Payment history', 'Your income', 'Your age', 'Your bank balance'], a: 0, why: 'Paying on time is the largest part of the score.' },
          { p: 'Does checking your own score lower it?', o: ['Yes, a lot', 'Yes, slightly', 'No', 'Only on weekends'], a: 2, why: 'Looking at your own score is a soft check with no effect.' }
        ]
      },
      {
        id: 'credit-2', title: 'Reading your credit report', min: 6,
        blocks: [
          { t: 'p', x: 'Your credit score comes from your credit report, a detailed record of how you have used credit. Reading it once a year helps you spot mistakes and signs of fraud before they cost you.' },
          { t: 'h2', x: 'Who makes the reports' },
          { t: 'p', x: 'Three companies keep credit reports in the United States: <strong>Equifax, Experian and TransUnion</strong>. Each may hold slightly different information, so your score can differ a little between them. You can get your reports free at AnnualCreditReport.com, the official site.' },
          { t: 'h2', x: 'What is in a report' },
          { t: 'p', x: 'Your personal details, a list of your credit accounts with balances and payment history, any accounts sent to collections, and a record of who has checked your credit. These checks are called <strong>inquiries</strong>.' },
          { t: 'example', title: 'What to look for', amounts: [['Accounts you do not recognize', 'Possible fraud'], ['A late payment you did make on time', 'Possible error'], ['Wrong name or address', 'Fix the record']] },
          { t: 'card', k: 'insight', x: 'Mistakes on credit reports are common enough that checking is worth the time. You have the right to dispute anything inaccurate.' },
          { t: 'h2', x: 'How to dispute a mistake' },
          { t: 'p', x: 'Contact the credit bureau that shows the error, explain what is wrong, and include any proof you have. Keep copies of everything you send. The bureau must investigate and respond.' },
          { t: 'card', k: 'mistake', x: 'Using a site that is not the official one and paying for something that is free. Go straight to AnnualCreditReport.com.' },
          { t: 'card', k: 'try', x: 'Request one of your free reports and read it start to finish. Look for any account you do not recognize.' }
        ],
        glossary: [
          ['Credit report', 'A detailed record of your credit accounts and payment history.'],
          ['Credit bureau', 'A company that collects and sells credit information, like Equifax, Experian or TransUnion.'],
          ['Inquiry', 'A record that someone checked your credit.'],
          ['Dispute', 'A formal request to correct information you believe is wrong.']
        ],
        faq: [
          ['How often can I check my reports?', 'You can check them regularly through AnnualCreditReport.com. Checking your own report does not affect your score.'],
          ['Why do my three scores differ?', 'Each bureau may have slightly different information, and different scoring models use it differently.']
        ],
        quiz: [
          { p: 'Which is an official source for free credit reports?', o: ['AnnualCreditReport.com', 'Any site that promises a free score', 'Your phone carrier', 'A social media ad'], a: 0, why: 'AnnualCreditReport.com is the official site for free reports.' },
          { p: 'What is an inquiry?', o: ['A bank fee', 'A record that someone checked your credit', 'A type of loan', 'A tax form'], a: 1, why: 'Inquiries show who has looked at your credit.' },
          { p: 'You find an account you do not recognize. What should you do?', o: ['Ignore it', 'Dispute it and investigate for possible fraud', 'Pay it anyway', 'Close your bank account'], a: 1, why: 'Unfamiliar accounts can mean fraud, and you should dispute them promptly.' }
        ]
      },
      {
        id: 'credit-3', title: 'Credit cards without the trap', min: 8,
        blocks: [
          { t: 'p', x: 'A credit card is a tool. Used well, it builds your credit and gives you protection when you shop. Used badly, it is one of the most expensive ways to borrow. The difference comes down to a few simple habits.' },
          { t: 'h2', x: 'How a credit card works' },
          { t: 'p', x: 'When you swipe, you are borrowing the bank\'s money. Each month you get a statement. If you pay the <strong>full statement balance</strong> by the due date, you pay no interest. If you carry a balance, the bank charges interest on it.' },
          { t: 'h2', x: 'APR and why it matters' },
          { t: 'p', x: '<strong>APR</strong> is the yearly interest rate on what you owe. Credit card APRs are often above 20%. That is very high compared with most other borrowing, which is why carrying a balance gets expensive quickly.' },
          { t: 'example', title: 'Example: a $1,000 balance at 24% APR', amounts: [['Interest per year (about)', '$240'], ['Interest per month (about)', '$20'], ['If you pay in full each month', '$0 interest']] },
          { t: 'card', k: 'insight', x: 'The simplest rule: only charge what you could pay in full from your checking account this month.' },
          { t: 'h2', x: 'The trap' },
          { t: 'p', x: 'Paying only the <strong>minimum payment</strong> keeps your account in good standing, but most of it goes to interest, and the balance barely shrinks. It can take years to pay off a small purchase this way.' },
          { t: 'card', k: 'mistake', x: 'Treating the credit limit as extra income. A limit is the most the bank will lend you, not what you can afford.' },
          { t: 'h2', x: 'Habits that keep you safe' },
          { t: 'p', x: 'Turn on autopay for the full statement balance, so you never miss a due date or pay interest. Watch your spending with alerts. Check your statement for charges you do not recognize.' },
          { t: 'card', k: 'try', x: 'If you have a card, look up its APR and its due date. If you do not, note what to look for when you apply.' }
        ],
        glossary: [
          ['APR', 'Annual percentage rate: the yearly cost of borrowing as an interest rate.'],
          ['Statement balance', 'The amount you owe as of the end of your billing cycle.'],
          ['Minimum payment', 'The smallest amount you must pay by the due date to stay in good standing.'],
          ['Credit limit', 'The most a card company will let you borrow.']
        ],
        faq: [
          ['Do I pay interest if I pay in full?', 'Generally no. If you pay the full statement balance by the due date, you avoid interest on purchases.'],
          ['Is the minimum payment enough?', 'It keeps the account current, but most of it goes to interest. Paying more, ideally in full, saves you a lot.']
        ],
        quiz: [
          { p: 'How do you avoid paying interest on a credit card?', o: ['Pay the minimum', 'Pay the full statement balance by the due date', 'Pay once a year', 'Close the card'], a: 1, why: 'Paying the full statement balance on time avoids interest on purchases.' },
          { p: 'What does APR measure?', o: ['Your credit score', 'The yearly cost of borrowing', 'Your credit limit', 'The number of cards you own'], a: 1, why: 'APR is the yearly interest rate on borrowed money.' },
          { p: 'Why is paying only the minimum risky?', o: ['It is illegal', 'Most of it goes to interest and the balance barely shrinks', 'It closes your account', 'It raises your limit'], a: 1, why: 'Minimum payments can stretch a small balance over years.' }
        ]
      },
      {
        id: 'credit-4', title: 'Building credit from zero', min: 6,
        blocks: [
          { t: 'p', x: 'If you have never borrowed, you have no credit history, which can make it hard to get approved for anything. The good news is that you can build credit safely, starting small and without taking on debt you do not need.' },
          { t: 'h2', x: 'Why having no history is a problem' },
          { t: 'p', x: 'Lenders look at how you have handled credit before. With no record, they cannot judge you, so they may decline you or offer worse terms. A short record of on-time payments changes that.' },
          { t: 'h2', x: 'Ways to start' },
          { t: 'p', x: 'A <strong>student credit card</strong> has beginner-friendly terms. A <strong>secured credit card</strong> asks for a deposit that becomes your credit limit, which makes approval easier. Becoming an <strong>authorized user</strong> on a trusted person\'s card can add their history to yours, if the issuer reports it. Some banks also offer <strong>credit-builder loans</strong>.' },
          { t: 'example', title: 'A simple plan with one card', amounts: [['Put one small bill on the card', 'A streaming service'], ['Turn on autopay', 'Full statement balance'], ['Result', 'On-time payments every month']] },
          { t: 'card', k: 'insight', x: 'A single card, used lightly and paid in full, is enough to build a strong score over time.' },
          { t: 'h2', x: 'Be patient' },
          { t: 'p', x: 'It takes several months of activity to have a score at all, and a few years to build a strong one. Do not open many accounts at once. Each application can cause a small, temporary dip.' },
          { t: 'card', k: 'mistake', x: 'Opening several cards quickly to speed things up. It can backfire and tempt you to overspend.' },
          { t: 'card', k: 'try', x: 'Decide which beginner option fits you best. If you choose a card, plan the one small bill you will put on it.' }
        ],
        glossary: [
          ['Secured card', 'A credit card backed by a deposit you give the issuer.'],
          ['Authorized user', 'Someone added to another person\'s card account.'],
          ['Credit-builder loan', 'A small loan designed to help you establish payment history.'],
          ['Credit history', 'The record of how you have borrowed and repaid.']
        ],
        faq: [
          ['Do I need a credit card to build credit?', 'No, but it is the most common way. Credit-builder loans are another option.'],
          ['How long until I have a score?', 'Usually after several months of reported account activity.']
        ],
        quiz: [
          { p: 'What is a secured credit card?', o: ['A card with no limit', 'A card backed by a deposit', 'A card that never charges interest', 'A debit card'], a: 1, why: 'Your deposit acts as your credit limit, lowering the lender\'s risk.' },
          { p: 'What is the best way to use a starter card?', o: ['Max it out', 'Use it lightly and pay in full', 'Never use it', 'Open five at once'], a: 1, why: 'Light use and on-time full payments build strong credit.' },
          { p: 'Why avoid opening many accounts at once?', o: ['Each application can cause a small dip and tempt you to overspend', 'It is not allowed', 'Banks will close them', 'It lowers your income'], a: 0, why: 'Slow and steady builds a stronger history.' }
        ]
      },
      {
        id: 'credit-5', title: 'Credit utilization', min: 5,
        blocks: [
          { t: 'p', x: 'Credit utilization sounds technical, but the idea is simple: it is how much of your available credit you are using. It is one of the fastest levers you have for improving your score.' },
          { t: 'h2', x: 'The formula' },
          { t: 'p', x: 'Divide your balance by your credit limit. If you owe $300 on a card with a $1,000 limit, your utilization is <strong>30%</strong>. Lower is better.' },
          { t: 'example', title: 'Example: a $1,000 limit', bar: [[30, 'azure'], [70, 'sky']], amounts: [['Balance', '$300'], ['Limit', '$1,000'], ['Utilization', '30%']] },
          { t: 'card', k: 'insight', x: 'A commonly cited guideline is to keep utilization under about 30%, and lower is better still.' },
          { t: 'h2', x: 'When it gets reported' },
          { t: 'p', x: 'Card issuers usually report your balance once a month, often on your statement date. That means you can pay down your balance before the statement closes and show a lower utilization, even if you pay in full later.' },
          { t: 'h2', x: 'Ways to lower it' },
          { t: 'p', x: 'Pay down balances, pay more than once a month, or ask for a higher credit limit while keeping your spending the same. Do not close old cards, because that lowers your total available credit and can raise your utilization.' },
          { t: 'card', k: 'mistake', x: 'Maxing out a card and paying it off at the end of the month. The score may be calculated while the balance is high.' },
          { t: 'card', k: 'try', x: 'Divide each card\'s balance by its limit. Note any that are above 30%.' }
        ],
        glossary: [
          ['Credit utilization', 'The share of your available credit that you are using.'],
          ['Statement date', 'The day your billing cycle closes and your balance is recorded.'],
          ['Credit limit', 'The most you can borrow on a card.']
        ],
        faq: [
          ['Is zero utilization best?', 'Low is good, and some use is fine. Having a card you never use can leave you with little activity to report.'],
          ['Does utilization have a memory?', 'It is usually based on recent balances, so it can improve quickly once your balances drop.']
        ],
        quiz: [
          { p: 'You owe $200 on a $1,000 limit. What is your utilization?', o: ['2%', '10%', '20%', '200%'], a: 2, why: '$200 divided by $1,000 is 20%.' },
          { p: 'Which action can raise your utilization?', o: ['Paying down a balance', 'Closing an old card', 'Paying early in the month', 'Asking for a higher limit'], a: 1, why: 'Closing a card reduces your total available credit.' },
          { p: 'A common guideline for utilization is…', o: ['Under about 30%', 'Exactly 100%', 'Over 80%', 'It does not matter'], a: 0, why: 'Keeping it lower than about 30% is a common rule of thumb.' }
        ]
      }
    ]
  },
  {
    id: 'debt', title: 'Debt', icon: 5,
    summary: 'How interest works and the smartest way to pay debt down.',
    lessons: [
      {
        id: 'debt-1', title: 'How interest works', min: 6,
        blocks: [
          { t: 'p', x: 'Interest is the price of using someone else\'s money. When you borrow, you pay it. When you save or invest, you earn it. Understanding how it is calculated is the first step to keeping it from working against you.' },
          { t: 'h2', x: 'Principal, rate and time' },
          { t: 'p', x: 'The <strong>principal</strong> is the amount you borrowed. The <strong>interest rate</strong> is the yearly price, shown as a percentage. The longer you take to repay, the more interest you pay in total.' },
          { t: 'example', title: 'Example: $5,000 borrowed at 10% for one year', amounts: [['Principal', '$5,000'], ['Interest for the year', '$500'], ['Total to repay', '$5,500']] },
          { t: 'h2', x: 'Simple vs compound interest' },
          { t: 'p', x: '<strong>Simple interest</strong> is charged only on the original principal. <strong>Compound interest</strong> is charged on the principal plus any interest that has already built up. Credit cards compound, which is why a balance can grow even when you stop spending.' },
          { t: 'card', k: 'insight', x: 'Compounding helps you when you save and hurts you when you owe. The same math works in both directions.' },
          { t: 'h2', x: 'Why the rate matters most' },
          { t: 'p', x: 'A few percentage points sounds small, but over years it adds up to real money. When you have more than one debt, the one with the highest rate costs you the most each month.' },
          { t: 'card', k: 'mistake', x: 'Looking only at the monthly payment. A lower payment can mean a longer loan and much more total interest.' },
          { t: 'card', k: 'try', x: 'List each debt you have with its balance and its interest rate. Circle the highest rate.' }
        ],
        glossary: [
          ['Principal', 'The original amount you borrowed.'],
          ['Interest rate', 'The yearly cost of borrowing, as a percentage.'],
          ['Simple interest', 'Interest charged only on the principal.'],
          ['Compound interest', 'Interest charged on the principal and on interest already added.']
        ],
        faq: [
          ['Is a longer loan cheaper?', 'It lowers the monthly payment but usually raises the total interest you pay.'],
          ['What is the difference between interest rate and APR?', 'APR includes the interest rate plus certain fees, so it better reflects the true yearly cost.']
        ],
        quiz: [
          { p: 'What is the principal?', o: ['The interest you pay', 'The amount you originally borrowed', 'The monthly payment', 'Your credit limit'], a: 1, why: 'Principal is the original borrowed amount.' },
          { p: 'What makes compound interest different from simple interest?', o: ['It is charged on interest already added', 'It is always lower', 'It only applies to savings', 'It is illegal'], a: 0, why: 'Compounding charges interest on previous interest too.' },
          { p: 'Why can a lower monthly payment cost more overall?', o: ['It ends the loan sooner', 'The loan lasts longer, so more interest builds up', 'Banks add a penalty', 'It lowers your credit score'], a: 1, why: 'A longer term means more time for interest to accumulate.' }
        ]
      },
      {
        id: 'debt-2', title: 'Student loans', min: 8,
        blocks: [
          { t: 'p', x: 'For many students, a loan is the largest debt they will ever take on. Knowing the basics before you borrow, and what your options are afterward, can save you thousands of dollars.' },
          { t: 'h2', x: 'Federal vs private' },
          { t: 'p', x: '<strong>Federal loans</strong> come from the government. They usually have fixed rates and offer protections like repayment plans and, in some cases, forgiveness programs. <strong>Private loans</strong> come from banks and lenders, and they offer fewer protections. In general, use federal loans first.' },
          { t: 'h2', x: 'The first step: file the FAFSA' },
          { t: 'p', x: 'The FAFSA is the free form that determines your eligibility for federal aid, including grants and scholarships that you never repay. Always fill it out, even if you think you will not qualify.' },
          { t: 'card', k: 'insight', x: 'Borrow only what you need, not the maximum offered. Every dollar you borrow is a dollar you repay with interest.' },
          { t: 'h2', x: 'Repayment is changing' },
          { t: 'p', x: 'Federal repayment rules are changing. For loans made on or after July 1, 2026, new borrowers choose between a fixed-payment <strong>Tiered Standard Plan</strong> and an income-based plan called the <strong>Repayment Assistance Plan (RAP)</strong>. RAP bases your payment on your income, generally from about 1% to 10%, with a small minimum monthly payment. Details can shift, so check studentaid.gov for the current rules before you borrow.' },
          { t: 'example', title: 'Why income-based plans exist', amounts: [['A fixed payment', 'Same amount each month'], ['An income-based payment', 'Rises and falls with your pay']] },
          { t: 'card', k: 'mistake', x: 'Ignoring your loans after graduation. Know your servicer, your balance and your first due date.' },
          { t: 'card', k: 'try', x: 'Log in to studentaid.gov, or look up how it works, and note your loan types and rates.' }
        ],
        glossary: [
          ['FAFSA', 'The Free Application for Federal Student Aid.'],
          ['Federal loan', 'A loan from the U.S. government with standard protections.'],
          ['Loan servicer', 'The company that collects your payments and manages your account.'],
          ['Income-driven plan', 'A repayment plan where your payment depends on your income.']
        ],
        faq: [
          ['Should I choose federal or private loans?', 'Federal loans first. They carry more protections and repayment options than most private loans.'],
          ['Where do I find current rules?', 'The official source is studentaid.gov, since repayment rules are changing.']
        ],
        quiz: [
          { p: 'Which type of loan usually has more protections?', o: ['Private loans', 'Federal loans', 'Credit card advances', 'Payday loans'], a: 1, why: 'Federal loans come with repayment plans and other protections.' },
          { p: 'What does the FAFSA determine?', o: ['Your credit score', 'Your eligibility for federal aid', 'Your tax bracket', 'Your major'], a: 1, why: 'It is the form that decides federal aid eligibility.' },
          { p: 'What is a sound borrowing habit?', o: ['Borrow the maximum offered', 'Borrow only what you need', 'Borrow extra to invest', 'Ignore the interest'], a: 1, why: 'Every dollar borrowed must be repaid with interest.' }
        ]
      },
      {
        id: 'debt-3', title: 'Avalanche vs snowball', min: 6,
        blocks: [
          { t: 'p', x: 'If you owe money on several accounts, the order you pay them off matters. Two popular strategies work well, and the better one depends on whether you need the math or the motivation.' },
          { t: 'h2', x: 'Step 0: pay the minimum on everything' },
          { t: 'p', x: 'Both methods start the same way. Pay the minimum on every debt so nothing goes late. Then put every extra dollar toward one target debt.' },
          { t: 'h2', x: 'The avalanche' },
          { t: 'p', x: 'Target the debt with the <strong>highest interest rate</strong> first. This costs you the least interest overall, so it is the cheapest method on paper.' },
          { t: 'h2', x: 'The snowball' },
          { t: 'p', x: 'Target the debt with the <strong>smallest balance</strong> first. You may pay slightly more interest, but you clear accounts quickly, and each win keeps you motivated.' },
          { t: 'example', title: 'Example: three debts', amounts: [['Card A: $300 at 18%', 'Snowball starts here'], ['Card B: $2,000 at 24%', 'Avalanche starts here'], ['Loan C: $4,000 at 6%', 'Last in both']] },
          { t: 'card', k: 'insight', x: 'The best method is the one you will actually finish. A plan you follow beats a perfect plan you abandon.' },
          { t: 'card', k: 'mistake', x: 'Skipping minimum payments on the other debts while chasing one target. Late fees and credit damage can cancel out your progress.' },
          { t: 'card', k: 'try', x: 'Write your debts in a list. Mark the highest rate and the smallest balance, then choose which method suits you.' }
        ],
        glossary: [
          ['Avalanche method', 'Paying extra toward the highest-interest debt first.'],
          ['Snowball method', 'Paying extra toward the smallest balance first.'],
          ['Minimum payment', 'The smallest required payment on a debt.']
        ],
        faq: [
          ['Which method saves more money?', 'The avalanche, because it reduces the most expensive debt first.'],
          ['Which is easier to stick with?', 'For many people, the snowball, since quick wins build momentum.']
        ],
        quiz: [
          { p: 'The avalanche method targets which debt first?', o: ['The smallest balance', 'The highest interest rate', 'The newest debt', 'The lowest rate'], a: 1, why: 'Highest rate first minimizes total interest.' },
          { p: 'The snowball method targets which debt first?', o: ['The smallest balance', 'The highest rate', 'The oldest debt', 'The largest balance'], a: 0, why: 'Smallest balance first creates quick wins.' },
          { p: 'What should you do on debts you are not targeting?', o: ['Stop paying them', 'Pay at least the minimum', 'Pay double', 'Close the accounts'], a: 1, why: 'Minimums keep accounts in good standing.' }
        ]
      },
      {
        id: 'debt-4', title: 'Good debt vs bad debt', min: 5,
        blocks: [
          { t: 'p', x: 'People often say some debt is good and some is bad. The truth is more useful: debt is a tool, and the question is whether the thing you borrow for is likely to be worth more than it costs.' },
          { t: 'h2', x: 'Debt that can pay off' },
          { t: 'p', x: 'Borrowing can make sense when it builds something that lasts or grows in value, like a reasonable education, a home you can afford, or a tool that lets you earn more. Even then, the cost must be manageable.' },
          { t: 'h2', x: 'Debt that usually does not' },
          { t: 'p', x: 'Borrowing at a high rate for things that lose value or are used up, like everyday spending, vacations or impulse buys, tends to cost you more than it gives you. Credit card balances are the most common example.' },
          { t: 'example', title: 'Two questions to ask before borrowing', amounts: [['Will this be worth more than it costs?', 'Value test'], ['Can I afford the payment comfortably?', 'Budget test']] },
          { t: 'card', k: 'insight', x: 'Interest rate is a good shortcut. The higher the rate, the harder the thing you bought needs to work for you to come out ahead.' },
          { t: 'card', k: 'mistake', x: 'Assuming that "good" debt is always safe. A loan for something valuable can still be too big for your income.' },
          { t: 'card', k: 'try', x: 'Look at one debt you have or are considering. Ask both questions above and write down your honest answer.' }
        ],
        glossary: [
          ['Asset', 'Something you own that has value.'],
          ['Affordability', 'Whether you can make the payments without strain.'],
          ['Debt-to-income', 'The share of your income that goes to debt payments.']
        ],
        faq: [
          ['Is any debt truly good?', 'Debt can be useful when it builds lasting value at a manageable cost. It is never free, so it should be chosen carefully.'],
          ['Is a car loan good or bad debt?', 'A car loses value, but you may need one to work. Keep the price and payment modest.']
        ],
        quiz: [
          { p: 'What is a sound test before borrowing?', o: ['Will it be worth more than it costs, and can I afford it?', 'Does everyone else do it?', 'Is the lender friendly?', 'Is the ad convincing?'], a: 0, why: 'Value and affordability are the two key checks.' },
          { p: 'Which debt is usually the hardest to justify?', o: ['A manageable loan for useful education', 'A high-rate credit card balance for impulse buys', 'A reasonable home loan', 'A small loan for work equipment'], a: 1, why: 'High-rate borrowing for things that lose value rarely pays off.' },
          { p: 'Can "good" debt still be a problem?', o: ['Never', 'Yes, if the payments are too large for your income', 'Only for businesses', 'Only with private lenders'], a: 1, why: 'Even valuable borrowing must fit your budget.' }
        ]
      }
    ]
  },
  {
    id: 'taxes', title: 'Taxes', icon: 6,
    summary: 'Reading your paycheck and filing your first return.',
    lessons: [
      {
        id: 'taxes-1', title: 'Reading a paycheck', min: 6,
        blocks: [
          { t: 'p', x: 'Your first paycheck is usually a surprise: the amount is smaller than you expected. Learning to read a pay stub explains where the difference went and helps you catch mistakes.' },
          { t: 'h2', x: 'Gross vs net' },
          { t: 'p', x: '<strong>Gross pay</strong> is what you earn before anything is taken out. <strong>Net pay</strong> is what lands in your bank account, also called take-home pay. The gap between them is deductions.' },
          { t: 'h2', x: 'What comes out' },
          { t: 'p', x: 'Federal income tax, and often state and local income tax, depending on where you live. <strong>FICA</strong> taxes, which fund Social Security and Medicare. Plus any benefits you chose, like health insurance or retirement contributions.' },
          { t: 'example', title: 'Example: a $1,000 gross paycheck (illustrative)', amounts: [['Gross pay', '$1,000'], ['Federal income tax', '$90'], ['Social Security and Medicare', '$77'], ['State tax', '$30'], ['Net pay', '$803']] },
          { t: 'card', k: 'insight', x: 'Taxes are withheld from each paycheck as an advance on what you will owe for the year. At filing time, you settle up for any difference.' },
          { t: 'card', k: 'mistake', x: 'Budgeting from your gross pay. Always plan with your net pay, since that is what you can actually spend.' },
          { t: 'card', k: 'try', x: 'Find a pay stub, or a sample one online, and match each line to a category above.' }
        ],
        glossary: [
          ['Gross pay', 'Your earnings before any deductions.'],
          ['Net pay', 'The amount you take home after deductions.'],
          ['FICA', 'Payroll taxes that fund Social Security and Medicare.'],
          ['Withholding', 'Tax taken out of each paycheck and sent to the government for you.']
        ],
        faq: [
          ['Why is my take-home pay lower than I calculated?', 'Because taxes and benefit costs come out before the deposit. Always budget from net pay.'],
          ['Is FICA the same as income tax?', 'No. FICA funds Social Security and Medicare and is separate from federal income tax.']
        ],
        quiz: [
          { p: 'What is net pay?', o: ['Earnings before deductions', 'Take-home pay after deductions', 'Your yearly salary', 'Your tax refund'], a: 1, why: 'Net pay is what actually reaches your account.' },
          { p: 'What does FICA fund?', o: ['Roads', 'Social Security and Medicare', 'Student loans', 'Credit scores'], a: 1, why: 'FICA taxes support Social Security and Medicare.' },
          { p: 'What should you budget from?', o: ['Gross pay', 'Net pay', 'Your highest paycheck', 'Your tax refund'], a: 1, why: 'Net pay is the money you can actually spend.' }
        ]
      },
      {
        id: 'taxes-2', title: 'W-2, W-4 and filing', min: 8,
        blocks: [
          { t: 'p', x: 'Tax paperwork looks intimidating, but there are only a few forms you will see as an employee. Knowing what each one does makes filing far less stressful.' },
          { t: 'h2', x: 'The W-4: what you tell your employer' },
          { t: 'p', x: 'When you start a job, you fill out a <strong>W-4</strong>. It tells your employer how much tax to withhold from each paycheck. If you fill it out incorrectly, you could owe money or get a big refund.' },
          { t: 'h2', x: 'The W-2: what your employer tells you' },
          { t: 'p', x: 'By the end of January, your employer sends you a <strong>W-2</strong>. It reports what you earned and what was withheld during the previous year. You use it when you file.' },
          { t: 'h2', x: 'Filing a return' },
          { t: 'p', x: 'Most people file a return by mid-April. It compares what was withheld with what you actually owe. If too much was withheld, you get a <strong>refund</strong>. If too little, you pay the difference.' },
          { t: 'example', title: 'Refund or balance due', amounts: [['Withheld all year', '$3,000'], ['Tax you owe', '$2,600'], ['Refund', '$400']] },
          { t: 'card', k: 'insight', x: 'A big refund is not a bonus. It means you lent the government your own money all year without interest.' },
          { t: 'h2', x: 'Where to file' },
          { t: 'p', x: 'Many people file for free using IRS Free File, or through free community help programs, which are often open to students and lower earners. Only use trusted, official sources.' },
          { t: 'card', k: 'mistake', x: 'Throwing out your tax forms. Keep your W-2 and your filed return in a safe place for at least a few years.' },
          { t: 'card', k: 'try', x: 'Look up what a W-4 looks like on irs.gov and read each section.' }
        ],
        glossary: [
          ['W-4', 'The form you give your employer to set how much tax is withheld.'],
          ['W-2', 'The form your employer sends showing your yearly pay and withholding.'],
          ['Tax return', 'The form you file to report income and settle what you owe.'],
          ['Refund', 'Money returned when more tax was withheld than you owed.']
        ],
        faq: [
          ['Do I have to file if I earn very little?', 'It depends on your income and situation, so check IRS guidance. You may still want to file to claim a refund.'],
          ['Is a big refund good?', 'It means too much was withheld. Many people prefer to adjust their W-4 so they keep more of each paycheck.']
        ],
        quiz: [
          { p: 'Which form tells your employer how much tax to withhold?', o: ['W-2', 'W-4', '1040', 'FAFSA'], a: 1, why: 'The W-4 sets your withholding.' },
          { p: 'What does a W-2 report?', o: ['Your credit score', 'Your yearly earnings and withholding', 'Your loans', 'Your savings'], a: 1, why: 'Employers send it after year end.' },
          { p: 'A large refund usually means…', o: ['The government gave you a gift', 'Too much tax was withheld during the year', 'You owe more', 'Your return was rejected'], a: 1, why: 'A refund is your own money coming back.' }
        ]
      },
      {
        id: 'taxes-3', title: 'Tax brackets, explained', min: 6,
        blocks: [
          { t: 'p', x: 'The most common tax myth is that earning more can push you into a bracket where you take home less. That is not how it works, and understanding why will save you from some unnecessary worry.' },
          { t: 'h2', x: 'Marginal tax rates' },
          { t: 'p', x: 'The United States uses a <strong>progressive</strong> system with marginal rates. Your income is split into layers, and each layer is taxed at its own rate. Only the dollars inside a higher layer are taxed at the higher rate.' },
          { t: 'example', title: 'A simplified example with three layers', amounts: [['First $10,000 taxed at 10%', '$1,000'], ['Next $30,000 taxed at 12%', '$3,600'], ['Next $10,000 taxed at 22%', '$2,200'], ['Total tax on $50,000', '$6,800']] },
          { t: 'card', k: 'insight', x: 'A raise can never reduce your take-home pay because of brackets. Only the extra dollars are taxed at the higher rate.' },
          { t: 'h2', x: 'Marginal vs effective rate' },
          { t: 'p', x: 'Your <strong>marginal rate</strong> is the rate on your last dollar. Your <strong>effective rate</strong> is your total tax divided by your total income, and it is always lower. In the example, $6,800 on $50,000 is an effective rate of 13.6%.' },
          { t: 'p', x: 'The actual bracket thresholds are adjusted every year for inflation, so check the IRS website for the current numbers.' },
          { t: 'card', k: 'mistake', x: 'Turning down overtime or a raise because of the bracket. You will still keep most of the extra money.' },
          { t: 'card', k: 'try', x: 'Look up this year\'s brackets on irs.gov and walk through a made-up income layer by layer.' }
        ],
        glossary: [
          ['Tax bracket', 'A range of income taxed at a specific rate.'],
          ['Marginal rate', 'The tax rate on your last dollar of income.'],
          ['Effective rate', 'Your total tax divided by your total income.'],
          ['Progressive tax', 'A system where higher income layers are taxed at higher rates.']
        ],
        faq: [
          ['Can a raise lower my take-home pay?', 'No. Only the extra dollars are taxed at the higher rate.'],
          ['Why is my effective rate lower than my bracket?', 'Because your lower layers of income are taxed at lower rates.']
        ],
        quiz: [
          { p: 'In a marginal system, the higher rate applies to…', o: ['All of your income', 'Only the income inside the higher bracket', 'Only your savings', 'Only your first dollar'], a: 1, why: 'Each layer of income has its own rate.' },
          { p: 'Your effective rate is…', o: ['Always higher than your marginal rate', 'Total tax divided by total income', 'The same as your state rate', 'Set by your employer'], a: 1, why: 'It shows what share of your income went to tax overall.' },
          { p: 'Should you turn down a raise to avoid a higher bracket?', o: ['Yes', 'No, you still keep most of the extra money', 'Only in December', 'Only if married'], a: 1, why: 'Higher brackets only tax the additional dollars.' }
        ]
      },
      {
        id: 'taxes-4', title: 'Deductions and credits', min: 7,
        blocks: [
          { t: 'p', x: 'Two tools can lower the tax you owe: deductions and credits. They are often confused, but they work in different ways, and one is much more powerful than the other.' },
          { t: 'h2', x: 'Deductions lower your taxable income' },
          { t: 'p', x: 'A <strong>deduction</strong> reduces the income you are taxed on. Most people take the <strong>standard deduction</strong>, a flat amount that depends on your filing status. For 2026, it is $16,100 for a single filer and $32,200 for married couples filing jointly.' },
          { t: 'example', title: 'Example: a deduction at work (single filer, 2026)', amounts: [['Income', '$40,000'], ['Standard deduction', '$16,100'], ['Taxable income', '$23,900']] },
          { t: 'h2', x: 'Credits lower your tax directly' },
          { t: 'p', x: 'A <strong>tax credit</strong> reduces the tax you owe dollar for dollar. A $500 credit cuts your bill by $500. That is why credits are generally more valuable than deductions of the same size.' },
          { t: 'card', k: 'insight', x: 'A deduction of $500 might save you about $50 to $120 depending on your bracket. A credit of $500 saves exactly $500.' },
          { t: 'h2', x: 'Credits worth knowing' },
          { t: 'p', x: 'Education credits such as the American Opportunity Credit can help with college costs. The Earned Income Tax Credit helps many lower and moderate earners. Eligibility rules apply, so check IRS guidance to see whether you qualify.' },
          { t: 'card', k: 'mistake', x: 'Paying a preparer to find credits you could have claimed yourself for free. Start with official free filing options.' },
          { t: 'card', k: 'try', x: 'Look up the education credits on irs.gov and read who qualifies.' }
        ],
        glossary: [
          ['Deduction', 'An amount subtracted from your income before tax is calculated.'],
          ['Standard deduction', 'A flat deduction most filers take instead of listing expenses.'],
          ['Tax credit', 'An amount subtracted directly from the tax you owe.'],
          ['Taxable income', 'The income left after deductions, which is what gets taxed.']
        ],
        faq: [
          ['Is a credit better than a deduction?', 'Dollar for dollar, yes. A credit reduces your tax directly, while a deduction only reduces the income taxed.'],
          ['Do I choose between the standard deduction and itemizing?', 'Yes. Most people take the standard deduction because it is larger than their individual deductible expenses.']
        ],
        quiz: [
          { p: 'What does a deduction reduce?', o: ['Your taxable income', 'Your tax directly', 'Your gross pay', 'Your credit score'], a: 0, why: 'Deductions lower the income that gets taxed.' },
          { p: 'A $500 tax credit reduces your tax bill by…', o: ['$50', '$125', '$500', '$1,000'], a: 2, why: 'Credits subtract directly from the tax you owe.' },
          { p: 'What is the 2026 standard deduction for a single filer?', o: ['$6,000', '$12,000', '$16,100', '$32,200'], a: 2, why: '$16,100 is the 2026 figure for single filers.' }
        ]
      }
    ]
  },
  {
    id: 'investing', title: 'Investing', icon: 7,
    summary: 'Stocks, bonds, funds and why time does the heavy lifting.',
    lessons: [
      {
        id: 'investing-1', title: 'Why invest at all', min: 6,
        blocks: [
          { t: 'p', x: 'Saving keeps your money safe. Investing helps it grow. Both matter, but over long periods, saving alone usually falls behind because of inflation.' },
          { t: 'h2', x: 'The problem with only saving' },
          { t: 'p', x: '<strong>Inflation</strong> is the slow rise in prices over time. If your money earns less than inflation, it buys less each year, even though the number in your account looks steady.' },
          { t: 'example', title: 'Example: $1,000 under 3% inflation (illustrative)', amounts: [['Today it buys', '$1,000 worth'], ['In 10 years it buys about', '$744 worth'], ['Lost to inflation', 'about $256']] },
          { t: 'h2', x: 'What investing does' },
          { t: 'p', x: 'When you invest, you own part of something that can grow, like a company. Over long periods, diversified investments have historically grown faster than inflation, though not in a straight line and never with a guarantee.' },
          { t: 'card', k: 'insight', x: 'Investing is for money you will not need for years. Money you need soon belongs in savings.' },
          { t: 'h2', x: 'Start with the order' },
          { t: 'p', x: 'A common order is an emergency fund first, then high-interest debt, then investing. This way, a surprise does not force you to sell investments at a bad time.' },
          { t: 'card', k: 'mistake', x: 'Waiting until you feel like an expert. You can start with simple, low-cost choices and learn as you go.' },
          { t: 'card', k: 'try', x: 'Write down one goal that is at least ten years away. That is the kind of goal investing is built for.' }
        ],
        glossary: [
          ['Inflation', 'The general rise in prices over time.'],
          ['Investing', 'Putting money into assets that may grow in value.'],
          ['Return', 'The gain or loss on an investment over time.'],
          ['Purchasing power', 'How much your money can buy.']
        ],
        faq: [
          ['Is investing the same as gambling?', 'No. Diversified, long-term investing is based on owning productive assets, though it carries risk and results are never guaranteed.'],
          ['How much do I need to start?', 'Many brokerages let you begin with very small amounts.']
        ],
        quiz: [
          { p: 'What does inflation do to cash over time?', o: ['Increases what it buys', 'Reduces what it buys', 'Nothing', 'Doubles it'], a: 1, why: 'Rising prices reduce purchasing power.' },
          { p: 'Investing is best suited for money you…', o: ['Need next month', 'Will not need for many years', 'Owe to someone', 'Want to spend this week'], a: 1, why: 'Time helps smooth out ups and downs.' },
          { p: 'What is a common order of priorities?', o: ['Invest, then build an emergency fund', 'Emergency fund, high-interest debt, then investing', 'Only invest', 'Only save'], a: 1, why: 'A cushion prevents forced selling.' }
        ]
      },
      {
        id: 'investing-2', title: 'Stocks, bonds and funds', min: 8,
        blocks: [
          { t: 'p', x: 'Three words cover most of what a beginner needs to know: stocks, bonds and funds. Each plays a different role in a portfolio.' },
          { t: 'h2', x: 'Stocks: ownership' },
          { t: 'p', x: 'A <strong>stock</strong> is a small piece of ownership in a company. If the company grows, the value of your share can rise. If it struggles, it can fall. Stocks have higher potential returns and higher swings.' },
          { t: 'h2', x: 'Bonds: lending' },
          { t: 'p', x: 'A <strong>bond</strong> is a loan you make to a company or government. In return, you receive interest and get your money back at the end of the term. Bonds are generally steadier than stocks, with lower expected returns.' },
          { t: 'h2', x: 'Funds: a basket' },
          { t: 'p', x: 'A <strong>fund</strong> pools money from many investors to buy many stocks, bonds or both. You own a small slice of everything inside it, so one company failing matters less.' },
          { t: 'example', title: 'The three at a glance', amounts: [['Stock', 'Own a piece of one company'], ['Bond', 'Lend money for interest'], ['Fund', 'A basket of many holdings']] },
          { t: 'card', k: 'insight', x: 'For most beginners, a broad fund is simpler and safer than picking individual stocks.' },
          { t: 'card', k: 'mistake', x: 'Putting everything into one company because you like its products. Liking a brand is not the same as it being a good investment.' },
          { t: 'card', k: 'try', x: 'Look up the holdings of a broad stock fund and notice how many companies are inside.' }
        ],
        glossary: [
          ['Stock', 'A share of ownership in a company.'],
          ['Bond', 'A loan to a company or government that pays interest.'],
          ['Fund', 'A pooled investment that holds many assets.'],
          ['Portfolio', 'All of your investments together.']
        ],
        faq: [
          ['Which is riskier, stocks or bonds?', 'Stocks are generally more volatile, while bonds are generally steadier, though both carry risk.'],
          ['Do I need to pick individual stocks?', 'No. Many investors use broad funds instead.']
        ],
        quiz: [
          { p: 'What do you own when you buy a stock?', o: ['A loan to a company', 'A piece of a company', 'A savings account', 'A tax credit'], a: 1, why: 'Stocks represent ownership.' },
          { p: 'What is a bond?', o: ['A loan you make that pays interest', 'A share of ownership', 'A bank fee', 'A type of tax'], a: 0, why: 'Bondholders are lenders.' },
          { p: 'Why do many beginners prefer funds?', o: ['They guarantee profit', 'They spread money across many holdings', 'They are free of risk', 'They avoid taxes'], a: 1, why: 'Spreading reduces the damage from any single failure.' }
        ]
      },
      {
        id: 'investing-3', title: 'Index funds and diversification', min: 7,
        blocks: [
          { t: 'p', x: 'Two ideas show up in almost every beginner investing guide: diversification and index funds. They are closely linked, and together they offer a simple way to invest.' },
          { t: 'h2', x: 'Diversification' },
          { t: 'p', x: '<strong>Diversification</strong> means spreading your money across many investments so that no single one can sink you. It is the investing version of not putting all your eggs in one basket.' },
          { t: 'h2', x: 'Index funds' },
          { t: 'p', x: 'An <strong>index fund</strong> aims to match a market index, such as the S&P 500, which tracks about 500 large U.S. companies. One purchase gives you a piece of all of them.' },
          { t: 'h2', x: 'Why costs matter' },
          { t: 'p', x: 'Every fund charges an <strong>expense ratio</strong>, a yearly fee shown as a percentage. Index funds usually charge very little, often a small fraction of one percent. Higher fees quietly eat into your returns every year.' },
          { t: 'example', title: 'Example: fees on $10,000 over one year', amounts: [['At 0.05% expense ratio', '$5'], ['At 1.00% expense ratio', '$100'], ['Difference each year', '$95']] },
          { t: 'card', k: 'insight', x: 'You cannot control what the market does, but you can control what you pay. Low costs are one of the few sure advantages.' },
          { t: 'card', k: 'mistake', x: 'Thinking more funds means more diversification. Two funds that hold the same companies are not diversified.' },
          { t: 'card', k: 'try', x: 'Look up the expense ratio of any fund you own or are curious about.' }
        ],
        glossary: [
          ['Diversification', 'Spreading money across many investments to reduce risk.'],
          ['Index fund', 'A fund that tries to match the performance of a market index.'],
          ['Expense ratio', 'The yearly fee a fund charges, as a percentage of what you invest.'],
          ['S&P 500', 'An index of about 500 large U.S. companies.']
        ],
        faq: [
          ['Does diversification remove risk?', 'It reduces the risk of any single investment failing, but it does not remove market risk.'],
          ['Are index funds good for beginners?', 'Many beginners like them for their low cost and built-in diversification.']
        ],
        quiz: [
          { p: 'What is diversification?', o: ['Buying one great stock', 'Spreading money across many investments', 'Avoiding all risk', 'Selling in a panic'], a: 1, why: 'It reduces the harm from any single failure.' },
          { p: 'What does an index fund try to do?', o: ['Beat every investor', 'Match a market index', 'Guarantee a profit', 'Avoid all fees'], a: 1, why: 'It tracks an index like the S&P 500.' },
          { p: 'Why do fees matter?', o: ['They do not matter', 'They reduce your returns every year', 'They raise your returns', 'They only apply to bonds'], a: 1, why: 'Small percentages compound into large costs over time.' }
        ]
      },
      {
        id: 'investing-4', title: 'Compound growth', min: 6,
        blocks: [
          { t: 'p', x: 'Compound growth is the reason starting early matters so much. When your investments earn returns, those returns can earn returns of their own. Over time, the growth builds on itself.' },
          { t: 'h2', x: 'How it works' },
          { t: 'p', x: 'If you invest $1,000 and earn 7% in a year, you have $1,070. Next year, you earn 7% on $1,070, not just on $1,000. The gap between simple and compound growth starts small and then widens.' },
          { t: 'example', title: 'Example: $1,000 at an illustrative 7% a year', amounts: [['After 10 years', 'about $1,967'], ['After 20 years', 'about $3,870'], ['After 30 years', 'about $7,612']] },
          { t: 'card', k: 'insight', x: 'Most of the growth comes in the later years. Time in the market is the ingredient you cannot buy back.' },
          { t: 'h2', x: 'The Rule of 72' },
          { t: 'p', x: 'A quick shortcut: divide 72 by your yearly return to estimate how many years it takes to double your money. At 7%, that is about 10 years.' },
          { t: 'p', x: 'Real returns vary from year to year, and the 7% here is only an illustration, not a promise.' },
          { t: 'card', k: 'mistake', x: 'Waiting for a "better time" to start. Delay costs you the years when compounding does the most.' },
          { t: 'card', k: 'try', x: 'Use the Rule of 72 on three different return rates and see how fast each doubles.' }
        ],
        glossary: [
          ['Compound growth', 'Growth where earnings themselves earn returns.'],
          ['Rule of 72', 'A shortcut for estimating how long it takes money to double.'],
          ['Time horizon', 'The length of time you plan to stay invested.']
        ],
        faq: [
          ['Are returns guaranteed?', 'No. Real returns vary a lot year to year.'],
          ['Does starting small still matter?', 'Yes. Starting early with small amounts can outperform starting late with larger ones.']
        ],
        quiz: [
          { p: 'What makes compound growth powerful?', o: ['Returns earn their own returns', 'It avoids all risk', 'It is free of tax', 'It is guaranteed'], a: 0, why: 'Growth builds on previous growth.' },
          { p: 'Using the Rule of 72, how long to double at 8%?', o: ['About 5 years', 'About 9 years', 'About 14 years', 'About 20 years'], a: 1, why: '72 divided by 8 is 9.' },
          { p: 'Why does starting early matter?', o: ['Banks reward it', 'More years for compounding to work', 'It lowers fees', 'It avoids inflation'], a: 1, why: 'Most growth arrives in the later years.' }
        ]
      },
      {
        id: 'investing-5', title: 'Risk and time horizon', min: 7,
        blocks: [
          { t: 'p', x: 'All investing involves risk. The goal is not to avoid it, but to take the right amount for your situation. Two things shape that: how long you can wait, and how much of a drop you can tolerate.' },
          { t: 'h2', x: 'Volatility is normal' },
          { t: 'p', x: 'Markets rise and fall. Stocks can drop sharply in a single year. Historically, markets have recovered over long periods, but there is no guarantee and recoveries can take years.' },
          { t: 'h2', x: 'Time horizon' },
          { t: 'p', x: 'Your <strong>time horizon</strong> is how long until you need the money. The longer it is, the more time you have to recover from a drop, so you can hold more stocks. The shorter it is, the more you should lean toward safer holdings.' },
          { t: 'example', title: 'Matching money to time', amounts: [['Needed within 2 years', 'Savings account'], ['Needed in 5 to 10 years', 'A mix of stocks and bonds'], ['Needed in 20+ years', 'Mostly stocks, if you are comfortable']] },
          { t: 'h2', x: 'Risk tolerance' },
          { t: 'p', x: '<strong>Risk tolerance</strong> is how you handle seeing your balance fall. A plan that makes you sell in a panic is worse than a calmer plan you can hold through a downturn.' },
          { t: 'card', k: 'insight', x: 'Selling after a drop turns a temporary loss into a permanent one. A steady plan helps you avoid that.' },
          { t: 'card', k: 'mistake', x: 'Checking your balance every day. Frequent checking tends to cause stress and impulsive decisions.' },
          { t: 'card', k: 'try', x: 'Ask yourself: if my investments fell 20%, what would I do? Write your honest answer down.' }
        ],
        glossary: [
          ['Volatility', 'How much and how quickly prices move up and down.'],
          ['Time horizon', 'How long until you need your money.'],
          ['Risk tolerance', 'How much of a decline you can accept without panicking.'],
          ['Asset allocation', 'How you split your money among stocks, bonds and cash.']
        ],
        faq: [
          ['Should I sell when the market falls?', 'Usually not, if your time horizon is long. Selling after a drop locks in the loss.'],
          ['How do I choose my mix of stocks and bonds?', 'Base it on your time horizon and how you handle declines.']
        ],
        quiz: [
          { p: 'Money needed in two years should usually be…', o: ['All in stocks', 'In safer holdings like savings', 'In a single company', 'In crypto'], a: 1, why: 'Short horizons leave no time to recover from a drop.' },
          { p: 'What is time horizon?', o: ['How long until you need the money', 'The stock market\'s opening hours', 'Your age', 'The fund\'s fee'], a: 0, why: 'It guides how much risk to take.' },
          { p: 'Why can selling in a panic hurt?', o: ['It locks in a loss', 'It raises taxes only', 'It closes your account', 'It guarantees a gain'], a: 0, why: 'A drop only becomes a permanent loss when you sell.' }
        ]
      }
    ]
  },
  {
    id: 'retirement', title: 'Retirement', icon: 8,
    summary: '401(k)s, IRAs and the earliest start you can make.',
    lessons: [
      {
        id: 'retirement-1', title: 'The 401(k) and the employer match', min: 7,
        blocks: [
          { t: 'p', x: 'A 401(k) is a retirement account offered through an employer. It is one of the most useful financial tools available to a new employee, mainly because of one feature: the match.' },
          { t: 'h2', x: 'How it works' },
          { t: 'p', x: 'You choose a percentage of each paycheck to contribute, and the money goes into investments inside the account. With a traditional 401(k), contributions come out before income tax, which lowers your taxable income today. You pay tax when you withdraw in retirement.' },
          { t: 'h2', x: 'The employer match' },
          { t: 'p', x: 'Many employers <strong>match</strong> part of what you contribute. A common offer is matching 50% or 100% of your contributions up to a set percentage of your pay. It is extra compensation for saving.' },
          { t: 'example', title: 'Example: a 100% match up to 4% on a $40,000 salary', amounts: [['You contribute 4%', '$1,600'], ['Employer adds', '$1,600'], ['Added to your account', '$3,200']] },
          { t: 'card', k: 'insight', x: 'Not taking the full match means leaving part of your pay on the table. It is usually the first place to put retirement money.' },
          { t: 'h2', x: 'Limits and rules' },
          { t: 'p', x: 'For 2026, you can contribute up to $24,500 of your own money to a 401(k). Withdrawing before age 59 and a half usually triggers taxes and a penalty, with a few exceptions. Matches often <strong>vest</strong> over time, meaning you may need to stay a certain period to keep them.' },
          { t: 'card', k: 'mistake', x: 'Skipping the 401(k) because retirement feels far away. Your early years have the most time to grow.' },
          { t: 'card', k: 'try', x: 'Find out whether your employer offers a match, and what percentage you need to contribute to get all of it.' }
        ],
        glossary: [
          ['401(k)', 'A retirement account offered through an employer.'],
          ['Employer match', 'Money your employer adds when you contribute.'],
          ['Vesting', 'The time you must stay at a job before the employer\'s contributions are fully yours.'],
          ['Contribution limit', 'The most you can put into an account in a year.']
        ],
        faq: [
          ['What is the 2026 401(k) limit?', 'For 2026, the employee contribution limit is $24,500.'],
          ['Can I take the money out early?', 'Usually with taxes and a penalty before age 59 and a half, apart from some exceptions.']
        ],
        quiz: [
          { p: 'What is an employer match?', o: ['A tax bill', 'Extra money your employer adds when you contribute', 'A loan', 'A fee'], a: 1, why: 'It is a form of added pay for saving.' },
          { p: 'What is the 2026 employee 401(k) limit?', o: ['$7,500', '$16,100', '$24,500', '$50,000'], a: 2, why: '$24,500 is the 2026 employee limit.' },
          { p: 'What does vesting mean?', o: ['Withdrawing early', 'Time needed before employer contributions are fully yours', 'A tax credit', 'A type of fund'], a: 1, why: 'Vesting schedules reward staying with the employer.' }
        ]
      },
      {
        id: 'retirement-2', title: 'Roth vs traditional IRA', min: 8,
        blocks: [
          { t: 'p', x: 'An IRA is an individual retirement account that you open yourself, with no employer needed. The two main types differ in when you pay tax, and that choice can matter a lot.' },
          { t: 'h2', x: 'Traditional IRA' },
          { t: 'p', x: 'Contributions may be tax-deductible now, depending on your situation. Your money grows tax-deferred, and you pay income tax when you withdraw in retirement.' },
          { t: 'h2', x: 'Roth IRA' },
          { t: 'p', x: 'You contribute money you have already paid tax on. Your money grows tax-free, and qualified withdrawals in retirement are tax-free too. Roth IRAs have income limits, so check IRS guidance for your situation.' },
          { t: 'example', title: 'The core trade-off', amounts: [['Traditional', 'Tax break now, taxed later'], ['Roth', 'Taxed now, tax-free later']] },
          { t: 'card', k: 'insight', x: 'If you expect to earn more in the future than you do now, paying tax at today\'s lower rate through a Roth often makes sense. Many young people fit that description.' },
          { t: 'h2', x: 'The limit' },
          { t: 'p', x: 'For 2026, you can contribute up to $7,500 to an IRA, counting all your IRAs together. You also need earned income at least equal to what you contribute.' },
          { t: 'card', k: 'mistake', x: 'Opening an IRA and never investing the money. The account is only a container, so you must choose investments inside it.' },
          { t: 'card', k: 'try', x: 'Compare the two types on a brokerage website and note which fits your current income.' }
        ],
        glossary: [
          ['IRA', 'An individual retirement account you open on your own.'],
          ['Roth IRA', 'An IRA funded with after-tax money that grows and is withdrawn tax-free.'],
          ['Traditional IRA', 'An IRA where contributions may be deductible and withdrawals are taxed.'],
          ['Tax-deferred', 'Growth that is not taxed until you withdraw.']
        ],
        faq: [
          ['What is the 2026 IRA limit?', 'For 2026, the limit is $7,500 across all your IRAs.'],
          ['Do I need to pick one?', 'You can have both, but your total yearly contribution cannot exceed the limit.']
        ],
        quiz: [
          { p: 'How is a Roth IRA taxed?', o: ['Taxed on withdrawal', 'Contributions are after-tax, and qualified withdrawals are tax-free', 'Never taxed on anything', 'Taxed twice'], a: 1, why: 'You pay tax now and avoid it later.' },
          { p: 'When may a Roth be especially attractive?', o: ['When you expect your income to rise', 'When you have no income', 'When you are retired', 'Never'], a: 0, why: 'Paying tax at a lower rate now can beat paying a higher rate later.' },
          { p: 'What is the 2026 IRA contribution limit?', o: ['$2,000', '$5,000', '$7,500', '$24,500'], a: 2, why: '$7,500 is the 2026 limit.' }
        ]
      },
      {
        id: 'retirement-3', title: 'How much is enough', min: 6,
        blocks: [
          { t: 'p', x: 'Nobody knows exactly how much they will need, but you can get a useful estimate with simple rules. The point is not precision. It is to turn a vague worry into a target.' },
          { t: 'h2', x: 'Think in yearly spending' },
          { t: 'p', x: 'Start with how much you expect to spend per year in retirement. A common guess is that you will need roughly 70% to 80% of what you spend now, though it varies widely.' },
          { t: 'h2', x: 'The 4% rule' },
          { t: 'p', x: 'A popular rule of thumb says you can withdraw about <strong>4%</strong> of your savings in the first year of retirement, then adjust for inflation, and your money should last about 30 years. Flip it around by multiplying your yearly spending by 25.' },
          { t: 'example', title: 'Example: $48,000 a year of spending', amounts: [['Yearly spending', '$48,000'], ['Multiply by 25', '25'], ['Rough target', '$1,200,000']] },
          { t: 'card', k: 'insight', x: 'The number looks huge, but it is spread over decades. Contributions, the match and compound growth all do part of the work.' },
          { t: 'p', x: 'Social Security will replace some of your income, but it is not a complete plan, so treat it as a bonus on top of your own saving. The 4% rule is a guide, not a guarantee.' },
          { t: 'card', k: 'mistake', x: 'Letting a big number scare you into doing nothing. Starting with a small percentage and raising it over time is far better than waiting.' },
          { t: 'card', k: 'try', x: 'Estimate your yearly spending in retirement and multiply by 25. Treat it as a rough target.' }
        ],
        glossary: [
          ['4% rule', 'A rule of thumb for withdrawing about 4% of savings in the first year of retirement.'],
          ['Social Security', 'A federal program that pays retirement income based on your work history.'],
          ['Nest egg', 'Your total savings for retirement.']
        ],
        faq: [
          ['Is the 4% rule guaranteed?', 'No. It is a rough guide based on historical data.'],
          ['Should I count on Social Security?', 'Treat it as a helpful supplement, not your whole plan.']
        ],
        quiz: [
          { p: 'To estimate a target using the 4% rule, you multiply yearly spending by…', o: ['10', '15', '25', '50'], a: 2, why: 'Dividing by 4% is the same as multiplying by 25.' },
          { p: 'Is the 4% rule guaranteed to work?', o: ['Yes, always', 'No, it is a rule of thumb', 'Only in the U.S.', 'Only for bonds'], a: 1, why: 'It is a guide based on history.' },
          { p: 'What is a healthy response to a large target?', o: ['Do nothing', 'Start small and raise contributions over time', 'Take on debt', 'Wait for a raise'], a: 1, why: 'Steady contributions and compounding do much of the work.' }
        ]
      },
      {
        id: 'retirement-4', title: 'Starting at 20 vs 30', min: 6,
        blocks: [
          { t: 'p', x: 'Imagine two people who save the same amount each month. One starts at 20 and one starts at 30. The only difference is ten years. The results are not close.' },
          { t: 'h2', x: 'A side-by-side comparison' },
          { t: 'p', x: 'Suppose each invests $200 a month and earns an illustrative 7% a year until age 65. Real returns will vary, but the pattern holds.' },
          { t: 'example', title: 'Same monthly amount, different start (illustrative)', amounts: [['Starts at 20, invests 45 years', 'about $760,000'], ['Starts at 30, invests 35 years', 'about $360,000'], ['Cost of waiting 10 years', 'about $400,000']] },
          { t: 'card', k: 'insight', x: 'The person who started at 20 deposited only $24,000 more, but ended with more than double. The extra decade of compounding did the work.' },
          { t: 'h2', x: 'What if you are already behind' },
          { t: 'p', x: 'Late is still better than never. If you start later, you can contribute more, work longer, or both. Every year you wait raises the cost of waiting, which is why today beats tomorrow.' },
          { t: 'card', k: 'mistake', x: 'Thinking you must save a large amount for it to matter. A small amount started early can outgrow a large amount started late.' },
          { t: 'card', k: 'try', x: 'Find a compound interest calculator and test your own numbers with two different starting ages.' }
        ],
        glossary: [
          ['Compounding', 'Growth on both your original money and prior growth.'],
          ['Contribution', 'Money you put into an account.'],
          ['Time in the market', 'How long your money stays invested.']
        ],
        faq: [
          ['Is it too late if I am older?', 'No. You can save more, work longer, or both. Starting now is still better than waiting.'],
          ['Are these numbers guaranteed?', 'No. They are illustrations and real returns vary.']
        ],
        quiz: [
          { p: 'Why does the person who starts at 20 end up with much more?', o: ['They earn more', 'Their money has ten extra years to compound', 'They pay no tax', 'They avoid fees'], a: 1, why: 'Extra time lets growth build on itself.' },
          { p: 'What is a good response to starting late?', o: ['Give up', 'Start now and contribute what you can', 'Wait a few years', 'Take on debt'], a: 1, why: 'Every year of delay costs more.' },
          { p: 'Are the example figures guaranteed?', o: ['Yes', 'No, returns vary', 'Only for Roth accounts', 'Only for 401(k)s'], a: 1, why: 'The figures are illustrations.' }
        ]
      }
    ]
  },
  {
    id: 'insurance', title: 'Insurance', icon: 9,
    summary: 'Protecting what you have built from one bad day.',
    lessons: [
      {
        id: 'insurance-1', title: 'Health insurance basics', min: 8,
        blocks: [
          { t: 'p', x: 'Health insurance is confusing mainly because of its vocabulary. Once you know five terms, most plans become easy to compare.' },
          { t: 'h2', x: 'The five terms' },
          { t: 'p', x: 'The <strong>premium</strong> is what you pay each month to have the plan. The <strong>deductible</strong> is what you pay for care before insurance starts sharing costs. A <strong>copay</strong> is a flat fee for a visit or prescription. <strong>Coinsurance</strong> is the percentage you pay after the deductible. The <strong>out-of-pocket maximum</strong> is the most you pay in a year for covered care.' },
          { t: 'example', title: 'Example: a $1,000 deductible, 20% coinsurance', amounts: [['A $3,000 bill: you pay the first', '$1,000'], ['Then 20% of the remaining $2,000', '$400'], ['Your total', '$1,400']] },
          { t: 'card', k: 'insight', x: 'A low premium often comes with a high deductible. The cheapest plan each month is not always the cheapest plan if you need care.' },
          { t: 'h2', x: 'In-network matters' },
          { t: 'p', x: 'Plans have a network of doctors and hospitals that charge lower rates. Staying in network costs you less. Out-of-network care can cost far more or may not be covered.' },
          { t: 'h2', x: 'Where to get it' },
          { t: 'p', x: 'Common sources are an employer plan, a parent\'s plan (which you can generally stay on until age 26), the health insurance marketplace, or Medicaid if you qualify. Compare options before you choose.' },
          { t: 'card', k: 'mistake', x: 'Going without insurance to save money. One serious accident can cost more than years of premiums.' },
          { t: 'card', k: 'try', x: 'Pick any plan summary and find the premium, deductible and out-of-pocket maximum.' }
        ],
        glossary: [
          ['Premium', 'The monthly price of having the plan.'],
          ['Deductible', 'What you pay before the plan starts sharing costs.'],
          ['Copay', 'A flat fee you pay for a service.'],
          ['Out-of-pocket maximum', 'The most you pay in a year for covered care.']
        ],
        faq: [
          ['Can I stay on my parents\' plan?', 'Generally yes, until you turn 26.'],
          ['Is a low premium always better?', 'Not necessarily. It often means a higher deductible.']
        ],
        quiz: [
          { p: 'What is a deductible?', o: ['Your monthly payment', 'What you pay before insurance starts sharing costs', 'A flat visit fee', 'A tax credit'], a: 1, why: 'You cover costs up to the deductible first.' },
          { p: 'What is a premium?', o: ['The monthly price of the plan', 'A visit fee', 'The yearly cap', 'A discount'], a: 0, why: 'You pay premiums whether or not you use care.' },
          { p: 'Why stay in network?', o: ['It costs less', 'It is required by law', 'It is faster', 'It avoids taxes'], a: 0, why: 'In-network providers charge lower negotiated rates.' }
        ]
      },
      {
        id: 'insurance-2', title: 'Renters and auto insurance', min: 6,
        blocks: [
          { t: 'p', x: 'Two types of insurance matter to many young adults early on: renters insurance for your belongings, and auto insurance if you drive. Both protect you from expenses that could otherwise be crushing.' },
          { t: 'h2', x: 'Renters insurance' },
          { t: 'p', x: 'Your landlord\'s insurance covers the building, not your things. <strong>Renters insurance</strong> covers your belongings if they are stolen or damaged, and it includes liability coverage if someone is hurt in your home. It is usually inexpensive for the protection it gives.' },
          { t: 'h2', x: 'Auto insurance' },
          { t: 'p', x: 'Most states require drivers to carry <strong>liability coverage</strong>, which pays for damage or injury you cause to others. <strong>Collision</strong> covers damage to your own car in a crash. <strong>Comprehensive</strong> covers things like theft, hail or a fallen tree.' },
          { t: 'example', title: 'Which coverage pays?', amounts: [['You hit another car', 'Liability'], ['You hit a pole', 'Collision'], ['Your car is stolen', 'Comprehensive']] },
          { t: 'card', k: 'insight', x: 'A higher deductible lowers your premium, but only choose one you could pay from savings tomorrow.' },
          { t: 'card', k: 'mistake', x: 'Buying only the minimum liability to save money. A serious accident can exceed minimum limits and leave you owing the rest.' },
          { t: 'card', k: 'try', x: 'Get quotes from at least three insurers. Prices for the same coverage can differ a lot.' }
        ],
        glossary: [
          ['Renters insurance', 'Coverage for your belongings and liability in a rented home.'],
          ['Liability coverage', 'Coverage for harm or damage you cause to others.'],
          ['Collision', 'Auto coverage for damage to your car in a crash.'],
          ['Comprehensive', 'Auto coverage for non-crash events like theft or weather.']
        ],
        faq: [
          ['Does my landlord\'s insurance cover my stuff?', 'No. It covers the building, so you need your own renters policy.'],
          ['How can I lower my auto premium?', 'Compare quotes, ask about discounts, and consider a higher deductible you can afford.']
        ],
        quiz: [
          { p: 'What does renters insurance mainly cover?', o: ['The building', 'Your belongings and liability', 'Your rent', 'Your car'], a: 1, why: 'The landlord insures the building, not your things.' },
          { p: 'Which auto coverage pays for damage you cause to others?', o: ['Collision', 'Comprehensive', 'Liability', 'Roadside'], a: 2, why: 'Liability covers harm to others.' },
          { p: 'A good way to save on auto insurance is to…', o: ['Skip coverage', 'Compare quotes from several insurers', 'Buy the first offer', 'Lie on the form'], a: 1, why: 'Prices vary widely between companies.' }
        ]
      },
      {
        id: 'insurance-3', title: 'When life insurance matters', min: 6,
        blocks: [
          { t: 'p', x: 'Life insurance pays money to the people you choose if you die. It is not for you. It is for the people who depend on your income. That one idea decides whether you need it.' },
          { t: 'h2', x: 'Who needs it' },
          { t: 'p', x: 'If nobody relies on your income, you likely do not need it yet. It matters most when others depend on you: a spouse, children, or someone who would be left with shared debts, like a co-signed loan.' },
          { t: 'h2', x: 'Term vs whole life' },
          { t: 'p', x: '<strong>Term life</strong> covers you for a set period, such as 20 years, and is usually much cheaper. <strong>Whole life</strong> lasts your whole life and builds cash value, but costs far more. For most people who need coverage, term is the simpler fit.' },
          { t: 'example', title: 'A rough way to size coverage', amounts: [['Yearly income to replace', '$50,000'], ['Years your family would need it', '10'], ['Rough coverage need', '$500,000']] },
          { t: 'card', k: 'insight', x: 'Buying while you are young and healthy usually locks in lower prices.' },
          { t: 'card', k: 'mistake', x: 'Buying a complicated policy from someone who earns a commission. Compare options and ask what each one really costs.' },
          { t: 'card', k: 'try', x: 'List who depends on your income. If the list is empty, you can likely wait.' }
        ],
        glossary: [
          ['Life insurance', 'A policy that pays your chosen beneficiaries if you die.'],
          ['Beneficiary', 'The person who receives the payout.'],
          ['Term life', 'Coverage for a set number of years.'],
          ['Whole life', 'Lifelong coverage that also builds cash value, at a higher cost.']
        ],
        faq: [
          ['Do I need life insurance as a student?', 'Usually not, unless someone depends on your income or shares your debts.'],
          ['Is term or whole life better?', 'Term is cheaper and fits most needs. Whole life costs more and is suited to specific situations.']
        ],
        quiz: [
          { p: 'Who is life insurance mainly for?', o: ['You', 'The people who depend on your income', 'The bank', 'Your employer'], a: 1, why: 'It replaces income for those who rely on you.' },
          { p: 'Which is usually cheaper?', o: ['Term life', 'Whole life', 'They cost the same', 'Neither'], a: 0, why: 'Term covers a set period at a lower price.' },
          { p: 'When can you likely wait to buy it?', o: ['When someone relies on your income', 'When nobody depends on your income', 'When you have children', 'When you co-sign a loan'], a: 1, why: 'The need comes from people depending on you.' }
        ]
      }
    ]
  }
];
