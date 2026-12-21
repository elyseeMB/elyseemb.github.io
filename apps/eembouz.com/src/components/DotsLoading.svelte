<script lang="ts">
  let { label = "Loading" }: { label?: string } = $props();
</script>

<span
  class="bubble-loading pointer-events-none absolute top-0 left-0 flex items-center justify-start gap-[0.2rem] pl-[0.85rem]"
  style="width: var(--pill-w, 3.4rem); height: var(--pill-h, 1.9rem);"
  aria-label={label}
  role="status"
>
  <b aria-hidden="true" class="inline-block h-[0.45rem] w-[0.45rem] rounded-full bg-current"></b>
  <b aria-hidden="true" class="inline-block h-[0.45rem] w-[0.45rem] rounded-full bg-current"></b>
  <b aria-hidden="true" class="inline-block h-[0.45rem] w-[0.45rem] rounded-full bg-current"></b>
</span>
