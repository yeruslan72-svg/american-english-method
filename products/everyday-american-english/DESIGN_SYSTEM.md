# Everyday American English — Visual Design Standard

**Status:** approved design direction for prototype development; not a finished production layout  
**Applies to:** Learner's Book and Practice Workbook  
**Working branch:** feature/everyday-american-english-product

## 1. Design objective

Create a polished, readable A4 self-study publication for Russian-speaking adult learners. The result should feel like a coherent educational product, not a collection of web notes or plain exported Markdown.

The two books share one AEM identity but have distinct page functions:
- **Learner's Book:** explain, demonstrate, compare, and model natural language.
- **Practice Workbook:** prompt active recall, written responses, and independent practice.

## 2. Brand identity

Use the existing AEM emblem only:
- Asset: `public/images/branding/aem-eagle.jpg`
- Do not redraw, replace, or substitute the eagle or flag.
- Cover: prominent emblem with generous clear space.
- Interior pages: compact emblem in the running header or footer; do not let it compete with lesson content.

### Core palette

| Role | Color | Hex |
|---|---|---|
| Primary navy | Main headings, header bars | `#142B49` |
| AEM gold | Key expressions, fine rules, highlights | `#C7A45A` |
| White | Main page background and reversed text | `#FFFFFF` |
| Restrained red | Occasional warning or emphasis only | `#A83A3A` |
| Body text | Main reading text | `#263238` |
| Soft panel | Explanation and exercise backgrounds | `#F3F6F9` |
| Muted text | Captions, page metadata | `#64748B` |

Do not use large red areas, gradients, decorative stars, or repeated flag motifs. The emblem is the main patriotic brand cue.

## 3. Typography

Preferred typefaces:
- **Montserrat:** cover title, unit titles, section headings.
- **Source Sans 3:** body copy, examples, tables, exercise prompts.

Use embedded fonts in final PDFs. If either family is unavailable in the production environment, choose a metrically compatible sans-serif fallback and check line wrapping again.

Suggested A4 sizes:
- Cover title: 27–32 pt
- Unit title: 21–24 pt
- Section heading: 13–15 pt
- Body text: 10.5–11 pt
- English target expression: 12–13 pt, semibold
- Translation and notes: 9.5–10.5 pt
- Footer: 8–8.5 pt

Keep line spacing comfortable. Avoid long, dense paragraphs and overly small text.

## 4. Page geometry and navigation

- Page size: A4 portrait (210 × 297 mm).
- Target margins: 17–18 mm.
- Use a consistent grid and align all panels to it.
- Running header: compact AEM emblem, course title, and current part or unit.
- Footer: short course label and page number.
- Keep headings with the content that follows; do not leave isolated headings at the bottom of a page.
- Avoid splitting a dialogue or an expression block across pages where practical.
- Use consistent spacing before and after headings, panels, and exercises.

## 5. Learner's Book page language

Use this visual hierarchy:
1. Unit number and title in navy.
2. Short learning outcome or situation statement.
3. Core expression panels with the English phrase prominent.
4. Russian meaning directly below the phrase.
5. Usage and tone note in a quieter text style.
6. Example dialogue with clearly differentiated speaker labels.
7. Translation placed directly after or alongside the English dialogue, depending on available space.
8. Occasional gold rule or small gold label to guide the eye.

Expression panel anatomy:
- English expression (most prominent).
- Russian meaning.
- One concise usage explanation.
- Example in context.
- Tone/register label where useful.

Recognition-only expressions must have a distinct, consistent label so learners do not mistake them for required active vocabulary.

## 6. Practice Workbook page language

Keep the same typography, palette, header, footer, and grid as the Learner's Book.

Differentiate the workbook through function:
- Exercise numbers and task labels use navy.
- Short instruction panels use a pale neutral background.
- Writing areas are spacious, with clear lines or answer boxes.
- Multiple-choice options have consistent indentation.
- Do not place decorative graphics behind writing areas.
- Keep answer keys in a clearly identified section, visually separate from unanswered tasks.

The workbook must remain comfortable to print in grayscale. Color must never be the only way to distinguish task types or meaning.

## 7. First prototype: two A4 pages

### Page A — Learner's Book

Use Unit 1, **Ability, Confidence & Possibilities**.

Suggested content:
- Unit title and a one-sentence learning goal.
- Three expression panels:
  - **I think I can handle it.** — Думаю, я с этим справлюсь.
  - **I've got this.** — Я справлюсь. Всё под контролем.
  - **I'm up for it.** — Я за! Я готов.
- Brief usage/tone distinctions, especially ability versus willingness.
- A compact two-speaker mini-dialogue, with Russian translation.

The page should demonstrate the hierarchy and readability of the teaching content, not attempt to squeeze the whole unit onto one page.

### Page B — Practice Workbook

Use the companion Unit 1 workbook content.

Suggested content:
- Unit title and short instruction.
- Three multiple-choice questions from the workbook.
- One short dialogue-completion task.
- A clearly visible personal-response area with generous writing space.

The page should demonstrate that the learner can comfortably write answers by hand after printing.

## 8. Cover direction

The cover should be restrained and confident:
- Original AEM eagle/US flag emblem as the central brand mark.
- Course title: **EVERYDAY AMERICAN ENGLISH**.
- Descriptor: **A practical self-study course for Russian-speaking adults**.
- Separate identifiers for **Learner's Book** and **Practice Workbook**.
- Navy background or a clean white background with navy and gold structure; use the same choice across both covers.
- No stock photos or unrelated decorative illustrations.

## 9. Accessibility and production checks

Before approving the final design:
- Check contrast and legibility at normal print size.
- Check the pages in color and grayscale.
- Confirm Russian and English characters render correctly.
- Embed fonts in the PDF.
- Check that no text, logo, or page number is clipped.
- Check page breaks, dialogue continuity, and writing space.
- Review on desktop and a typical phone PDF viewer.
- Do not label the product finished until all nine units and the workbook have passed editorial and layout review.

## 10. Approval sequence

1. Produce one Learner's Book sample page and one Practice Workbook sample page.
2. Review visual hierarchy, typography, spacing, logo scale, and print usability.
3. Revise the two samples.
4. Only after approval, apply the system to all nine units and the complete workbook.
5. Export and inspect the complete PDFs.

**Important:** this document defines the design direction. It is not itself the visual PDF prototype and does not mean the books are ready for sale.
