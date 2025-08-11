import React, { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../src/components/ui/popover";
import { Calendar } from "../src/components/ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "../src/lib/utils";
import { format } from "date-fns";
import { Button } from "../src/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../src/components/ui";

interface DatePickerProps {  
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  defaultValue?: Date | null;
}

// date picker is created from popover components and calendar. It is futher customised as doesn't include year picker by default.

const DatePicker = ({ value, onChange }: DatePickerProps) => {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(value ?? new Date());

  useEffect(() => {
    if (value) setMonth(value);
  }, [value]);

  // ensure local locale is used.
  function formatDateString(dateString: string | Date): Date {

    if (dateString === null) {
      return new Date();
    }
    const date = new Date(dateString)

    const year = date.toLocaleString('default', { year: 'numeric' })
    const month = date.toLocaleString('default', { month: '2-digit' })
    const day = date.toLocaleString('default', { day: '2-digit' })
    
    return new Date(year + '-' + month + '-' + day)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-[190px] justify-start text-left font-normal focus-visible:ring-[#ed6d20] focus-visible:ring-[2px] focus-visible:opacity-50 h-8 rounded-[3px]",
            !value && "text-muted-foreground"
          )}
        >
          {value ? format(value, "PPP") : <span>Select a start-date</span>}
          <CalendarIcon className="ml-2 h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <div className="flex justify-center p-2 pb-0">
          <Select
            defaultValue={month?.getFullYear().toString()}
            onValueChange={(year) => {
              setMonth(new Date(Number(year), month.getMonth()));
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent className="text-center">
              {Array.from({ length: 5 }, (_, i) => {
                const year = 2025 + i;
                return (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        <Calendar
          mode="single"
          selected={value ?? undefined}
          onSelect={(date: Date | undefined) => {
            onChange?.(formatDateString(date!) ?? null);
            setOpen(false);
          }}
          month={month}
          onMonthChange={setMonth}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;


