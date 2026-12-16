<script>
  import { getContext, onMount, tick } from "svelte";
  import { animate, createTimer, createTimeline, createScope } from "animejs";
  import DotsLoading from "./DotsLoading.svelte";

  let {
    typingSpeed = 20,
    flush = false,
    loadingLabel = "Loading",
    children,
  } = $props();

  const ENTRY = 800;
  const MIN_LOADING = ENTRY;
  const DOTS_OUT = 200;
  const GROW = 650;
  const BETWEEN = 500;

  const isGrouped = getContext("bubble-group") === true;
  let el;
  let position = $state("single");
  let showDots = $state(false);
  let loading = $state(false);

  function refreshPosition() {
    if (!el) return;
    const hasPrevBubble = !!el.previousElementSibling?.matches("[data-bubble]");
    const hasNextBubble = !!el.nextElementSibling?.matches("[data-bubble]");
    const isFirst = !hasPrevBubble;
    const isLast = !hasNextBubble;

    if (isFirst && isLast) position = "single";
    else if (isFirst) position = "first";
    else if (isLast) position = "last";
    else position = "middle";
  }

  const loadingFor = (len) => Math.max(len * typingSpeed + 500, MIN_LOADING);

  function getScrollParent(node) {
    let p = node.parentElement;
    while (p) {
      const { overflowY } = getComputedStyle(p);
      if (/(auto|scroll)/.test(overflowY)) return p;
      p = p.parentElement;
    }
    return null;
  }

  function reveal(node) {
    const wrapper = node.closest("[data-bubble]");
    const textEl = node.querySelector(".bubble-text");
    const indicator = wrapper?.querySelector("[data-indicator]");

    const styles = getComputedStyle(node);
    const pillW = styles.getPropertyValue("--pill-w").trim() || "3.4rem";
    const pillH = styles.getPropertyValue("--pill-h").trim() || "1.9rem";

    node.style.setProperty("--pill-w", pillW);
    node.style.setProperty("--pill-h", pillH);

    const ac = new AbortController();
    const { signal } = ac;
    const scope = createScope({ root: node });

    const wait = (ms, fn) => {
      let timer;
      scope.add(() => {
        timer = createTimer({ duration: Math.max(ms, 1), onComplete: fn });
      });
      return timer;
    };

    let pillAnim;
    let loopAnim;
    let dotsPulseAnim;
    let scrollAnim;
    let exitTl;

    const scrollToBubble = () => {
      const target = wrapper ?? node;
      const container = getScrollParent(node);
      const rect = target.getBoundingClientRect();
      const margin = 16;
      const viewBottom = container
        ? container.getBoundingClientRect().bottom
        : window.innerHeight;
      const delta = rect.bottom + margin - viewBottom;
      if (delta <= 0) return;

      const start = container ? container.scrollTop : window.scrollY;
      const proxy = { y: start };

      scrollAnim = animate(proxy, {
        y: start + delta,
        duration: 750,
        ease: "outQuad",
        onUpdate: () => {
          if (container) container.scrollTop = proxy.y;
          else window.scrollTo(0, proxy.y);
        },
      });
    };

    node.style.opacity = "0";
    if (textEl) {
      textEl.style.opacity = "0";
      textEl.style.clipPath = "inset(0 100% 0 0)";
    }
    if (indicator) {
      indicator.style.opacity = "0";
      indicator.style.transform = "scale(0)";
    }

    const lenOf = (b) =>
      (b.querySelector(".bubble-text")?.textContent || "").trim().length;

    const run = () => {
      if (signal.aborted) return;

      const bubbles = Array.from(document.querySelectorAll("[data-bubble]"));
      const index = Math.max(0, bubbles.indexOf(wrapper));

      const rect = node.getBoundingClientRect();
      const targetW = `${Math.ceil(rect.width)}px`;
      const targetH = `${Math.ceil(rect.height)}px`;
      const textW = textEl
        ? Math.ceil(textEl.getBoundingClientRect().width) + 1
        : 0;
      if (textEl) textEl.style.width = `${textW}px`;
      if (wrapper) wrapper.style.minHeight = targetH;

      const loadingDuration = loadingFor(lenOf(wrapper));

      let startDelay = 0;
      for (let i = 0; i < index; i++) {
        startDelay += loadingFor(lenOf(bubbles[i])) + BETWEEN;
      }

      node.style.width = pillW;
      node.style.height = pillH;

      const startSequence = async () => {
        showDots = true;
        loading = true;
        await tick();
        if (signal.aborted) return;

        scope.add(() => {
          scrollToBubble();

          pillAnim = animate(node, {
            opacity: { from: 0, to: 1, duration: 150, ease: "linear" },
            width: ["0px", pillW],
            translateX: ["-2.5rem", "0rem"],
            translateY: ["2.5rem", "0rem"],
            duration: ENTRY,
            ease: "outElastic(1, 1.5)",
            onComplete: () => {
              if (!loading || signal.aborted) return;
              scope.add(() => {
                loopAnim = animate(node, {
                  scale: [1, 1.06],
                  duration: 650,
                  loop: true,
                  alternate: true,
                  ease: "inOutSine",
                });
              });
            },
          });

          const dots = node.querySelectorAll(".bubble-loading b");
          if (dots.length) {
            dotsPulseAnim = animate(dots, {
              translateY: [0, -4],
              opacity: [0.4, 1],
              duration: 320,
              loop: true,
              alternate: true,
              ease: "inOutQuad",
              delay: (_, i) => i * 110,
            });
          }
        });

        wait(loadingDuration, () => {
          if (signal.aborted) return;

          pillAnim?.pause();
          loopAnim?.pause();
          dotsPulseAnim?.pause();

          const dotsNow = node.querySelectorAll(".bubble-loading b");

          scope.add(() => {
            exitTl = createTimeline({ defaults: { ease: "outExpo" } });

            if (dotsNow.length) {
              exitTl.add(
                dotsNow,
                {
                  opacity: 0,
                  scale: 0,
                  duration: DOTS_OUT,
                  delay: (_, i) => i * 30,
                  ease: "inQuad",
                  onComplete: () => {
                    showDots = false;
                  },
                },
                0,
              );
            } else {
              showDots = false;
            }

            exitTl.call(() => {
              loading = false;
            }, 120);

            exitTl.add(
              node,
              {
                width: [pillW, targetW],
                height: [pillH, targetH],
                scale: 1,
                translateX: 0,
                translateY: 0,
                duration: GROW,
                onComplete: () => {
                  node.style.width = "";
                  node.style.height = "";
                  if (textEl) textEl.style.width = "";
                  if (wrapper) wrapper.style.minHeight = "";
                },
              },
              120,
            );

            if (textEl) {
              exitTl.add(
                textEl,
                {
                  opacity: [0, 1],
                  clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
                  translateX: [-8, 0],
                  duration: GROW,
                  onComplete: () => {
                    textEl.style.opacity = "";
                    textEl.style.clipPath = "";
                    textEl.style.transform = "";
                  },
                },
                DOTS_OUT,
              );
            }

            if (indicator) {
              exitTl.add(
                indicator,
                {
                  opacity: [0, 1],
                  scale: [0, 1],
                  translateX: ["-2.5rem", "0rem"],
                  translateY: ["2.5rem", "0rem"],
                  duration: ENTRY,
                  ease: "outElastic(1, 1.5)",
                },
                DOTS_OUT + 150,
              );
            }
          });
        });
      };

      wait(startDelay, startSequence);
    };

    const init = async () => {
      await document.fonts?.ready;
      run();
    };
    init();

    return {
      destroy() {
        ac.abort();
        scope.revert();
        if (textEl) textEl.style.width = "";
        if (wrapper) wrapper.style.minHeight = "";
      },
    };
  }

  onMount(() => {
    refreshPosition();
    const parent = el.parentElement;
    if (!parent) return;
    const observer = new MutationObserver(refreshPosition);
    observer.observe(parent, { childList: true });
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={el}
  data-bubble
  data-position={position}
  data-loading={loading ? "" : undefined}
  class="bubble-wrap relative w-fit"
  class:grouped={isGrouped}
>
  <div
    use:reveal
    class:flush
    class="bubble-shell w-fit max-w-full text-[1rem] leading-[1.25] relative overflow-hidden bg-[var(--bubble-bg)] border-[1.5px] border-[var(--bubble-border)] px-[0.85rem] py-[0.5rem] magnetic"
  >
    {#if showDots}
      <DotsLoading label={loadingLabel} />
    {/if}

    <div class="bubble-text block leading-[1.35] btn-text-inner change">
      {@render children()}
    </div>
  </div>
</div>

<style>
  .bubble-shell {
    border-radius: var(--rounded-bubble-base);
    will-change: transform, opacity;
    transition:
      border-top-left-radius 350ms ease,
      border-bottom-left-radius 350ms ease;
  }

  .bubble-wrap:not(.grouped)[data-position="last"] .bubble-shell {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-wrap.grouped[data-position="first"] .bubble-shell {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-wrap.grouped[data-position="middle"] .bubble-shell {
    border-top-left-radius: var(--rounded-bubble-low);
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-wrap.grouped[data-position="last"] .bubble-shell {
    border-top-left-radius: var(--rounded-bubble-low);
  }

  .bubble-wrap[data-loading] .bubble-shell {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-shell.flush {
    padding: 0;
  }
</style>
