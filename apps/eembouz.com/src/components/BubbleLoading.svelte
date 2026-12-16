<script lang="ts">
  import { animate } from "animejs";

  let dots = $state<HTMLElement[]>([]);

  $effect(() => {
    if (!dots.length) return;

    const animations = dots.map((dot, index) =>
      animate(dot, {
        scale: [1, 1.3],
        opacity: [0.5, 1],
        duration: 300,
        delay: index * 100 + 50,
        alternate: true,
        loop: true,
        ease: "inOutQuad",
      }),
    );

    return () => {
      animations.forEach((animation) => animation.pause());
    };
  });
</script>

<span class="bubble-loading" aria-label="Loading">
  {#each [0, 1, 2] as index}
    <b bind:this={dots[index]}>•</b>
  {/each}
</span>

<style>
  .bubble-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    white-space: nowrap;
  }

  .bubble-loading b {
    display: inline-block;
    font-size: 1rem;
    line-height: 1;
  }
</style>
