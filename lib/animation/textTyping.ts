/**
 * Custom typing animation utility.
 * Types text character by character, supports erase and sequential typing.
 */

export interface TypingSequenceItem {
  text: string;
  pauseAfter?: number; // ms to pause after typing
  eraseAfter?: boolean; // whether to erase after pause
  erasePause?: number; // ms to pause after erasing
}

export interface TypingOptions {
  typeSpeed?: number; // ms per character
  eraseSpeed?: number; // ms per character when erasing
  onType?: (currentText: string, phase: number) => void;
  onComplete?: () => void;
  signal?: AbortSignal;
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    }, { once: true });
  });
}

export async function runTypingSequence(
  sequence: TypingSequenceItem[],
  options: TypingOptions = {}
): Promise<void> {
  const {
    typeSpeed = 60,
    eraseSpeed = 35,
    onType,
    onComplete,
    signal,
  } = options;

  try {
    for (let phase = 0; phase < sequence.length; phase++) {
      const item = sequence[phase];

      // Type characters one by one
      for (let i = 1; i <= item.text.length; i++) {
        if (signal?.aborted) return;
        onType?.(item.text.slice(0, i), phase);
        await wait(typeSpeed, signal);
      }

      // Pause after typing
      if (item.pauseAfter) {
        await wait(item.pauseAfter, signal);
      }

      // Erase if needed
      if (item.eraseAfter) {
        for (let i = item.text.length - 1; i >= 0; i--) {
          if (signal?.aborted) return;
          onType?.(item.text.slice(0, i), phase);
          await wait(eraseSpeed, signal);
        }

        // Clear to empty
        onType?.("", phase);

        // Pause after erasing
        if (item.erasePause) {
          await wait(item.erasePause, signal);
        }
      }
    }

    onComplete?.();
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") {
      return; // Graceful abort
    }
    throw e;
  }
}
