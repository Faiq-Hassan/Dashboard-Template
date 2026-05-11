declare namespace JSX {
  interface IntrinsicElements {
    'iconify-icon': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        icon?: string;
        width?: string | number;
        height?: string | number;
        flip?: string;
        rotate?: string;
        inline?: boolean;
      },
      HTMLElement
    >;
  }
}

interface Window {
  $: JQueryStatic;
  jQuery: JQueryStatic;
  ApexCharts: any;
  simpleDatatables: any;
  Flowbite: any;
  initFlowbite: () => void;
}

declare const $: JQueryStatic;
declare const jQuery: JQueryStatic;

interface JQueryStatic {
  (selector: any, context?: any): any;
  fn: any;
  [key: string]: any;
}
