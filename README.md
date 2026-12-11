# Angular 19 Native Federation — Banking Micro Frontends

A practical starter for an Angular 19 shell with three independently served remotes: Dashboard, Accounts, and Payments. It demonstrates Native Federation using a runtime manifest and cross-MFE communication through `window.__HOST_SERVICES__`.

> **Important:** This repository contains the application source templates and a reproducible setup guide. Native Federation's Angular CLI schematic generates version-sensitive workspace/build configuration; follow the setup steps below first, then replace the generated source files with the matching files in this repository. This avoids committing stale generated builder configuration.

## Architecture

| App | Port | Responsibility |
|---|---:|---|
| Shell (host) | 4200 | Navigation, runtime manifest, shared host event bus |
| Dashboard (remote) | 4201 | Publishes selected-account events |
| Accounts (remote) | 4202 | Listens for selected-account events |
| Payments (remote) | 4203 | Publishes payment-completed events |

## 1. Create the Angular workspace

Use Node.js 20.11+ and npm. Create an Angular 19 workspace with routing and CSS:

```bash
npx -p @angular/cli@19 ng new banking-mfe --create-application=false --package-manager=npm
cd banking-mfe
ng generate application shell --routing --style=css
ng generate application dashboard --routing --style=css
ng generate application accounts --routing --style=css
ng generate application payments --routing --style=css
```

## 2. Add Native Federation

Run the schematic for each project. The host uses a manifest; each remote exposes its root component.

```bash
ng add @angular-architects/native-federation@^19 --project shell --type dynamic-host --port 4200
ng add @angular-architects/native-federation@^19 --project dashboard --type remote --port 4201
ng add @angular-architects/native-federation@^19 --project accounts --type remote --port 4202
ng add @angular-architects/native-federation@^19 --project payments --type remote --port 4203
```

If your installed schematic prompts for a host type, choose the dynamic host option. If it asks which exposed module to configure in a remote, expose `./Component` pointing to that remote's standalone root component. Keep the generated federation/build configuration; it is tied to the schematic version.

## 3. Copy the source templates

Copy the contents of this repository's `projects/` directory into the corresponding generated `projects/` directory in your workspace, replacing the matching `src/app` and bootstrap files. Keep each project's generated `federation.config.js`, `project.json` / `angular.json`, and generated `main.ts` only where the schematic requires them. Apply the `main.ts` and `federation.manifest.json` examples below if the schematic generated different names.

Expected source layout:

```text
projects/
  shell/src/
    main.ts
    bootstrap.ts
    federation.manifest.json
    app/host-services.ts
    app/app.component.ts
    app/app.component.html
    app/app.routes.ts
  dashboard/src/app/app.component.ts
  accounts/src/app/app.component.ts
  payments/src/app/app.component.ts
```

## 4. Run the four apps

Open four terminals from the workspace root:

```bash
ng serve shell
ng serve dashboard
ng serve accounts
ng serve payments
```

Open `http://localhost:4200`. Confirm the remote URLs in `projects/shell/src/federation.manifest.json` match the generated remote output URLs. The schematic may name the remote entry file `remoteEntry.json`; use that exact generated filename.

## Runtime manifest and loading

The host calls `initFederation('federation.manifest.json')` before bootstrapping Angular. The route loader then resolves remote exposed modules by manifest key:

```ts
loadRemoteModule('dashboard', './Component')
```

## Cross-MFE communication

The shell installs one typed event bus at `window.__HOST_SERVICES__`. Dashboard emits `ACCOUNT_SELECTED`; Accounts subscribes and updates its view. Payments emits `PAYMENT_COMPLETED`. Subscriptions return an unsubscribe function and are cleaned up on component destroy.

## Notes

- This is a learning/demo app; it uses mock account/payment data and does not connect to a bank or process real payments.
- In production, validate event payloads at runtime, version your event contracts, handle remote load failures, and avoid placing secrets or sensitive customer data on `window`.
- All remotes should agree on Angular/runtime compatibility. Share dependencies only when the federation configuration explicitly supports the intended singleton/version policy.
- For deployment, publish each remote independently and update the host manifest to the deployed remote entry URLs.

## Useful references

- [Angular Architects Native Federation](https://www.angulararchitects.io/en/blog/)
- [Native Federation package](https://www.npmjs.com/package/@angular-architects/native-federation)
- [Angular CLI](https://angular.dev/tools/cli)