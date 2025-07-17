interface ProcessData {
  id: number;
  message: string;
}

export async function doHeavyLogic(data: ProcessData): Promise<void> {
  // simulate heavy work
  await new Promise(resolve => setTimeout(resolve, 100));
}
