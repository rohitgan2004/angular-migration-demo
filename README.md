# Walmart Storefront Demo - Angular 14

A sample Angular 14 application demonstrating enterprise patterns commonly found in large-scale retail applications. This project is designed for demonstrating automated Angular 14 → 18 migrations using Devin AI.

## 🎯 Purpose

This repository serves as a realistic demo for showcasing:
- **Automated Angular Migrations**: Devin can migrate this codebase from Angular 14 to Angular 18
- **Enterprise Patterns**: Real-world patterns found in large Angular codebases
- **Migration Challenges**: Components and patterns that require automated transformation

## 🔄 Migration Targets

### NgModule → Standalone Components
```typescript
// Before (Angular 14)
@NgModule({
  declarations: [AppComponent, HeaderComponent],
  imports: [BrowserModule, HttpClientModule],
  bootstrap: [AppComponent]
})
export class AppModule { }

// After (Angular 18)
bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(), provideRouter(routes)]
});
```

### *ngIf/*ngFor → @if/@for Control Flow
```html
<!-- Before -->
<div *ngIf="loading">Loading...</div>
<div *ngFor="let item of items">{{ item.name }}</div>

<!-- After -->
@if (loading) {
  <div>Loading...</div>
}
@for (item of items; track item.id) {
  <div>{{ item.name }}</div>
}
```

### ngSwitch → @switch
```html
<!-- Before -->
<div [ngSwitch]="status">
  <span *ngSwitchCase="'active'">Active</span>
  <span *ngSwitchDefault>Unknown</span>
</div>

<!-- After -->
@switch (status) {
  @case ('active') { <span>Active</span> }
  @default { <span>Unknown</span> }
}
```

### HttpClientModule → provideHttpClient()
```typescript
// Before
imports: [HttpClientModule]

// After
providers: [provideHttpClient()]
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Navigation with *ngIf patterns
│   │   ├── product-list/    # *ngFor, ngSwitch patterns
│   │   └── cart/            # Complex *ngIf/else patterns
│   ├── services/
│   │   ├── product.service.ts  # HttpClient usage
│   │   └── cart.service.ts     # BehaviorSubject state
│   ├── app.module.ts        # NgModule (migration target)
│   └── app-routing.module.ts
├── environments/
└── styles.scss
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Run tests
ng test

# Build for production
ng build
```

## 🤖 Devin Migration Commands

When Devin migrates this project, it will run:

```bash
# Update to Angular 18
ng update @angular/core@18 @angular/cli@18

# Migrate to standalone components
ng generate @angular/core:standalone

# Convert to new control flow syntax
ng generate @angular/core:control-flow
```

## 📊 Migration Metrics

| Metric | Count |
|--------|-------|
| Components | 4 |
| Services | 2 |
| Test Files | 3 |
| *ngIf instances | 12 |
| *ngFor instances | 3 |
| ngSwitch instances | 1 |
| HttpClientModule imports | 1 |

## 📝 License

MIT - This is a demo project for Cognition AI demonstrations.
