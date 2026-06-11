import rawData from '../public/data.json';
import { DataSchema, DeepDiveSchema } from '../app/lib/schema';

describe('data.json validation', () => {
  // Guard against the silent fallback in app/lib/data.ts: if this fails,
  // the live site renders empty default data instead of erroring.
  it('parses the real public/data.json successfully', () => {
    const result = DataSchema.safeParse(rawData);
    if (!result.success) {
      throw new Error(JSON.stringify(result.error.format(), null, 2));
    }
    expect(result.success).toBe(true);
  });

  it('has the Dynasty Football Dashboard with a deepDive as the first project', () => {
    const result = DataSchema.parse(rawData);
    const first = result.projectsData[0];
    expect(first.title).toBe('Dynasty Football Dashboard');
    expect(first.deepDive).toBeDefined();
    expect(first.deepDive?.metrics.length).toBeGreaterThan(0);
  });
});

describe('DeepDiveSchema', () => {
  const valid = {
    metrics: [{ value: '230+', label: 'Automated tests' }],
    architecture: ['Multi-source ETL pipeline'],
    aiIntegration: 'Gemini generates insights.',
  };

  it('applies the default toggleLabel', () => {
    const parsed = DeepDiveSchema.parse(valid);
    expect(parsed.toggleLabel).toBe('View Architecture & Specs');
  });

  it('rejects empty metrics', () => {
    expect(DeepDiveSchema.safeParse({ ...valid, metrics: [] }).success).toBe(
      false
    );
  });

  it('rejects empty architecture', () => {
    expect(
      DeepDiveSchema.safeParse({ ...valid, architecture: [] }).success
    ).toBe(false);
  });
});
