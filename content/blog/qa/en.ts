import type { PostId, PostQA } from "@/lib/blog/types";

// Key takeaways (shown at the top of each guide) and FAQs (at the end, with
// FAQ structured data). Short, self-contained answers.
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "An undergraduate dissertation is usually 8,000–12,000 words, a master's dissertation 12,000–20,000 words and a PhD thesis 70,000–100,000 words.",
      "A double-spaced page holds about 275 words, a 1.5-spaced page about 410 and a single-spaced page about 550.",
      "Plan by chapter: roughly 10% introduction, 20–30% literature review, 10–15% methodology, 15–20% each for results and discussion, 5–10% conclusion.",
      "References, appendices, the abstract and the title page usually do not count towards the word limit; your handbook decides.",
    ],
    faqs: [
      {
        question: "How many pages is a 10,000-word dissertation?",
        answer: "About 36 pages double-spaced, 24 pages with 1.5 spacing or 18 pages single-spaced, plus the title page, contents, references and appendices.",
      },
      {
        question: "How long is a master's dissertation?",
        answer: "Most master's dissertations are 12,000 to 20,000 words, or about 45 to 75 double-spaced pages. Some programmes set 10,000 or up to 25,000 words, so check your handbook.",
      },
      {
        question: "Does the bibliography count in the word count?",
        answer: "Usually not. Most universities exclude the reference list, appendices, abstract and table of contents, but include in-text citations.",
      },
      {
        question: "Can I go over the word limit?",
        answer: "Many universities allow about 10% over or under. Beyond that you may lose marks, so cut repetition or move raw data to the appendices.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "A thesis statement is one or two sentences, usually at the end of the introduction, that state your essay's main argument.",
      "A good thesis is arguable, specific and focused enough to defend within your word count.",
      "Write it in three steps: turn the prompt into a question, answer it in one sentence, then add your main reasons and limits.",
      "Revise the thesis when the essay is finished so it matches the argument you actually made.",
    ],
    faqs: [
      {
        question: "How long should a thesis statement be?",
        answer: "One or two sentences. Longer essays may use a slightly longer thesis, but it should still be readable in one breath.",
      },
      {
        question: "Where does the thesis statement go?",
        answer: "Usually at the end of the introduction, after the hook and the context, so the reader knows your argument before the body begins.",
      },
      {
        question: "Can a thesis statement be a question?",
        answer: "No. A question tells the reader what you will explore, but the thesis must give your answer to it.",
      },
      {
        question: "What is the difference between a thesis statement and a topic sentence?",
        answer: "The thesis states the argument of the whole essay; a topic sentence states the point of one paragraph, which supports the thesis.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "The methodology chapter explains what you did to answer your research question and why that approach was appropriate.",
      "Cover research design, sample, data collection, data analysis, ethics and limitations.",
      "Justify every choice, ideally with methodology sources; describing alone is not enough.",
      "It is usually 10–15% of a thesis or dissertation and is written in the past tense.",
    ],
    faqs: [
      {
        question: "How long should a methodology chapter be?",
        answer: "Usually 10 to 15% of the total word count: about 1,000 to 1,800 words in a 12,000-word master's dissertation.",
      },
      {
        question: "What is the difference between methods and methodology?",
        answer: "Methods are the specific tools you used, such as interviews or a survey; methodology is the overall approach and the reasoning behind your choice of methods.",
      },
      {
        question: "Should the methodology be written in the past or future tense?",
        answer: "Past tense in the thesis, because the research is done. A research proposal describes the planned methodology in the future tense.",
      },
      {
        question: "Do I need to include limitations in the methodology?",
        answer: "Yes. Name the main limitations of your design and explain how you reduced their effect; you can discuss their impact on the results in the discussion chapter.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Choose the analysis method from your research question first, then the type of data, and the software last.",
      "Questions about how much or whether one thing affects another need quantitative analysis; questions about experiences and meanings need qualitative analysis.",
      "SPSS suits beginners in the social sciences, R and Python suit advanced or large analyses, Stata is common in economics and health, and NVivo is used to code qualitative data.",
      "Always check the assumptions of a statistical test and interpret results in terms of your research question.",
    ],
    faqs: [
      {
        question: "Is SPSS or R better for a dissertation?",
        answer: "SPSS is easier to learn and standard in psychology, education and nursing. R is free and more powerful but needs coding. Use what your department supports.",
      },
      {
        question: "What is the most common qualitative analysis method?",
        answer: "Thematic analysis, which identifies patterns of meaning across interviews or open-ended answers. It is flexible and accepted in most fields.",
      },
      {
        question: "Do I need NVivo for thematic analysis?",
        answer: "No. NVivo helps organise codes when you have many interviews, but a small study can be coded in Word or Excel just as rigorously.",
      },
      {
        question: "Which statistical test should I use to compare two groups?",
        answer: "An independent t-test if the data are roughly normally distributed, or the Mann-Whitney U test if they are not. For three or more groups, use ANOVA or Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Respond to every reviewer comment, point by point, quoting each comment before your answer.",
      "For each change, say what you changed and where, with page and line numbers in the revised manuscript.",
      "You may disagree with a reviewer, but do it politely and with evidence.",
      "Keep the tone grateful and factual: the editor reads your response letter as well as the reviewers.",
    ],
    faqs: [
      {
        question: "How long should a response to reviewers be?",
        answer: "As long as needed to answer every comment clearly. Short answers are fine for minor points; substantial changes deserve a full explanation.",
      },
      {
        question: "Can I refuse a reviewer's suggestion?",
        answer: "Yes, if you explain why with evidence or literature. Where possible, add a clarification to the manuscript so the concern is still addressed.",
      },
      {
        question: "How long do I have to submit revisions?",
        answer: "Journals usually give 30 to 90 days for major revisions and less for minor ones. If you need more time, ask the editor before the deadline.",
      },
      {
        question: "Does major revision mean my paper will be accepted?",
        answer: "Not automatically, but it means the journal is interested. A thorough, well-documented revision greatly increases the chance of acceptance.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "A research problem is the gap, contradiction or unanswered question your thesis addresses; it is more specific than a topic.",
      "Find it by reading recent reviews and the future research sections of studies in your field.",
      "Write the problem as a short paragraph: what is known, what is missing, and why it matters.",
      "Turn it into a focused, researchable research question, usually starting with how, why or to what extent.",
    ],
    faqs: [
      {
        question: "What is the difference between a research problem and a research question?",
        answer: "The research problem describes what is unknown or unclear; the research question is the precise question your study answers to address that problem.",
      },
      {
        question: "How do I know if my research question is too broad?",
        answer: "If you could not answer it fully within your word count and time, or it would need many different methods, it is too broad. Narrow the population, place or period.",
      },
      {
        question: "Where does the research problem go in a thesis?",
        answer: "In the introduction, after the background and before the aim and research questions. It is also summarised in the research proposal and the abstract.",
      },
      {
        question: "How many research questions should a thesis have?",
        answer: "Usually one main question, sometimes with two to four sub-questions that break it into parts.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "A literature review gives a thematic overview of a topic; a systematic review answers one precise question by finding and appraising all relevant studies.",
      "Systematic reviews use a protocol, a documented search in several databases, explicit inclusion criteria and quality appraisal.",
      "Results of a systematic review are often reported with a PRISMA flow diagram, and sometimes combined in a meta-analysis.",
      "Use a literature review for a thesis chapter; use a systematic review when the review itself is your study, common in health sciences.",
    ],
    faqs: [
      {
        question: "Is a systematic review a type of literature review?",
        answer: "Yes. It is the most rigorous type of literature review, with a predefined and reproducible method.",
      },
      {
        question: "How long does a systematic review take?",
        answer: "Often several months, because of the search, screening and appraisal steps. A student systematic review for a dissertation is usually planned over 3 to 6 months.",
      },
      {
        question: "What is PRISMA?",
        answer: "A reporting guideline for systematic reviews. Its flow diagram shows how many studies were found, screened, excluded and included.",
      },
      {
        question: "What is a scoping review?",
        answer: "A review that maps the evidence on a broad topic systematically, without appraising the quality of each study. It is useful when a field is new or varied.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "A standard dissertation has an abstract, introduction, literature review, methodology, results, discussion, conclusion, references and appendices.",
      "Typical shares: introduction 10%, literature review 20–30%, methodology 10–15%, results 15–20%, discussion 15–20%, conclusion 5–10%.",
      "Humanities dissertations often replace methodology, results and discussion with thematic chapters.",
      "Write the abstract last, and always follow your department's handbook where it differs.",
    ],
    faqs: [
      {
        question: "What are the chapters of a dissertation?",
        answer: "Usually introduction, literature review, methodology, results, discussion and conclusion, preceded by the abstract and followed by references and appendices.",
      },
      {
        question: "What is the difference between results and discussion?",
        answer: "The results chapter presents what you found without interpretation; the discussion explains what the findings mean and compares them with earlier research.",
      },
      {
        question: "Which chapter should I write first?",
        answer: "Many students start with the literature review and methodology, write results and discussion after the analysis, and finish with the introduction, conclusion and abstract.",
      },
      {
        question: "Is a thesis structured the same way as a dissertation?",
        answer: "Yes, in most countries the structure is the same; only the length and the name differ between universities.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "A literature review shows what is known about a topic, how studies relate to each other and where the gap for your research lies.",
      "Write it in six steps: define the scope, search systematically, evaluate sources, find themes and gaps, choose a structure, write critically.",
      "Organise by theme or debate, not as a list of summaries of individual studies.",
      "In a dissertation it is usually 20–30% of the word count.",
    ],
    faqs: [
      {
        question: "How many sources should a literature review have?",
        answer: "It depends on the level: often 20 to 40 for an undergraduate dissertation, 40 to 80 for a master's and more for a PhD. Relevance matters more than the number.",
      },
      {
        question: "How do I structure a literature review?",
        answer: "Most reviews are structured by theme; others are chronological or methodological. Each section compares studies and ends with what is still unknown.",
      },
      {
        question: "Can a literature review include my own opinion?",
        answer: "It includes your critical evaluation, based on evidence: which studies are stronger, where they disagree and what is missing, rather than personal opinion.",
      },
      {
        question: "What is the difference between a literature review and an annotated bibliography?",
        answer: "An annotated bibliography summarises sources one by one; a literature review synthesises them into an argument organised by theme.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA is standard in psychology, education, nursing and social sciences; Harvard is common in UK universities; MLA in literature and languages; Chicago in history.",
      "Vancouver (medicine) and IEEE (engineering) use numbered references.",
      "Follow the style in your brief or handbook, and use one style consistently.",
      "A reference manager such as Zotero, Mendeley or EndNote saves time and prevents errors.",
    ],
    faqs: [
      {
        question: "What is the difference between APA and Harvard?",
        answer: "Both are author-date styles. APA has one official manual (7th edition) with strict rules; Harvard has many university versions, so follow your institution's guide.",
      },
      {
        question: "Which citation style should I use if none is specified?",
        answer: "Ask your tutor, or use the most common style in your field: APA for social sciences, MLA for humanities, Vancouver for medicine, IEEE for engineering.",
      },
      {
        question: "What is the difference between a reference list and a bibliography?",
        answer: "A reference list includes only the sources you cited; a bibliography can also include sources you read but did not cite.",
      },
      {
        question: "Do I need to cite paraphrased ideas?",
        answer: "Yes. Every idea, fact or finding taken from a source needs a citation, whether you quote it or put it in your own words.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "A research proposal shows that your project is relevant, original, feasible and well planned.",
      "It usually includes a title, background, aims and research questions, literature review, methodology, ethics, timeline and references.",
      "Dissertation proposals are often 1,000–2,000 words; master's and PhD application proposals 1,500–3,000 words.",
      "Be specific about methods and timing: vague plans are the most common reason proposals are rejected.",
    ],
    faqs: [
      {
        question: "How long is a research proposal?",
        answer: "Often 1,000 to 2,000 words for a dissertation and 1,500 to 3,000 words for a master's or PhD application. Always follow the stated limit.",
      },
      {
        question: "What is the most important part of a research proposal?",
        answer: "The research question and methodology: reviewers want to see a clear question and a realistic way to answer it.",
      },
      {
        question: "Can I change my research after the proposal is approved?",
        answer: "Usually yes, within reason. Small changes are normal; discuss bigger changes with your supervisor and explain them in your methodology.",
      },
      {
        question: "Does a research proposal need references?",
        answer: "Yes. It should cite the key studies that show the gap and support your methods, in the citation style your programme uses.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "An essay introduction has three parts: a hook, the context and a thesis statement.",
      "It is usually about 10% of the essay: around 100 words for 1,000 words, 200–250 words for 2,500 words.",
      "End with a clear thesis and, for longer essays, a short outline of the structure.",
      "Many writers draft the introduction last, once they know what the essay argues.",
    ],
    faqs: [
      {
        question: "How long should an essay introduction be?",
        answer: "About 10% of the total word count, usually one paragraph for essays under 3,000 words.",
      },
      {
        question: "What is a good hook for an academic essay?",
        answer: "A relevant fact, statistic, short example or problem that leads directly into your topic. Avoid dictionary definitions and broad statements about history.",
      },
      {
        question: "Should I write the introduction first or last?",
        answer: "Draft a short version first to guide you, then rewrite it at the end so it matches the essay's final argument.",
      },
      {
        question: "Can I use \"I\" in an essay introduction?",
        answer: "It depends on your field and tutor. Reflective essays often use it; most argumentative essays prefer an impersonal style.",
      },
    ],
  },
};

export default qa;
