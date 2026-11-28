declare module 'node:http' {
  export interface IncomingHttpHeaders {
    [header: string]: string | string[] | undefined;
  }
  export class IncomingMessage {
    method?: string;
    url?: string;
    headers: IncomingHttpHeaders;
    on(event: 'data', listener: (chunk: Uint8Array) => void): this;
    on(event: 'end', listener: () => void): this;
    on(event: 'error', listener: (err: Error) => void): this;
  }
  export class ServerResponse {
    statusCode: number;
    setHeader(name: string, value: string | number | readonly string[]): this;
    writeHead(statusCode: number, headers?: Record<string, string | number>): this;
    end(data?: string | Uint8Array): this;
  }
  export class Server {
    listen(port: number, hostname?: string, listeningListener?: () => void): this;
    on(event: string, listener: (err: Error) => void): this;
  }
  export function createServer(
    requestListener: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>
  ): Server;
}

declare module 'node:fs' {
  export function existsSync(path: string): boolean;
  export function mkdirSync(path: string, options?: { recursive?: boolean }): void;
  export function readFileSync(path: string, encoding: 'utf-8'): string;
  export function readFileSync(path: string): Uint8Array;
  export function writeFileSync(path: string, data: string, encoding?: 'utf-8'): void;
  export function statSync(path: string): { isFile(): boolean; size: number };
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string;
  export function join(...paths: string[]): string;
  export function dirname(path: string): string;
  export function extname(path: string): string;
  export function normalize(path: string): string;
}

declare module 'node:url' {
  export function fileURLToPath(url: string): string;
}

declare const process: {
  env: Record<string, string | undefined>;
  cwd(): string;
  uptime(): number;
  exit(code?: number): never;
};

declare const Buffer: {
  concat(list: readonly Uint8Array[]): { toString(encoding?: 'utf-8'): string };
  byteLength(str: string): number;
};
