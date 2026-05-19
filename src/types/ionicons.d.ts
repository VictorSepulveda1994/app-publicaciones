declare module 'ionicons' {
  export function addIcons(icons: Record<string, string>): void;
  export namespace Components {
    interface IonIcon {
      color?: string;
      flipRtl?: boolean;
      icon?: string;
      ios?: string;
      lazy?: boolean;
      md?: string;
      mode?: string;
      name?: string;
      sanitize?: boolean;
      size?: string;
      src?: string;
    }
  }

  export namespace JSX {
    interface IonIcon extends Components.IonIcon {}
  }
}

declare module 'ionicons/icons' {
  export const add: string;
  export const arrowBack: string;
  export const camera: string;
  export const image: string;
  export const save: string;
  export const trash: string;
}

interface HTMLIonIconElement extends HTMLElement {}
