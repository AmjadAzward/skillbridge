import type { Skill } from "./career";
export const guides: Record<Skill, [string, string]> = {
  HTML: [
    "MDN · Structuring content",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
  ],
  CSS: ["MDN · CSS layout", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout"],
  JavaScript: ["JavaScript.info · Array methods", "https://javascript.info/array-methods"],
  TypeScript: [
    "TypeScript handbook · Narrowing",
    "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
  ],
  React: ["React · Thinking in React", "https://react.dev/learn/thinking-in-react"],
  "Next.js": ["Next.js Learn · Building a dashboard", "https://nextjs.org/learn/dashboard-app"],
  Accessibility: ["W3C · Easy accessibility checks", "https://www.w3.org/WAI/test-evaluate/easy-checks/"],
  Git: [
    "Pro Git · Branching and merging",
    "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
  ],
  Testing: ["Vitest · Getting started", "https://vitest.dev/guide/"],
  "Node.js": ["Node.js · Introduction", "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"],
  "REST APIs": [
    "MDN · HTTP request methods",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods",
  ],
  SQL: ["SQLBolt · Interactive SQL exercises", "https://sqlbolt.com/"],
  Python: ["Python · Reading CSV files", "https://docs.python.org/3/library/csv.html"],
  Pandas: ["pandas · Getting started", "https://pandas.pydata.org/docs/getting_started/intro_tutorials/"],
  Excel: [
    "Microsoft · Create a PivotTable",
    "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576",
  ],
  "Power BI": [
    "Microsoft Learn · Power BI training",
    "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/",
  ],
  Statistics: [
    "Khan Academy · Statistics and probability",
    "https://www.khanacademy.org/math/statistics-probability",
  ],
  Docker: ["Docker · Get started", "https://docs.docker.com/get-started/"],
  Redis: ["Redis · Getting started", "https://redis.io/docs/latest/develop/get-started/"],
  Java: ["Java · Collections", "https://dev.java/learn/api/collections-framework/"],
  Figma: [
    "Figma · Components",
    "https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma",
  ],
  "User research": [
    "GOV.UK · Moderated usability testing",
    "https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing",
  ],
  Prototyping: ["GOV.UK · Making prototypes", "https://www.gov.uk/service-manual/design/making-prototypes"],
  "React Native": ["React Native · List views", "https://reactnative.dev/docs/using-a-listview"],
  Flutter: ["Flutter · First app codelab", "https://docs.flutter.dev/get-started/codelab"],
  Firebase: ["Firebase · Emulator Suite", "https://firebase.google.com/docs/emulator-suite"],
};
