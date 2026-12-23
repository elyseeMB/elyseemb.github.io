<script>
  import { getContext, tick } from "svelte";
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
  const ELASTIC = "outElastic(1, 1.5)";

  const isGrouped = getContext("bubble-group") === true;

  let showDots = $state(false);
  let loading = $state(false);

  function reveal(node) {
    const wrapper = node.closest("[data-bubble]");
    const text = node.querySelector(".bubble-text");
    const indicator = wrapper.querySelector("[data-indicator]");
    const pill = readPillSize(node);
    const scope = createScope({ root: node });

    let cancelled = false;
    let loops = [];

    const wait = (duration, onComplete) =>
      scope.add(() => {
        createTimer({ duration: Math.max(duration, 1), onComplete });
      });

    const loadingDuration = (bubble) => {
      const content = bubble.querySelector(".bubble-text")?.textContent ?? "";
      const typing = content.trim().length * typingSpeed + 500;
      return Math.max(typing, MIN_LOADING);
    };

    const startDelay = () => {
      const bubbles = [...document.querySelectorAll("[data-bubble]")];
      return bubbles
        .slice(0, bubbles.indexOf(wrapper))
        .reduce((total, b) => total + loadingDuration(b) + BETWEEN, 0);
    };

    async function showTyping() {
      loading = true;
      showDots = true;
      await tick();
      if (cancelled) return;

      scope.add(() => {
        scrollToBottomOf(wrapper);
        enterPill();
        pulseDots();
      });
    }

    function enterPill() {
      animate(node, {
        opacity: { from: 0, to: 1, duration: 150, ease: "linear" },
        width: ["0px", pill.width],
        translateX: ["-2.5rem", "0rem"],
        translateY: ["2.5rem", "0rem"],
        duration: ENTRY,
        ease: ELASTIC,
        onComplete: breathe,
      });
    }

    function breathe() {
      if (!loading || cancelled) return;

      scope.add(() => {
        loops.push(
          animate(node, {
            scale: [1, 1.06],
            duration: 650,
            loop: true,
            alternate: true,
            ease: "inOutSine",
          }),
        );
      });
    }

    function pulseDots() {
      const dots = node.querySelectorAll(".bubble-loading b");
      if (!dots.length) return;

      loops.push(
        animate(dots, {
          translateY: [0, -4],
          opacity: [0.4, 1],
          duration: 320,
          loop: true,
          alternate: true,
          ease: "inOutQuad",
          delay: (_, i) => i * 110,
        }),
      );
    }

    function showMessage(size) {
      loops.forEach((animation) => animation.pause());

      scope.add(() => {
        const timeline = createTimeline({ defaults: { ease: "outExpo" } });

        hideDots(timeline);
        timeline.call(() => {
          loading = false;
        }, 120);
        growBubble(timeline, size);
        revealText(timeline);
        popIndicator(timeline);
      });
    }

    function hideDots(timeline) {
      const dots = node.querySelectorAll(".bubble-loading b");
      if (!dots.length) {
        showDots = false;
        return;
      }

      timeline.add(
        dots,
        {
          opacity: 0,
          scale: 0,
          duration: DOTS_OUT,
          delay: (_, i) => i * 30,
          ease: "inQuad",
          onComplete: () => (showDots = false),
        },
        0,
      );
    }

    function growBubble(timeline, size) {
      timeline.add(
        node,
        {
          width: [pill.width, size.width],
          height: [pill.height, size.height],
          scale: 1,
          translateX: 0,
          translateY: 0,
          duration: GROW,
          onComplete: releaseSizes,
        },
        120,
      );
    }

    function revealText(timeline) {
      if (!text) return;

      timeline.add(
        text,
        {
          opacity: [0, 1],
          clipPath: [
            "inset(-0.5em 100% -0.5em 0)",
            "inset(-0.5em 0% -0.5em 0)",
          ],
          translateX: [-8, 0],
          duration: GROW,
          onComplete: () => {
            text.style.opacity = "";
            text.style.clipPath = "";
            text.style.transform = "";
          },
        },
        DOTS_OUT,
      );
    }

    function popIndicator(timeline) {
      if (!indicator) return;

      timeline.add(
        indicator,
        {
          opacity: [0, 1],
          scale: [0, 1],
          translateX: ["-2.5rem", "0rem"],
          translateY: ["2.5rem", "0rem"],
          duration: ENTRY,
          ease: ELASTIC,
        },
        DOTS_OUT + 150,
      );
    }

    function hide() {
      node.style.opacity = "0";

      if (text) {
        text.style.opacity = "0";
        text.style.clipPath = "inset(-0.5em 100% -0.5em 0)";
      }
      if (indicator) {
        indicator.style.opacity = "0";
        indicator.style.transform = "scale(0)";
      }
    }

    function releaseSizes() {
      node.style.width = "";
      node.style.height = "";
      wrapper.style.minHeight = "";
      if (text) text.style.width = "";
    }

    function start() {
      if (cancelled) return;

      const rect = node.getBoundingClientRect();
      const size = {
        width: `${Math.ceil(rect.width)}px`,
        height: `${Math.ceil(rect.height)}px`,
      };

      if (text) {
        const textWidth = Math.ceil(text.getBoundingClientRect().width) + 1;
        text.style.width = `${textWidth}px`;
      }
      wrapper.style.minHeight = size.height;
      node.style.width = pill.width;
      node.style.height = pill.height;

      const typingTime = loadingDuration(wrapper);

      wait(startDelay(), async () => {
        await showTyping();
        if (!cancelled) wait(typingTime, () => showMessage(size));
      });
    }

    hide();
    document.fonts.ready.then(start);

    return () => {
      cancelled = true;
      scope.revert();
      releaseSizes();
    };
  }

  function readPillSize(node) {
    const styles = getComputedStyle(node);
    const width = styles.getPropertyValue("--pill-w").trim() || "3.4rem";
    const height = styles.getPropertyValue("--pill-h").trim() || "1.9rem";

    node.style.setProperty("--pill-w", width);
    node.style.setProperty("--pill-h", height);

    return { width, height };
  }

  function getScrollParent(node) {
    let parent = node.parentElement;

    while (parent) {
      const { overflowY } = getComputedStyle(parent);
      if (/(auto|scroll)/.test(overflowY)) return parent;
      parent = parent.parentElement;
    }
    return null;
  }

  function scrollToBottomOf(element) {
    const container = getScrollParent(element);
    const viewBottom = container
      ? container.getBoundingClientRect().bottom
      : window.innerHeight;
    const distance = element.getBoundingClientRect().bottom + 16 - viewBottom;
    if (distance <= 0) return;

    const position = { y: container ? container.scrollTop : window.scrollY };

    animate(position, {
      y: position.y + distance,
      duration: 750,
      ease: "outQuad",
      onUpdate: () => {
        if (container) container.scrollTop = position.y;
        else window.scrollTo(0, position.y);
      },
    });
  }
</script>

<div
  data-bubble
  data-loading={loading ? "" : undefined}
  class={["bubble-wrap relative w-fit", { grouped: isGrouped }]}
>
  <div
    {@attach reveal}
    class={[
      "bubble-shell w-fit max-w-full text-[1rem] leading-[1.25] relative overflow-hidden bg-[var(--bubble-bg)] border-[1.5px] border-[var(--bubble-border)] px-[0.85rem] py-[0.5rem] magnetic",
      { flush },
    ]}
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

  :global([data-bubble] + [data-bubble].grouped .bubble-shell) {
    border-top-left-radius: var(--rounded-bubble-low);
  }

  :global([data-bubble].grouped:has(+ [data-bubble]) .bubble-shell) {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  :global(
    [data-bubble]
      + [data-bubble]:not(.grouped):not(:has(+ [data-bubble]))
      .bubble-shell
  ) {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-wrap[data-loading] .bubble-shell {
    border-bottom-left-radius: var(--rounded-bubble-low);
  }

  .bubble-shell.flush {
    padding: 0;
  }
</style>
