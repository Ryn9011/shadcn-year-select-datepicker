# Custom Shadcn DatePicker with Year Select

A React DatePicker built on [shadcn/ui](https://ui.shadcn.com/) components, enhanced with a **year selector dropdown** — a feature missing in the default shadcn calendar.

---

## Features

- Uses shadcn’s `Popover`, `Calendar`, `Select`, and `Button` components.
- Adds a **year selector dropdown** above the calendar for quick year navigation.
- Formats selected date according to the user's local locale.
- Closes popover automatically when a date is selected.
- Clean, accessible UI.

---

## Installation & Dependencies

Make sure you have the following installed in your project:

- `react` (>=18)
- `date-fns`
- `lucide-react` (for the calendar icon)
- The necessary UI components from [shadcn/ui](https://ui.shadcn.com/) or your own equivalent implementations:
  - `Popover`, `PopoverTrigger`, `PopoverContent`
  - `Calendar`
  - `Button`
  - `Select`, `SelectTrigger`, `SelectContent`, `SelectItem`, `SelectValue`

Additionally, you need the utility function `cn` (classNames helper). If you don't have it, you can use [classnames](https://www.npmjs.com/package/classnames) package or implement a simple helper.

##Example Usage
```tsx
import React, { useState } from "react";
import DatePicker from "date-picker-year-select";

// Import required shadcn components and cn utility in your project
// import { Popover, PopoverTrigger, PopoverContent } from "shadcn-ui";
// import { Calendar } from "shadcn-ui";
// import { Button } from "shadcn-ui";
// import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "shadcn-ui";
// import { cn } from "your-utils-path";

export default function App() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div>
        <DatePicker value={field.value} onChange={(date) => field.onChange(date)} />
    </div>
  );
}

```