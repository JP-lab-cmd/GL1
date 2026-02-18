## Node & npm Verification
Node version: v24.13.1
npm version: 11.8.0

## Hello Node Output
$ node hello-node.js
{
  "app": "TaskBoard",
  "status": "Node is working",
  "timestamp": "2026-02-18T17:34:25.774Z"
}

## DevTools

Screenshot in \DevTool\Panel.png showing:
- Document request
- Status 200
- Resource loading verified

## Accessibility & Semantic Decisions

1. Semantic Landmarks:
   The use of <header>, <nav>, <main>, <section>, and <footer>
   improves accessibility by providing structure that screen readers can interpret.

2. Skip to Content Link:
   Allows keyboard and screen reader users to bypass navigation quickly.

3. Proper Label Association:
   Each form input uses a <label> with a matching "for" attribute,
   improving screen reader clarity and click usability.

4. Required Fields:
   The required attribute ensures form validation and communicates mandatory fields.
