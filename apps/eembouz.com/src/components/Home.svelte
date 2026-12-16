<script lang="ts">
  import Bubble from "./Bubble.svelte";
  import Greeting from "./Greeting.svelte";

  type Copy = {
    hello: string;
    name: string;
    bio: string;
    projectsPrefix: string;
    projectsAnd: string;
    blogPrefix: string;
    blogLink: string;
    socialPrefix: string;
    socialAnd: string;
    contactPrefix: string;
    signature: string;
    languageLabel: string;
    loading: string;
    greeting: {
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
  };

  type LanguageOption = {
    code: string;
    label: string;
    href: string;
    current: boolean;
  };

  let {
    copy,
    languages,
    currentLocale,
  }: { copy: Copy; languages: LanguageOption[]; currentLocale: string } =
    $props();

  function onLanguageChange(event: Event) {
    const target = event.currentTarget as HTMLSelectElement;
    if (target.value) {
      window.location.href = target.value;
    }
  }
</script>

<div class="relative min-h-dvh w-full overflow-visible font-sans">
  <div
    class="mx-auto flex min-h-dvh w-full max-w-[42rem] flex-col gap-[0.25rem] px-[0.9rem] py-[1rem]"
  >
    <Bubble loadingLabel={copy.loading}>{copy.hello}</Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.name}</Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.bio}</Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.projectsPrefix}
      <a
        class="underline"
        href="https://veille.safecoffi.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Veille Tech
      </a>
      {copy.projectsAnd}
      <a
        class="underline"
        href="https://watch.eembouz.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Movie
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.blogPrefix}
      <a
        class="underline"
        href="https://blog.eembouz.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.blogLink}
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.socialPrefix}
      <a
        class="underline"
        href="https://github.com/elyseeMB"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
      {copy.socialAnd}
      <a
        class="underline"
        href="https://www.linkedin.com/in/%CE%BEmmanuelito-mboussa-49099932a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.contactPrefix}
      <a href="mailto:contact@eembouz.com" class="underline">
        contact@eembouz.com
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      <Greeting messages={copy.greeting} />
    </Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.signature}</Bubble>

    <div class="pt-[0.6rem] text-[0.7rem] text-gray-1100">
      <label class="inline-flex items-center gap-[0.45rem]">
        <span>{copy.languageLabel}</span>
        <select
          aria-label={copy.languageLabel}
          class="rounded-[0.35rem] border border-[#252525] bg-[var(--bubble-bg)] px-[0.45rem] py-[0.25rem] text-[0.7rem] text-gray-1200 outline-none focus:ring-1 focus:ring-blue-1000"
          onchange={onLanguageChange}
          value={languages.find((l) => l.current)?.href ??
            (currentLocale === "fr" ? "/fr/" : "/")}
        >
          {#each languages as lang}
            <option value={lang.href} selected={lang.current}>
              {lang.label}
            </option>
          {/each}
        </select>
      </label>
    </div>
  </div>
</div>
