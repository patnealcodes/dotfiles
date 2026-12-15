import { stripVTControlCharacters } from "node:util";
import { type ExtensionAPI, type ExtensionUIContext, FooterComponent } from "@earendil-works/pi-coding-agent";
import { Container, truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";

function providerBadge(provider: string): { color?: number; icon: string } {
  if (provider === "pi-claude-cli" || /^anthropic(?:-|$)/.test(provider)) {
    return { color: 209, icon: "✷" };
  }
  if (/^(?:openai|azure-openai)(?:-|$)/.test(provider)) return { color: 248, icon: "◎" };
  if (/^google(?:-|$)/.test(provider)) return { color: 75, icon: "✦" };
  if (provider === "openrouter") return { color: 141, icon: "⇄" };
  return { icon: "◇" };
}

function findFooter(ui: ExtensionUIContext): FooterComponent | undefined {
  // setFooter detaches the native footer before calling its factory. Use a
  // temporary, empty widget to access the component tree before that happens.
  let footer: FooterComponent | undefined;
  ui.setWidget("model-bar", (tui) => {
    for (const container of tui.children) {
      if (!(container instanceof Container)) continue;
      footer = container.children.find((child) => child instanceof FooterComponent);
      if (footer) break;
    }
    return new Container();
  });
  ui.setWidget("model-bar", undefined);
  return footer;
}

function fitStats(stats: string, width: number, provider: string, model: string, icon: string): string {
  // Pi separates usage from the right-aligned model with at least two spaces.
  const gap = / {2,}/u.exec(stats);
  if (!gap) return model;

  let usage = stats.slice(0, gap.index);
  let label = stats.slice(gap.index + gap[0].length);
  const fits = () => visibleWidth(usage) + 2 + visibleWidth(label) <= width;
  const prefix = `(${provider}) `;
  if (!fits() && label.startsWith(prefix)) label = label.slice(prefix.length);

  // Drop token/cache totals, then cost, then context before shortening the model.
  const groups = usage.split(/ (?=[$!?]|[\d.]+%\/)/u);
  while (groups.length && !fits()) {
    groups.shift();
    usage = groups.join(" ");
  }
  if (visibleWidth(label) > width) label = model;

  const gapWidth = width - visibleWidth(usage) - visibleWidth(label);
  const badge = gapWidth >= visibleWidth(icon) + 2 ? `${icon} ` : "";
  return usage + " ".repeat(Math.max(0, gapWidth - visibleWidth(badge))) + badge + label;
}

/** Color Pi's existing footer without taking any rows above the prompt. */
export default function modelBar(pi: ExtensionAPI): void {
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;

    const footer = findFooter(ctx.ui);
    if (!footer) return;

    ctx.ui.setFooter(() => ({
      invalidate: () => footer.invalidate(),
      render(width) {
        if (width <= 0) return [];
        const model = ctx.model;
        if (!model) return footer.render(width);

        // Give Pi room to render both sides before it truncates the model.
        const [path, stats, ...statuses] = footer.render(Math.max(width, 256));
        if (!path || !stats) return footer.render(width);

        const { color, icon } = providerBadge(model.provider);
        const theme = ctx.ui.theme;
        const fg = color === undefined ? theme.getFgAnsi("accent") : `\x1b[38;5;${color}m`;
        const paint = (line: string) => {
          // Truncation can insert resets, so apply reverse video after fitting the row.
          const padded = stripVTControlCharacters(truncateToWidth(line, width, "…", true));
          return `${fg}\x1b[7;49m${padded}\x1b[0m`;
        };

        // Keep Pi's context warning levels visible on the solid provider background.
        const usage = stats
          .replace(theme.getFgAnsi("error"), "!!")
          .replace(theme.getFgAnsi("warning"), "!");
        const summary = fitStats(stripVTControlCharacters(usage), width, model.provider, model.id, icon);
        return [paint(path), paint(summary), ...statuses.map(paint)];
      },
    }));
  });
}
