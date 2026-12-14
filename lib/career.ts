// Each exercise has a concrete deliverable and a rough time budget in hours.
export const catalog = {
  HTML: [
    2,
    "Build a registration form with labels and required fields. Submit it empty and check that each error identifies its field.",
    "html5",
  ],
  CSS: [
    3,
    "Build a card grid that fits a 320px phone and a laptop. Save screenshots of both layouts.",
    "css3",
    "tailwind",
    "tailwind css",
  ],
  JavaScript: [
    5,
    "Filter a list by two criteria and sort it by date. Show a clear empty state and test a list with duplicate dates.",
    "js",
    "es6",
  ],
  TypeScript: [
    4,
    "Define success and failure types for a search response. Handle both without using type casts or the any type.",
  ],
  React: [
    5,
    "Build a searchable task list with add, edit and undo. Verify that filtering never changes the underlying tasks.",
    "reactjs",
    "react.js",
  ],
  "Next.js": [
    5,
    "Build a list page and a detail route. Add loading, missing item and error states.",
    "nextjs",
  ],
  Accessibility: [
    3,
    "Use a page with only the keyboard. Fix focus order, add visible focus and document your before and after checks.",
    "a11y",
    "wcag",
  ],
  Git: [
    2,
    "Create a feature branch, make two focused commits, merge them and write a short change summary.",
    "github",
    "gitlab",
  ],
  Testing: [
    4,
    "Write automated tests for a normal case, an empty input and a failed request. Introduce a bug and verify a test catches it.",
    "unit tests",
    "unit testing",
    "jest",
    "pytest",
    "playwright",
    "cypress",
  ],
  "Node.js": [
    5,
    "Build an endpoint that lists orders with pagination. Return a helpful error for an invalid page number.",
    "nodejs",
    "expressjs",
  ],
  "REST APIs": [
    4,
    "Design a task API with list, create and update operations. Include examples of a successful request and invalid input.",
    "restful",
    "rest api",
    "restful api",
    "restful apis",
    "rest apis",
  ],
  SQL: [
    5,
    "Create customers and orders tables. Write a query that includes customers with zero orders and verify the totals by hand.",
    "postgresql",
    "postgres",
    "mysql",
    "sqlite",
    "sql server",
  ],
  Python: [
    5,
    "Write a script that reads a CSV, handles missing values and reports totals by category. Test it with an empty file.",
    "python3",
  ],
  Pandas: [
    4,
    "Clean a CSV with duplicates and missing dates. Compare row counts before and after cleaning and explain each removal.",
  ],
  Excel: [
    3,
    "Use a pivot table to summarize a month of orders by category. Reconcile the grand total with the original sheet.",
  ],
  "Power BI": [
    5,
    "Create a report with a date filter and a category breakdown. Verify that both views agree on totals.",
    "powerbi",
  ],
  Statistics: [
    4,
    "Compare median and mean response time. Add an outlier and explain which measure better describes a typical visit.",
    "statistical analysis",
  ],
  Docker: [
    4,
    "Package a small app with a Dockerfile. Start it from a fresh build and write the exact steps in a README.",
  ],
  Redis: [
    3,
    "Cache a product lookup with an expiry. Demonstrate a cache hit, a miss and an update that invalidates the old value.",
  ],
  Java: [
    5,
    "Model a shopping cart with add and remove operations. Write tests for repeated items and invalid quantities.",
  ],
  Figma: [
    4,
    "Build a reusable button component with disabled, focused and pressed states. Use it in two screens.",
  ],
  "User research": [
    4,
    "Ask two volunteers to complete the same task. Record where they hesitate without collecting identifying details.",
    "usability testing",
    "user interviews",
    "ux research",
  ],
  Prototyping: [
    4,
    "Connect three screens into a clickable booking flow. Include a way to correct a mistaken selection.",
    "prototype",
    "prototypes",
    "wireframes",
    "wireframing",
  ],
  "React Native": [
    6,
    "Create a mobile list and detail screen. Keep the selected item when navigating back and check two screen sizes.",
  ],
  Flutter: [
    6,
    "Build an expense list with a total and an edit screen. Check that changing an expense updates the total.",
  ],
  Firebase: [
    4,
    "Use a local emulator to store and reload tasks. Show loading and empty states and handle a failed save.",
  ],
} satisfies Record<string, [number, string, ...string[]]>;

