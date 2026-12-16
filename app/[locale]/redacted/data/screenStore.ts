export type Screen = "crash" | "home";

let screen: Screen = "crash";

const listeners = new Set<() => void>();

export function getScreen(): Screen {
  return screen;
}

export function getServerScreen(): Screen {
  return "crash";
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
