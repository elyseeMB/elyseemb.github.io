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
    class="mx-auto flex min-h-dvh w-full max-w-[42rem] flex-col gap-[0.15rem] px-[0.9rem] py-[1rem]"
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
        Watch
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
    <Bubble loadingLabel={copy.loading}>
      {#each languages as lang, i}
        {#if i > 0}<span class="text-gray-1000"> / </span>{/if}
        {#if lang.current}
          <span>{lang.label}</span>
        {:else}
          <a href={lang.href} class="underline">{lang.label}</a>
        {/if}
      {/each}
    </Bubble>

    <Bubble loadingLabel={copy.loading}>{copy.signature}</Bubble>
  </div>
</div>
