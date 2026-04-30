import { execSync } from 'child_process';

export function query(sql: string): any {
  const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`).toString();
  try {
    return JSON.parse(output);
  } catch (e) {
    return output;
  }
}
