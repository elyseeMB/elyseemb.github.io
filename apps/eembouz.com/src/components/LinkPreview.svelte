<script lang="ts">
  interface OgData {
    title: string;
    description: string | null;
    image: string | null;
    siteName: string;
  }

  let { url }: { url: string } = $props();

  let og = $state<OgData | null>(null);
  let loading = $state(true);

  async function loadPreview(url: string, signal: AbortSignal) {
    loading = true;
    og = null;

    try {
      const res = await fetch(`/api/og?url=${encodeURIComponent(url)}`, {
        signal,
      });

      if (res.ok) {
        const data = await res.json();
        if (signal.aborted) return;
        og = data;
      }
    } catch {
      // Network error or abort: keep fallback link.
    }

    if (signal.aborted) return;
    loading = false;
  }

  $effect(() => {
    const controller = new AbortController();
    loadPreview(url, controller.signal);
    return () => controller.abort();
  });
</script>

{#if loading}
  <div class="link-preview skeleton" aria-busy="true">
    <div class="img"></div>
    <div class="content">
      <span class="line short"></span>
      <span class="line"></span>
      <span class="line"></span>
    </div>
  </div>
{:else if og}
  <a href={url} class="link-preview" target="_blank" rel="noopener noreferrer">
    {#if og.image}
      <div class="img-wrap">
        <img src={og.image} alt={og.title} loading="lazy" />
      </div>
    {/if}
    <div class="content">
      <span class="site">{og.siteName}</span>
      <strong class="title">{og.title}</strong>
      {#if og.description}
        <p class="desc">{og.description}</p>
      {/if}
    </div>
  </a>
{:else}
  <a href={url} class="fallback" target="_blank" rel="noopener noreferrer">
    {url}
  </a>
{/if}

<style>
  .link-preview {
    display: block;
    width: 20rem;
    max-width: 100%;
    text-decoration: none;
    color: inherit;
  }

  .img-wrap,
  .skeleton .img {
    width: 100%;
    aspect-ratio: 1.91 / 1;
    overflow: hidden;
    border-radius: 0.5rem;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s ease;
  }

  a.link-preview:hover img {
    transform: scale(1.03);
  }

  .content {
    padding: 0.75rem 0.25rem;
    display: grid;
    gap: 0.2rem;
    min-height: 4.5rem;
    align-content: start;
  }

  .site {
    font-size: 0.65rem;
    text-transform: uppercase;
    opacity: 0.6;
  }

  .title {
    font-size: 0.9rem;
    line-height: 1.3;
  }

  .desc {
    margin: 0;
    font-size: 0.75rem;
    opacity: 0.75;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .fallback {
    text-decoration: underline;
  }

  .skeleton .img,
  .skeleton .line {
    background: linear-gradient(90deg, #333 25%, #444 50%, #333 75%);
    background-size: 200% 100%;
    animation: shimmer 1.2s infinite;
  }

  .line {
    height: 0.8rem;
    border-radius: 4px;
  }

  .line.short {
    width: 40%;
  }

  @keyframes shimmer {
    to {
      background-position: -200% 0;
    }
  }
</style>
