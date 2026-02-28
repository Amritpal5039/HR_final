declare module 'dotenv' {
  interface DotenvConfigOptions {
    path?: string;
    encoding?: string;
    debug?: boolean;
  }
  interface DotenvParseOutput {
    [name: string]: string;
  }
  function config(options?: DotenvConfigOptions): DotenvParseOutput;
  function parse(src: string | Buffer): DotenvParseOutput;
  export { config, parse };
  export default { config, parse };
}
