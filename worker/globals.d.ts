type Fetcher = { fetch(input: Request | URL): Promise<Response> };

type RewriterElement = {
  append(content: string, options: { html: true }): RewriterElement;
  setAttribute(name: string, value: string): RewriterElement;
  getAttribute(name: string): string | null;
  removeAttribute(name: string): RewriterElement;
  setInnerContent(content: string): RewriterElement;
};

type ElementHandler = { element(element: RewriterElement): void };

declare class HTMLRewriter {
  on(selector: string, handlers: ElementHandler): HTMLRewriter;
  transform(response: Response): Promise<Response>;
}
