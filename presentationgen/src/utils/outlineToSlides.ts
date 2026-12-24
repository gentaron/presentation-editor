export type OutlineSlide = {
  title: string;
  items: string[];
};

export function outlineToSlides(input: string): OutlineSlide[] {
  if (!input.trim()) return [];

  const lines = input.split(/\r?\n/);
  const slides: OutlineSlide[] = [];
  let current: OutlineSlide | null = null;

  for (const line of lines) {
    const heading = line.match(/^#\s+(.*)$/);
    if (heading) {
      current = { title: heading[1].trim(), items: [] };
      slides.push(current);
      continue;
    }

    const bullet = line.match(/^\s*-\s+(.*)$/);
    if (bullet && current) {
      const item = bullet[1].trim();
      if (item) current.items.push(item);
    }
  }

  return slides;
}
