# Welcome Banner Lightning Web Component

A simple, reusable Lightning Web Component that displays a personalized welcome message.

## Component Structure

```
force-app/main/default/lwc/welcomeBanner/
├── welcomeBanner.html      # Component template
├── welcomeBanner.js        # Component logic
├── welcomeBanner.css       # Component styles (using SLDS)
├── welcomeBanner.js-meta.xml  # Component metadata
└── welcomeBanner.test.js   # Jest unit tests
```

## Usage

```html
<c-welcome-banner 
    title="Welcome to Space Cloud"
    subtitle="Manage your space tourism operations"
    user-name="Dr. Eva Rostova"
    show-icon="true">
</c-welcome-banner>
```

## Properties

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| `title` | String | No | "Welcome" | Title displayed in the card header |
| `subtitle` | String | No | - | Optional subtitle text |
| `userName` | String | No | - | User name for personalized greeting |
| `showIcon` | Boolean | No | false | Whether to display the space icon |

## Features

- ✅ Uses Lightning Base Components (`lightning-card`, `lightning-icon`)
- ✅ Follows SLDS (Salesforce Lightning Design System) styling
- ✅ Accessible with proper semantic HTML
- ✅ Includes Jest unit tests
- ✅ Properly documented with JSDoc comments
- ✅ Exposed for App Pages, Record Pages, and Home Pages

## Testing

Run Jest tests with:
```bash
npm test
```

## Deployment

Deploy to Salesforce using SFDX:
```bash
sfdx force:source:deploy -p force-app/main/default/lwc/welcomeBanner
```

