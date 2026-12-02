import { spawnSync } from 'node:child_process';
import process from 'node:process';

const npmCli = process.env.npm_execpath;

if (!npmCli) {
  throw new Error('Run this script through npm run test:report.');
}

function runNpmScript(name) {
  const result = spawnSync(process.execPath, [npmCli, 'run', name], {
    stdio: 'inherit',
  });

  if (result.error) {
    throw result.error;
  }

  return result.status ?? 1;
}

const testExitCode = runNpmScript('test:qa');
const reportExitCode = runNpmScript('report:generate');

process.exitCode = testExitCode || reportExitCode;
