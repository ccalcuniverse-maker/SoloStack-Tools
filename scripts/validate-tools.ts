import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { ToolsDataset } from '../src/types/tools';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const defaultToolsPath = path.resolve(rootDir, 'data', 'tools.json');

export function validateToolsDataset(dataset: ToolsDataset): string[] {
  const errors: string[] = [];

  for (const tool of dataset.tools) {
    const label = `${tool.name} (${tool.slug})`;
    const hasUrl = typeof tool.affiliateUrl === 'string' && tool.affiliateUrl.trim().length > 0;
    const isAffiliate = tool.hasAffiliate === true;

    if (hasUrl && !isAffiliate) {
      errors.push(
        `Tool "${label}" has a non-empty affiliateUrl while hasAffiliate is false. Set hasAffiliate: true or clear affiliateUrl.`
      );
    }

    if (isAffiliate && !hasUrl) {
      errors.push(
        `Tool "${label}" has hasAffiliate: true but affiliateUrl is empty. Provide a valid affiliateUrl or set hasAffiliate: false.`
      );
    }
  }

  return errors;
}

export function validateToolsFile(toolsFilePath = defaultToolsPath): void {
  const raw = fs.readFileSync(toolsFilePath, 'utf-8');
  const dataset = JSON.parse(raw) as ToolsDataset;
  const errors = validateToolsDataset(dataset);

  if (errors.length > 0) {
    throw new Error(
      `Build failed: invalid affiliate configuration in data/tools.json:\n- ${errors.join('\n- ')}`
    );
  }
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  try {
    validateToolsFile();
    console.log('Validated data/tools.json affiliate flags successfully.');
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}
