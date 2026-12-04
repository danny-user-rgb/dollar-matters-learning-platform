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
  { id: 'banking', title: 'Banking', icon: 2, summary: 'Accounts, fees and where your money is safest.', lessons: [
    { id: 'banking-1', title: 'Checking vs savings', min: 7, soon: true },
    { id: 'banking-2', title: 'High-yield savings accounts', min: 6, soon: true },
    { id: 'banking-3', title: 'Fees and how to avoid them', min: 8, soon: true },
    { id: 'banking-4', title: 'Is my money safe?', min: 6, soon: true } ] },
  { id: 'saving', title: 'Saving', icon: 3, summary: 'Emergency funds and saving on autopilot.', lessons: [
    { id: 'saving-1', title: 'The emergency fund', min: 7, soon: true },
    { id: 'saving-2', title: 'Saving for short-term goals', min: 6, soon: true },
    { id: 'saving-3', title: 'Automating your savings', min: 5, soon: true } ] },
  { id: 'credit', title: 'Credit', icon: 4, summary: 'How credit scores work and how to build one from zero.', lessons: [
    { id: 'credit-1', title: 'What a credit score is', min: 7, soon: true },
    { id: 'credit-2', title: 'Reading your credit report', min: 6, soon: true },
    { id: 'credit-3', title: 'Credit cards without the trap', min: 8, soon: true },
    { id: 'credit-4', title: 'Building credit from zero', min: 6, soon: true },
    { id: 'credit-5', title: 'Credit utilization', min: 5, soon: true } ] },
  { id: 'debt', title: 'Debt', icon: 5, summary: 'How interest works and the smartest way to pay debt down.', lessons: [
    { id: 'debt-1', title: 'How interest works', min: 6, soon: true },
    { id: 'debt-2', title: 'Student loans', min: 8, soon: true },
    { id: 'debt-3', title: 'Avalanche vs snowball', min: 6, soon: true },
    { id: 'debt-4', title: 'Good debt vs bad debt', min: 5, soon: true } ] },
  { id: 'taxes', title: 'Taxes', icon: 6, summary: 'Reading your paycheck and filing your first return.', lessons: [
    { id: 'taxes-1', title: 'Reading a paycheck', min: 6, soon: true },
    { id: 'taxes-2', title: 'W-2, W-4 and filing', min: 8, soon: true },
    { id: 'taxes-3', title: 'Tax brackets, explained', min: 6, soon: true },
    { id: 'taxes-4', title: 'Deductions and credits', min: 7, soon: true } ] },
  { id: 'investing', title: 'Investing', icon: 7, summary: 'Stocks, bonds, funds and why time does the heavy lifting.', lessons: [
    { id: 'investing-1', title: 'Why invest at all', min: 6, soon: true },
    { id: 'investing-2', title: 'Stocks, bonds and funds', min: 8, soon: true },
    { id: 'investing-3', title: 'Index funds and diversification', min: 7, soon: true },
    { id: 'investing-4', title: 'Compound growth', min: 6, soon: true },
    { id: 'investing-5', title: 'Risk and time horizon', min: 7, soon: true } ] },
  { id: 'retirement', title: 'Retirement', icon: 8, summary: '401(k)s, IRAs and the earliest start you can make.', lessons: [
    { id: 'retirement-1', title: 'The 401(k) and the employer match', min: 7, soon: true },
    { id: 'retirement-2', title: 'Roth vs traditional IRA', min: 8, soon: true },
    { id: 'retirement-3', title: 'How much is enough', min: 6, soon: true },
    { id: 'retirement-4', title: 'Starting at 20 vs 30', min: 6, soon: true } ] },
  { id: 'insurance', title: 'Insurance', icon: 9, summary: 'Protecting what you have built from one bad day.', lessons: [
    { id: 'insurance-1', title: 'Health insurance basics', min: 8, soon: true },
    { id: 'insurance-2', title: 'Renters and auto insurance', min: 6, soon: true },
    { id: 'insurance-3', title: 'When life insurance matters', min: 6, soon: true } ] }
];
