export type Screen = "intro" | "cube" | "outro";

let screen: Screen = "intro";

const listeners = new Set<() => void>();

export function getScreen(): Screen {
  return screen;
}

export function getServerScreen(): Screen {
  return "intro";
}

export function setScreen(nextScreen: Screen) {
  if (screen === nextScreen) return;

  screen = nextScreen;

  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
