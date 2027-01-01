export interface Ran {
  code: number;
  text: string;
}

/** Runs a command, collects what it prints, and kills it after `ms`. */
export async function run(command: string[], ms: number): Promise<Ran> {
  const child = Bun.spawn(command, {
    stdout: "pipe",
    stderr: "pipe",
    timeout: ms,
    killSignal: "SIGKILL",
  });
  const [out, err] = await Promise.all([
    child.stdout.text(),
    child.stderr.text(),
  ]);
  return { code: await child.exited, text: `${out}${err}`.trim() };
}
