import type { BlogArticle } from "@/lib/blog/types";

// Guides added in December 2026. Links to other guides use "/blog/@<id>",
// replaced with this language's address when the file is built (see
// lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-length",
    slug: "how-long-is-a-dissertation",
    title: "How long is a dissertation? Word counts and pages by level",
    description:
      "Typical dissertation and thesis lengths for undergraduate, master's and PhD, how many words fit on a page, and how to split the word count by chapter.",
    body: `
There is no single answer, because every university sets its own limit. But dissertation lengths fall into fairly predictable ranges by level and country, and once you know your word count you can plan every chapter. Your department's handbook always has the final say: if it gives a limit, follow it, including any rule about whether references and appendices count.

## Typical dissertation length by level

These are the usual ranges in the UK and much of Europe:

- **Undergraduate dissertation:** 8,000 to 12,000 words, about 30 to 45 double-spaced pages
- **Master's dissertation:** 12,000 to 20,000 words, about 45 to 75 pages
- **PhD thesis:** 70,000 to 100,000 words, about 250 to 350 pages

In the United States, a master's thesis is often 40 to 80 pages and a PhD dissertation 150 to 300 pages, with large differences between fields. Science and engineering dissertations tend to be shorter in words but rich in tables and figures; humanities dissertations are usually the longest.

## How many words is one page?

A standard academic page in 12-point Times New Roman with 2.5 cm (1 inch) margins holds about:

- **275 words** with double line spacing (2.0)
- **about 410 words** with 1.5 line spacing
- **about 550 words** with single line spacing (1.0)

Headings, tables, figures and block quotations reduce the number of words per page, so a 10,000-word dissertation with several figures can easily run to 40 pages or more.

> **Tip:** plan in words, not pages. Word counts do not change when you adjust the font or spacing, and most universities set the limit in words.

## How to split the word count by chapter

For an empirical dissertation, a common split is:

1. Introduction: about 10%
2. Literature review: 20 to 30%
3. Methodology: 10 to 15%
4. Results: 15 to 20%
5. Discussion: 15 to 20%
6. Conclusion: 5 to 10%

For a 12,000-word master's dissertation, that is roughly 1,200 words of introduction, 3,000 of literature review, 1,500 of methodology, 2,200 of results, 2,500 of discussion and 900 of conclusion. Our guide on [how to structure a dissertation](/blog/@dissertation-structure) explains what goes into each of these chapters.

## What counts towards the word limit?

Most universities count everything from the first word of the introduction to the last word of the conclusion, including in-text citations and footnotes that contain discussion. They usually exclude:

- the title page, abstract and acknowledgements
- the table of contents and lists of figures
- the reference list or bibliography
- appendices

Tables and figure captions vary: some departments count them, others do not. If the handbook is silent, ask your supervisor rather than guessing.

## Can you go over or under the limit?

Many universities allow a margin of 10% either way. Going further over can cost marks or mean the examiner stops reading at the limit; falling well short usually means the analysis is too thin. If you are far over, cut repetition in the literature review and move raw data to the appendices. If you are short, deepen the discussion: compare your findings with more studies and explain their implications.

## Planning your time

A useful rule of thumb is that writing takes less time than reading and analysis. For a master's dissertation, allow roughly a third of your time for reading and planning, a third for data collection and analysis, and a third for writing and editing. Leave at least a week at the end for proofreading and [referencing](/blog/@citation-styles).

If you need support with a full dissertation or a single chapter, our [dissertation writing service](/services/dissertation) is priced per page, and you can see the cost for your length instantly on the [pricing page](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "how-to-write-a-thesis-statement",
    title: "How to write a thesis statement (with examples)",
    description:
      "What a thesis statement is, how to write one in three steps, and strong and weak examples for argumentative, analytical and expository essays.",
    body: `
A thesis statement is the one or two sentences in your introduction that tell the reader exactly what your essay argues. Every paragraph that follows should support it. A clear thesis is the difference between an essay that wanders and one that convinces, and it is usually the first thing a marker looks for.

## What makes a good thesis statement

A strong thesis statement is:

- **Arguable:** a reasonable person could disagree with it. "Social media is popular among teenagers" is a fact, not a thesis.
- **Specific:** it names the topic, your position and, ideally, the main reasons.
- **Focused:** it can be defended fully within your word count.
- **Placed clearly:** usually as the last sentence of the introduction.

## How to write a thesis statement in three steps

### 1. Turn the essay question into a question you can answer

If the prompt is "Discuss the impact of remote work on productivity", ask yourself: *has remote work made employees more or less productive, and why?*

