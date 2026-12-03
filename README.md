# Template Method in TypeScript

Small, runnable TypeScript examples of the **Template Method** pattern from *Design Patterns* (Gamma, Helm, Johnson, Vlissides).

> Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.

## The idea in 30 seconds

A base class owns a public method (the *template method*) that calls a fixed sequence of steps. Subclasses fill in some of those steps, but they never change the order.

```
export()                     ← template method: fixed order
 ├─ filterActive()   🔒      common step, private, same for everyone
 ├─ formatHeader()   🪝      hook, has a default, override if needed
 ├─ formatBody()     ✏️      abstract, every subclass must implement it
 └─ save()           🔒      common step, private, same for everyone
```

There are three kinds of steps:

| Kind | Modifier | Who implements it |
|---|---|---|
| Common step | `private` | The base class only |
| Abstract step | `protected abstract` | Every subclass, required |
| Hook | `protected`, with a default body | A subclass, if it needs to |

This is the **Hollywood Principle**: *"Don't call us, we'll call you."* Subclasses don't drive the algorithm. The base class calls them when it's their turn.

## Examples

| File | What it shows |
|---|---|
| [`code/01-before.ts`](code/01-before.ts) | The problem: two exporters with a copy-pasted algorithm. One copy has lost a step (filtering), and their logs have drifted apart. |
| [`code/02-template-method.ts`](code/02-template-method.ts) | The fix: `ReportExporter.export()` as a template method with private steps, an abstract step and a hook. Adding a Markdown exporter takes a few lines. |
| [`code/03-our-project-base-job.ts`](code/03-our-project-base-job.ts) | A background job lifecycle: status updates, setup, `try / catch / finally` and cleanup live in the base class, and subclasses implement only `entryPoint()`. |
| [`code/04-idea-git-webhooks.ts`](code/04-idea-git-webhooks.ts) | Git providers (GitHub, GitLab) that share the "create webhook" flow: auth, URL generation and error mapping are common, and only the request shape differs. |
| [`code/data.ts`](code/data.ts) | Sample data |

Read them in order. Each file runs on its own.

## Running

Requires Node.js 18+.

```bash
cd code
npm i --no-save typescript ts-node @types/node

npx ts-node 01-before.ts
npx ts-node 02-template-method.ts
npx ts-node 03-our-project-base-job.ts
npx ts-node 04-idea-git-webhooks.ts
```

Type-check everything with `npx tsc --noEmit -p .`

## Things to watch out for

- **An abstract class is not automatically a Template Method.** The pattern needs a method in the base class that fixes the order of the steps. A base class that only declares abstract methods is just a contract.
- **TypeScript has no `final`.** A subclass can still override the template method itself. Keep common steps `private`, enable `noImplicitOverride` in `tsconfig.json`, and make it clear in code review that the template method must not be overridden.
- **Too many abstract steps is a smell.** If most subclasses implement a step as an empty body, it should be a hook with a default.
- **Inheritance is rigid.** A class can extend only one base, and you choose the behaviour at compile time. If the steps need to be swapped at runtime or combined freely, consider **Strategy** (composition) instead.

## Related patterns

- **Strategy**: varies the *whole* algorithm through composition. Template Method varies *parts* of it through inheritance.
- **Factory Method**: often turns out to be one step of a template method, the one that creates an object.
- **Hooks in frameworks**: lifecycle methods (`onInit`, `onDestroy`, and so on) are hooks in the sense used here. The framework owns the template method.

