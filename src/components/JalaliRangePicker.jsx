import { useEffect, useRef, useState } from "react";
import moment from "jalali-moment";
import "../assets/scss/vendor/jalaliDatePicker.scss";

const months = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const weekDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export default function JalaliDateRangePicker({ onChange }) {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(moment());
  const [range, setRange] = useState({
    from: null,
    to: null,
  });

  const ref = useRef();

  const startOfMonth = viewDate.clone().startOf("jMonth");
  const endOfMonth = viewDate.clone().endOf("jMonth");

  const days = [];
  const emptyDays = startOfMonth.day();

  for (let i = 0; i < emptyDays; i++) {
    days.push(null);
  }

  for (let i = 1; i <= endOfMonth.jDate(); i++) {
    days.push(i);
  }

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  const selectDay = (day) => {
    if (!day) return;

    const selectedDate = viewDate.clone().jDate(day);

    if (!range.from || (range.from && range.to)) {
      const newRange = {
        from: selectedDate,
        to: null,
      };

      setRange(newRange);
      onChange?.(newRange);
      setOpen(false);
      return;
    }

    if (selectedDate.isBefore(range.from, "day")) {
      const newRange = {
        from: selectedDate,
        to: range.from,
      };

      setRange(newRange);
      onChange?.(newRange);
    } else {
      const newRange = {
        ...range,
        to: selectedDate,
      };

      setRange(newRange);
      onChange?.(newRange);
      setOpen(false);
    }
  };

  const clearRange = () => {
    const empty = {
      from: null,
      to: null,
    };

    setRange(empty);
    onChange?.(empty);
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.format("jYYYY/jMM/jDD");
  };

  return (
    <div className="jd-wrapper" ref={ref}>
      <span className="jd-input" onClick={() => setOpen(!open)}>
        {range.from
          ? formatDate(range.from)
          : "از تاریخ"}
</span>
<span className="jd-sep">-</span> <span className="jd-input" onClick={() => setOpen(!open)}>
     

        {range.to
          ? formatDate(range.to)
          : "تا تاریخ"}
      </span>

      {open && (
        <div className="jd-popup">

          <div className="jd-header">

            <button
              onClick={() =>
                setViewDate(
                  viewDate.clone().subtract(1, "jMonth")
                )
              }
            >
              ❮ 
            </button>

            <h5>
              {
                months[viewDate.jMonth()]
              }
              {" "}
              <span>{viewDate.jYear()}</span>
            </h5>

            <button
              onClick={() =>
                setViewDate(
                  viewDate.clone().add(1, "jMonth")
                )
              }
            >
             ❯
            </button>

          </div>

          <div className="jd-weekdays">
            {weekDays.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="jd-days">
            {days.map((day, index) => {
              const currentDate = day
                ? viewDate.clone().jDate(day)
                : null;

              const selected =
                currentDate &&
                (
                  currentDate.isSame(range.from, "day") ||
                  currentDate.isSame(range.to, "day")
                );

              const inRange =
                currentDate &&
                range.from &&
                range.to &&
                currentDate.isAfter(range.from, "day") &&
                currentDate.isBefore(range.to, "day");

              return (
                <div
                  key={index}
                  className={`
                    jd-day
                    ${selected ? "selected" : ""}
                    ${inRange ? "in-range" : ""}
                    ${!day ? "empty" : ""}
                  `}
                  onClick={() => selectDay(day)}
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="jd-footer">
            <button onClick={clearRange}>
              پاک کردن
            </button>
          </div>

        </div>
      )}
    </div>
  );
}