export function skillUpdateNotice(
  installed: string,
  source: 'bundle' | 'github',
): Promise<{ installed: string; latest: string; prompt: string } | undefined>;
