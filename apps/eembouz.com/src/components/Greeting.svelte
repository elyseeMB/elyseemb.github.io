<script lang="ts">
  type Messages = {
    newYear: string;
    christmas: string;
    newYearsEve: string;
    easter: string;
    valentines: string;
    halloween: string;
    day: string;
    evening: string;
    night: string;
  };

  let { messages }: { messages: Messages } = $props();

  function getEaster(year: number) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const isDate = (date: Date, month: number, day: number) =>
    date.getMonth() + 1 === month && date.getDate() === day;

  function getGreeting(date = new Date()) {
    if (isDate(date, 1, 1)) return messages.newYear;
    if (isDate(date, 12, 24) || isDate(date, 12, 25)) return messages.christmas;
    if (isDate(date, 12, 31)) return messages.newYearsEve;
    if (isDate(date, 2, 14)) return messages.valentines;
    if (isDate(date, 10, 31)) return messages.halloween;

    const easter = getEaster(date.getFullYear());
    const monday = new Date(easter);
    monday.setDate(easter.getDate() + 1);
    if (sameDay(date, easter) || sameDay(date, monday)) return messages.easter;

    const hours = date.getHours();
    if (hours >= 5 && hours < 19) return messages.day;
    if (hours >= 19 && hours < 22) return messages.evening;
    return messages.night;
  }

  let message = $state('');

  $effect(() => {
    const update = () => (message = getGreeting());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  });
</script>

{@html message}
