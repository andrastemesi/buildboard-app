export interface ComponentProcessorResult {
  [key: string]: number | string | null;
}

export interface ComponentProcessor {
  (
    customValue: string | undefined,
    catalogId: number | undefined, 
    partOfKit: boolean | undefined,
    componentName: string,
    findByNameFn: (name: string) => Promise<number | null>
  ): Promise<ComponentProcessorResult>;
}