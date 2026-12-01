import { stripVTControlCharacters } from "node:util";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";

// Half-block characters draw each icon across two terminal rows without a custom font.
function providerBadge(provider: string): {
  color?: number;
  icon: string;
  large: readonly [top: string, bottom: string];
} {
  if (provider === "pi-claude-cli" || /^anthropic(?:-|$)/.test(provider)) {
    return { color: 209, icon: "✷", large: ["▀▄▄█▄▄▀", "▄▀▀█▀▀▄"] };
  }
  if (/^(?:openai|azure-openai)(?:-|$)/.test(provider)) {
    return { color: 248, icon: "◎", large: ["▄█▀▀▀█▄", "▀█▄▄▄█▀"] };
  }
  if (/^google(?:-|$)/.test(provider)) return { color: 75, icon: "✦", large: [" ▄▄█▄▄ ", " ▀▀█▀▀ "] };
  if (provider === "openrouter") return { color: 141, icon: "⇄", large: ["▄▄▄▄▄█▄", "▀█▀▀▀▀▀"] };
  return { icon: "◇", large: [" ▄▄▀▄▄ ", " ▀▀▄▀▀ "] };
}

function showModelBar(ctx: ExtensionContext, model: ExtensionContext["model"]): void {
  if (ctx.mode !== "tui") return;

  const { color, icon, large } = providerBadge(model?.provider ?? "");
  const label = model
    ? `${model.provider}/${model.id}`.replace(/[\p{Cc}\p{Bidi_Control}\p{Zl}\p{Zp}]/gu, " ")
    : "No model selected";

  ctx.ui.setWidget("model-bar", () => ({
    render(width) {
      if (width <= 0) return [];

      const inset = width > 2 ? " " : "";
      const largeIcon = model && width >= 40 ? large : undefined;
      const badge = model && width >= 12 ? ` ${largeIcon?.[1] ?? icon}` : "";
      const labelWidth = width - 2 * inset.length - visibleWidth(badge);
      // Truncation can insert ANSI resets; apply the bar's style to plain text only.
      const title = stripVTControlCharacters(truncateToWidth(label, labelWidth, "…"));
      const fill = " ".repeat(labelWidth - visibleWidth(title));

      const foreground = color === undefined
        ? ctx.ui.theme.getFgAnsi(model ? "accent" : "muted")
        : `\x1b[38;5;${color}m`;
      // Reverse video swaps the provider color with the terminal's default background.
      const paint = (text: string) => `${foreground}\x1b[1;7;49m${text}\x1b[0m`;
      const bar = paint(`${inset}${title}${fill}${badge}${inset}`);
      if (!largeIcon) return [bar];

      const top = ` ${largeIcon[0]}${inset}`;
      return [" ".repeat(width - visibleWidth(top)) + paint(top), bar];
    },
    invalidate() {},
  }));
}

/** Show the active provider and model above Pi's prompt without replacing the editor. */
export default function modelBar(pi: ExtensionAPI): void {
  pi.on("session_start", (_event, ctx) => showModelBar(ctx, ctx.model));
  pi.on("model_select", (event, ctx) => showModelBar(ctx, event.model));
}
