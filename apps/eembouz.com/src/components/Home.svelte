<script lang="ts">
  import Bubble from "./Bubble.svelte";
  import Greeting from "./Greeting.svelte";

  type Copy = {
    pageTitle: string;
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
    switchLanguage: string;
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
  }: { copy: Copy; languages: LanguageOption[]; currentLocale?: string } =
    $props();
</script>

<main class="relative w-full overflow-visible font-sans">
  <div
    class="mx-auto flex w-full max-w-[42rem] flex-col gap-[0.15rem] px-[0.9rem] py-[1rem]"
  >
    <h1 class="sr-only">{copy.pageTitle}</h1>
    <Bubble loadingLabel={copy.loading}>{@html copy.hello}</Bubble>

    <Bubble loadingLabel={copy.loading}>{@html copy.name}</Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.bio}</Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.projectsPrefix}
      <a
        class="inline-flex items-center gap-[0.15em] no-underline"
        href="https://veille.safecoffi.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Veille Tech
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="size-[0.8em] shrink-0"
            fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z" />
        </svg>
      </a>
      {copy.projectsAnd}
      <a
        class="inline-flex items-center gap-[0.15em] no-underline"
        href="https://watch.eembouz.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="size-[0.8em] shrink-0"
            fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z" />
        </svg>
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.blogPrefix}
      <a
        class="inline-flex items-center gap-[0.15em] no-underline"
        href="https://blog.eembouz.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.blogLink}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="size-[0.8em] shrink-0"
            fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z" />
        </svg>
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.socialPrefix}
      <a
        class="inline-flex items-center gap-[0.15em] no-underline"
        href="https://github.com/elyseeMB"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="size-[0.8em] shrink-0"
            fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z" />
        </svg>
      </a>
      {copy.socialAnd}
      <a
        class="inline-flex items-center gap-[0.15em] no-underline"
        href="https://www.linkedin.com/in/%CE%BEmmanuelito-mboussa-49099932a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="size-[0.8em] shrink-0"
            fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z" />
        </svg>
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {copy.contactPrefix}
      <a href="mailto:contact@eembouz.com" class="no-underline">
        contact@eembouz.com
      </a>
    </Bubble>

    <Bubble loadingLabel={copy.loading}>
      {#each languages as lang}
        {#if !lang.current}
          <a href={lang.href} class="no-underline">
            {copy.switchLanguage}
          </a>
        {/if}
      {/each}
    </Bubble>
    <Bubble loadingLabel={copy.loading}>
      <Greeting messages={copy.greeting} />
    </Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.signature}</Bubble>
  </div>
</main>
