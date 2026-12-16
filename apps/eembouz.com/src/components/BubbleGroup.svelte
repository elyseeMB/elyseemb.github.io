<script>
  import { setContext } from "svelte";

  let { children } = $props();

  setContext("bubble-group", true);
</script>

<div data-group="bubble" class="w-full flex flex-col items-start gap-1">
  {@render children()}
</div>
