import type { WebGLRenderer } from "three";

export type TSceneTheme = "light" | "dark";

export interface ISceneContext {
  renderer: WebGLRenderer;
  container: HTMLElement;
  width: number;
  height: number;
  theme: TSceneTheme;
  reducedMotion: boolean;
  /** Renders a single frame; used when the loop is paused (reduced motion). */
  requestRender: () => void;
}

export interface ISceneHandle {
  render: (elapsed: number, delta: number) => void;
  resize: (width: number, height: number) => void;
  setTheme: (theme: TSceneTheme) => void;
  dispose: () => void;
}

export type TSceneFactory<TOptions = undefined> = (
  ctx: ISceneContext,
  options: TOptions
) => ISceneHandle;

export interface IScenePalette {
  accent: string;
  ink: string;
  muted: string;
  line: string;
}

export const getPalette = (theme: TSceneTheme): IScenePalette =>
  theme === "dark"
    ? {
        accent: "#f43f5e",
        ink: "#f5f5f5",
        muted: "#a3a3a3",
        line: "#525252",
      }
    : {
        accent: "#aa353d",
        ink: "#171717",
        muted: "#525252",
        line: "#a3a3a3",
      };
