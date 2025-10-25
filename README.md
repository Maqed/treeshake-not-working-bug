# Tree Shake Bug

To build the app

```
pnpm build
```

note that in the web build dist, in ui-[hash].js there will be the rest of the components which shouldn't be there because we aren't using them in the web app. They should be tree shaken.