### 2. Write your answer in one sentence

Take a position based on the evidence you have read: "Remote work has increased productivity for most knowledge workers."

### 3. Add the reasons and limits

Make the claim precise by adding why it is true and where it stops being true: "Remote work has increased productivity for most knowledge workers because it removes commuting time and reduces interruptions, although these gains depend on clear communication and well-defined goals."

This version tells the reader your position, your two main reasons and the qualification your essay will discuss, which gives you a ready-made outline.

## Examples: weak and strong thesis statements

**Argumentative essay**

- Weak: "There are many arguments for and against a sugar tax."
- Strong: "A sugar tax is an effective public health measure, because it lowers consumption of sugary drinks and funds prevention programmes, even if its effect on obesity rates takes years to appear."

**Analytical essay**

- Weak: "*Macbeth* is about ambition."
- Strong: "In *Macbeth*, Shakespeare presents ambition as self-destructive: each step Macbeth takes towards power increases his isolation and guilt."

**Expository essay**

- Weak: "Climate change affects agriculture."
- Strong: "Climate change threatens food production in three main ways: rising temperatures, changing rainfall patterns and the spread of crop pests."

## Common mistakes to avoid

- **Announcing instead of arguing:** "This essay will discuss..." tells the reader the topic, not your position.
- **Being too broad:** "Technology has changed society" cannot be proved in 2,000 words.
- **Listing too many reasons:** two or three main points are enough for most essays.
- **Changing your mind halfway:** if your argument evolves while you write, go back and revise the thesis so the introduction matches the conclusion.

> **Tip:** write a working thesis before you start, then rewrite it when the essay is finished. Your final thesis should describe the essay you actually wrote.

## Where the thesis fits in the introduction

The introduction usually moves from general to specific: a hook, some context, then the thesis. Our guide on [how to write an essay introduction](/blog/@essay-introduction) shows this structure with a full example. In longer papers, such as a dissertation, the same role is played by the research aim and research questions.

If you would like an expert to help shape your argument, our [essay writing service](/services/essay) pairs you with a writer who studied your subject.
`,
  },
  {
    id: "methodology-chapter",
    slug: "how-to-write-a-methodology-chapter",
    title: "How to write a methodology chapter for a thesis or dissertation",
    description:
      "What to include in a methodology chapter, section by section: research design, data collection, sampling, analysis, ethics and limitations.",
    body: `
The methodology chapter explains how you answered your research question and why that approach was the right one. Examiners read it to decide whether they can trust your results, so it needs to be precise, justified and honest about limitations. It is usually 10 to 15% of a thesis or dissertation.

## What a methodology chapter must do

A good methodology chapter lets the reader:

- understand exactly what you did, in enough detail to repeat it
- see why each choice suits your research question
- judge how reliable and valid your findings are

Describing your method is not enough. The marks come from **justifying** it, usually with reference to methodological literature.

## The structure of a methodology chapter

### Research approach and design

Start with the big picture. Is your study qualitative, quantitative or mixed methods? Is it an experiment, a survey, a case study, an ethnography or a secondary data analysis? Explain why this design fits your research questions: a "how" or "why" question about experiences usually calls for qualitative methods, while a question about how much or how often calls for quantitative ones.

### Participants, sample or sources

Say who or what you studied and how you chose them:

- the population and the sample size
- the sampling method (random, stratified, purposive, snowball)
- inclusion and exclusion criteria
- for document or archival research, which sources and why

### Data collection

Describe your instruments and procedure: the questionnaire and where its questions came from, the interview guide, the experimental set-up, or the databases you searched. Include when and how data were collected. Put full questionnaires and interview guides in an appendix and refer to them.

### Data analysis

Explain how you turned raw data into findings. For quantitative research, name the statistical tests and software, for example regression analysis in SPSS or R. For qualitative research, name the approach, such as thematic analysis or grounded theory, and the software if you used one, such as NVivo. Our guide to [choosing a data analysis method](/blog/@data-analysis-method) compares the main options.

### Ethical considerations

Cover informed consent, anonymity and confidentiality, data storage and any ethical approval you obtained. If your study involves people, examiners expect this section.

### Limitations

Every method has weaknesses: small samples, self-reported data, a single setting. Name them and explain how you reduced their effect. Acknowledging limitations shows maturity; hiding them costs marks.

## Tips for a stronger methodology chapter