export type Skill = keyof typeof catalog;
export const skills = Object.keys(catalog) as Skill[];
export const paths = {
  "Frontend developer": [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "TypeScript",
    "React",
    "Accessibility",
    "Testing",
  ],
  "Backend developer": ["Git", "JavaScript", "Node.js", "REST APIs", "SQL", "Testing", "Docker", "Redis"],
  "Data analyst": ["Excel", "SQL", "Statistics", "Python", "Pandas", "Power BI"],
  "Mobile developer": ["Git", "JavaScript", "TypeScript", "React Native", "REST APIs", "Testing"],
  "UX designer": ["User research", "Figma", "Prototyping", "Accessibility"],
} satisfies Record<string, Skill[]>;
export type Role = keyof typeof paths;
export const roles = Object.keys(paths) as Role[];
export function detect(text: string) {
  const words =
    " " +
    text
      .toLowerCase()
      .replace(/\b(node|next|react|express)\s*\.?\s*js\b/g, "$1js")
      .replace(/[^a-z0-9]+/g, " ") +
    " ";
  return skills.filter((skill) => {
    const search = skill === "React" ? words.replace(/\breact native\b/g, " ") : words;
    const [, , ...aliases] = catalog[skill];
    return [skill, ...aliases].some((term) =>
      search.includes(" " + term.toLowerCase().replace(/[^a-z0-9]+/g, " ") + " "),
    );
  });
}
export type Plan = {
  role: Role;
  hours: number;
  known: Skill[];
  targets: Skill[];
  done: Skill[];
  notes: Partial<Record<Skill, string>>;
};
export function schedule(plan: Plan) {
  let total = 0;
  return plan.targets
    .filter((s) => !plan.known.includes(s))
    .map((skill) => {
      const [hours, task] = catalog[skill];
      const start = Math.floor(total / plan.hours) + 1;
      total += hours;
      const end = Math.ceil(total / plan.hours);
      return {
        skill,
        task,
        hours,
        week: start === end ? "Week " + start : "Weeks " + start + "–" + end,
        complete: plan.done.includes(skill),
      };
    });
}
export function toggle<T>(items: T[], value: T) {
  return items.includes(value) ? items.filter((x) => x !== value) : [...items, value];
}

export const tips: Record<Skill, string> = {
  HTML: "Start with one email field. Match the label’s for attribute to the input id. Add required, then try a blank value and an invalid address.",
  CSS: "Make three cards of different lengths. Start with one column, then try grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)).",
  JavaScript:
    "Use five tasks with status, priority and due date. Filter before sorting. Copy the array before sorting so you can restore the original order.",
  TypeScript:
    "Give each response a literal status field such as success or error. Check that field before reading the data or message.",
  React:
    "Keep the full list and search string in separate state. Derive visible tasks while rendering. Save a snapshot before each edit.",
  "Next.js":
    "Start with three records in a local array. Link each title to its ID. Try a nonexistent ID and a simulated error separately.",
  Accessibility:
    "Put your mouse aside. Use Tab, Shift+Tab, Enter and Escape. Write down each place where focus disappears or a control cannot be reached.",
  Git: "Use a disposable practice repository. Make one commit for the feature and another for a test. Review the changes before merging.",
  Testing:
    "Choose one function. Arrange sample inputs, run it and compare the result to a value you calculated independently.",
  "Node.js":
    "Use 11 sample orders and a page size of five. Pages one, two and three should return five, five and one order respectively.",
  "REST APIs":
    "Sketch the JSON for one task. Write an example GET /tasks, POST /tasks and PATCH /tasks/1. Decide how to report an empty title.",
  SQL: "Create three customers with two, one and zero orders. Start from customers with a LEFT JOIN and count order IDs instead of rows.",
  Python:
    "Start with the csv module and a dictionary of running totals. Decide whether a missing amount should be rejected or skipped and report that count.",
  Pandas:
    "Use a table with one duplicate ID and one invalid date. Try duplicated() and to_datetime with errors set to coerce. Inspect the affected rows first.",
  Excel:
    "Create columns for order ID, date, category and amount. Put category in Rows and sum of amount in Values. Compare the result with SUM.",
  "Power BI":
    "Load ten orders from a CSV. Add a total card, a bar chart by category and a date slicer. Compare the filtered total with a hand calculation.",
  Statistics:
    "Start with 100, 110, 120, 130 and 140 milliseconds. Add a 2,000 millisecond response and recalculate both measures.",
  Docker:
    "Start with a tiny app that prints a message. Copy only the files it needs into the image. Build it again in a fresh directory.",
  Redis:
    "Use one test product and a short expiry. Log whether each read came from the cache. Change the product and remove the old cached entry.",
  Java: "Represent each product by its ID and store quantities in a map. Try adding the same product twice and removing more than the current quantity.",
  Figma:
    "Start with text inside an auto-layout frame. Create a component, then add variants for each state. Try a longer label in one instance.",
  "User research":
    "Ask volunteers to find the same item without help. Note the first point of hesitation and ask what they expected to happen.",
  Prototyping:
    "Sketch selection, review and confirmation screens. Add an Edit link on the review screen and test whether it preserves the earlier selection.",
  "React Native":
    "Use three local records with stable IDs. Store the selected ID in the list screen. Check the highlight after opening and closing a detail screen.",
  Flutter:
    "Use a list of three expenses in a stateful widget. Calculate the total from the list each time the screen builds. Edit one amount and check the difference.",
  Firebase:
    "Use a demo project in the emulator. Create a single task, close the client, then reopen it. Stop the emulator to test your error message.",
};
