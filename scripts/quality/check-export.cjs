const { spawnSync } = require('node:child_process');
const result = spawnSync('python3', ['scripts/quality/check-export.py'], { stdio: 'inherit' });
process.exit(result.status ?? 1);