- **Write in the past tense** for what you did: "Twelve participants were interviewed."
- **Link every choice to the research question.** If you cannot explain why you chose something, reconsider it.
- **Cite methodology sources.** Textbooks on research methods back up your choices.
- **Be consistent with your proposal,** or explain what changed and why.
- **Keep results out.** The methodology says what you did; the results chapter says what you found.

> **Tip:** draft the methodology early, ideally before collecting data. It forces you to make decisions that would otherwise slow you down later.

## How the methodology connects to the rest

Your [literature review](/blog/@literature-review) often justifies your method: if earlier studies relied on surveys, interviews may reveal something new. Your research proposal usually contains a first version of this chapter, so our guide on [how to write a research proposal](/blog/@research-proposal) is a good starting point.

If you need help designing or writing your methodology, our [thesis writing service](/services/thesis) works chapter by chapter with a writer from your field.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-or-r-choosing-a-data-analysis-method",
    title: "SPSS, NVivo or R? How to choose a data analysis method",
    description:
      "How to choose between quantitative and qualitative analysis, which tests fit your research question, and when to use SPSS, R, Stata, NVivo or Excel.",
    body: `
Choosing how to analyse your data is one of the most important decisions in a dissertation or research paper. The right method depends on three things: your research question, the type of data you have and what your field expects. The software comes last; it is only a tool for the method you choose.

## Step 1: Start from your research question

- Questions about **how much, how often or whether one thing affects another** need quantitative analysis. Example: "Does online tutoring improve exam scores?"
- Questions about **experiences, meanings and processes** need qualitative analysis. Example: "How do first-year students experience online tutoring?"
- If you need both, a **mixed methods** design combines them, for example a survey followed by interviews.

## Step 2: Match the method to your data

### Quantitative data (numbers)

Common techniques:

- **Descriptive statistics:** means, medians, frequencies and percentages to summarise your sample. Every quantitative study needs these.
- **Comparing groups:** a t-test for two groups, ANOVA for three or more, or non-parametric alternatives such as Mann-Whitney when data are not normally distributed.
- **Relationships between variables:** correlation (Pearson or Spearman) and chi-square tests for categorical data.
- **Predicting an outcome:** linear regression for continuous outcomes, logistic regression for yes/no outcomes.
- **Measuring constructs:** reliability analysis (Cronbach's alpha) and factor analysis for questionnaire scales.

### Qualitative data (words, images, observations)

Common approaches:

- **Thematic analysis:** identifying patterns of meaning across interviews or open answers. Flexible and widely accepted.
- **Content analysis:** counting and categorising content systematically, for example in media texts.
- **Grounded theory:** building a new theory from the data, with constant comparison.
- **Discourse or narrative analysis:** examining language and stories in detail.
- **Interpretative phenomenological analysis (IPA):** exploring lived experience in small samples, common in psychology.

## Step 3: Choose the software

- **SPSS:** point-and-click statistics, standard in psychology, education, nursing and social sciences. Easy to learn and widely taught.
- **R:** free and very powerful, with excellent graphics. Ideal for advanced models and reproducible analysis, but requires coding.
- **Stata:** popular in economics, public health and epidemiology, strong for panel data and regression.
- **Python:** flexible for large data sets, text mining and machine learning.
- **Excel:** fine for descriptive statistics and charts in small projects, but limited for inferential tests.
- **NVivo** (or ATLAS.ti, MAXQDA): software for coding qualitative data, useful when you have many interviews or documents.

> **Tip:** use the software your department or supervisor uses. They can help you, and examiners are used to its output.

## Common mistakes

- **Choosing the test before checking assumptions:** many tests assume normally distributed data or equal variances. Check first.
- **Running too many tests:** analyse what answers your research questions, not everything the software allows.
- **Reporting output without interpretation:** a p-value or a list of codes is not a finding. Explain what it means for your question.
- **Too small a sample:** for statistical tests, estimate the sample size you need before collecting data.

## Reporting your analysis

Describe the method in your [methodology chapter](/blog/@methodology-chapter), present the results with clear tables and figures, and interpret them in the discussion. Follow the reporting style of your field, for example APA style for statistics in psychology.

If you have collected your data and need an expert to run and write up the analysis, our [data analysis service](/services/data-analysis) covers SPSS, R, Stata, Python, NVivo and Excel at a fixed price.
`,
  },
  {
    id: "reviewer-response",
    slug: "how-to-respond-to-reviewer-comments",
    title: "How to respond to journal reviewers' comments (with template)",
    description:
      "How to write a response to reviewers after peer review: structure, tone, how to handle disagreements, and a point-by-point template you can reuse.",
    body: `
Receiving a "major revisions" or "minor revisions" decision is good news: the journal wants to publish your paper if you address the reviewers' concerns. How you respond matters almost as much as the changes themselves. A clear, polite, point-by-point response makes it easy for the editor to accept your revised manuscript.

## Before you start

- **Read the comments, then wait a day.** First reactions to criticism are rarely the best basis for a reply.
- **Sort the comments** into easy fixes, substantial changes (new analysis, more literature) and points you disagree with.
- **Check the deadline** and ask the editor for an extension early if you need more time for new experiments or data.
- **Read the journal's instructions** for resubmission: many want a marked-up manuscript, a clean version and a separate response letter.

## The structure of a response letter

1. **A short cover note to the editor.** Thank the editor and reviewers, and summarise the main changes in two or three sentences.
2. **A point-by-point response.** Copy each comment in full, then give your response directly below it.
3. **For every change, say where it is.** Give the page and line numbers in the revised manuscript, and quote the new text if it is short.

## A point-by-point template

> **Reviewer 1, comment 3:** "The sample size seems small for the regression analysis."
>
> **Response:** Thank you for raising this point. We have added a power analysis (Methods, page 8, lines 112–118), which shows that our sample of 184 participants provides 80% power to detect a medium effect. We have also added this limitation to the Discussion (page 15, lines 301–305).

Keep this pattern for every comment: thank, act, locate.

## How to handle comments you disagree with

You do not have to accept every suggestion, but you must respond to every one.

- **Disagree with evidence, not emotion.** Explain your reasoning and cite literature or data.
- **Look for a partial solution.** Even if you keep your approach, you can often add a sentence that clarifies it or acknowledges the alternative.
- **Stay courteous.** Reviewers are volunteers, and the editor reads your tone. "We respectfully disagree, because..." works far better than "The reviewer has misunderstood."
- **If two reviewers contradict each other,** explain which advice you followed and why, so the editor can see you considered both.

## Common mistakes

- Answering comments vaguely ("We have addressed this") without saying how or where.
- Making changes in the manuscript that are not mentioned in the response letter.
- Ignoring minor comments, such as typos or reference formatting.
- Adding new claims that were not requested and may trigger another round of review.

> **Tip:** ask a co-author or colleague to read your response letter as if they were the reviewer. If any answer would leave them unsatisfied, revise it before you submit.

## After resubmission

The paper usually goes back to the same reviewers. If you were thorough, many papers are accepted after one round of revision. If the decision is a rejection, the reviewers' comments are still valuable: use them to strengthen the paper before submitting to another journal, and check its [citation style](/blog/@citation-styles) and author guidelines before you send it.

Our [research paper for publication service](/services/research-publication) helps researchers prepare manuscripts and write responses to reviewers, with a writer who holds a PhD in your field.
`,
  },
  {
    id: "research-problem",
    slug: "how-to-find-a-research-problem",
    title: "How to find a research problem for your thesis",
    description:
      "How to find and formulate a research problem and research question for a thesis or dissertation, step by step, with examples and a checklist.",
    body: `
Every thesis starts with a problem: a gap, a contradiction or an unanswered question that your research will address. Choosing a topic is easy; turning it into a research problem is harder, and it is the step that shapes everything else, from the literature review to the methodology. Here is how to do it.

## Topic, research problem and research question

These three are often confused:

- **Topic:** the general area, for example *remote work*.
- **Research problem:** what is unknown, unclear or contradictory about it, for example *studies disagree about whether remote work helps or harms the careers of young employees*.
- **Research question:** the precise question your thesis answers, for example *how does remote work affect the promotion prospects of employees in their first three years at a company?*

A good thesis moves from the first to the third.

## Step 1: Start from a topic you can sustain

Choose an area that interests you, fits your programme and has enough literature and data available. You will spend months on it, so curiosity matters.

## Step 2: Read to find the gap

Read recent review articles and the "future research" sections of studies in your area. Look for:

- **contradictory findings** between studies
- **populations, countries or sectors** that have not been studied
- **new developments** (a new law, technology or crisis) that older research does not cover
- **methods** that have not yet been applied to the question

Keep notes on each gap as you read. Our guide on [how to write a literature review](/blog/@literature-review) explains how to organise your reading by theme.

## Step 3: Write the problem as a short paragraph

A clear research problem statement usually answers three questions:

1. What is the ideal situation or what do we already know?
2. What is the gap, tension or difficulty?
3. Why does it matter, and for whom?

**Example:** "Remote work has become common in professional services since 2020. Studies show it improves productivity, but evidence on its effect on early-career employees is mixed and mostly based on surveys of managers. Without the perspective of young employees themselves, companies risk designing policies that slow their careers."

## Step 4: Turn the problem into a research question

A good research question is:

- **clear and focused:** one main question, with two or three sub-questions if needed
- **researchable:** you can collect the data to answer it within your time and word count
- **open:** it cannot be answered with a simple yes or no
- **original enough:** it adds something, even if modest, to existing research

Questions beginning with *how*, *why* and *to what extent* usually work best.

> **Tip:** test your question by writing the title of your future thesis and the first sentence of its conclusion. If you cannot imagine the answer's shape, the question is probably too vague.

## Checklist before you talk to your supervisor

- Can I explain the problem in two sentences?
- Have I found at least five recent sources that show the gap?
- Is the question narrow enough for my word count? See [how long a dissertation is](/blog/@dissertation-length).
- Do I know what data I need and how to get it?
- Does the question fit the methods I can use?

Once the problem and question are clear, you can write your [research proposal](/blog/@research-proposal) and plan the [structure of your thesis](/blog/@dissertation-structure).

If you need help defining your research problem or writing your thesis, our [thesis writing service](/services/thesis) matches you with a writer from your field.
`,
  },
  {
    id: "systematic-review",
    slug: "literature-review-vs-systematic-review",
    title: "Literature review vs systematic review: what is the difference?",
    description:
      "The differences between a narrative literature review and a systematic review, when to use each, and the steps of a systematic review using PRISMA.",
    body: `
Both a literature review and a systematic review summarise existing research, but they answer different needs and follow very different methods. Knowing which one your assignment or thesis requires saves weeks of work.

## The short answer

- A **literature review** (or narrative review) gives an overview of what is known about a topic, organised by themes and debates, to set the scene for your own research.
- A **systematic review** answers one precise question by finding and assessing **all** relevant studies, using a predefined and reproducible method.

## The main differences

- **Question:** a literature review covers a broad topic; a systematic review answers a narrow, focused question, often framed with PICO (population, intervention, comparison, outcome).
- **Search:** a literature review searches selectively; a systematic review searches several databases with a documented search strategy.
- **Selection:** a literature review chooses the most relevant studies; a systematic review applies explicit inclusion and exclusion criteria, often with two independent reviewers.
- **Quality appraisal:** optional in a literature review; required in a systematic review, using tools such as CASP checklists or risk-of-bias assessments.
- **Synthesis:** a literature review synthesises by theme; a systematic review uses a structured narrative synthesis or a meta-analysis that combines results statistically.
- **Reproducibility:** a literature review cannot usually be repeated exactly; a systematic review should give the same result if someone else follows the protocol.
- **Time:** a literature review takes weeks; a systematic review often takes months.

## When to use each

Use a **literature review** when:

- it is a chapter of a thesis or dissertation that introduces your own research
- your topic is broad or new, with varied types of evidence
- you need to show the theoretical background and the gap your study fills

Use a **systematic review** when:

- your assignment or dissertation is itself a review, common in nursing, medicine, public health and psychology
- you need to know what the evidence says about one specific question, for example the effectiveness of an intervention
- your supervisor or programme asks for PRISMA or a protocol

There are also middle options: a **scoping review** maps the evidence on a broad topic systematically without appraising quality, and a **rapid review** simplifies some steps to save time.

## The steps of a systematic review

1. Define a focused question, for example with PICO.
2. Write a protocol and, for larger reviews, register it (for example in PROSPERO).
3. Build a search strategy with keywords and synonyms, and run it in several databases such as PubMed, CINAHL, PsycINFO or Scopus.
4. Screen titles and abstracts, then full texts, against your criteria.
5. Appraise the quality of each included study.
6. Extract the data into a table.
7. Synthesise the findings, narratively or with a meta-analysis.
8. Report the process with a PRISMA flow diagram showing how many studies were found, excluded and included.

> **Tip:** keep a log of every search: the database, the date, the exact search string and the number of results. You will need it for the methods section and the PRISMA diagram.

## Writing either type well

Whichever you write, avoid summarising studies one by one. Compare them, show where they agree and disagree, and explain what the evidence means for your question. Our guide on [how to write a literature review](/blog/@literature-review) covers this in six steps, and our guide to [citation styles](/blog/@citation-styles) helps with the reference list.

Our [literature review service](/services/literature-review) covers narrative, scoping and systematic reviews, written by a specialist who knows the databases in your field.
`,
  },
];

export default posts;
