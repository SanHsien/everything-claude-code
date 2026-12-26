'use strict';

// The Grok marketplace entry pins a commit of affaan-m/ECC. A fork whose
// history starts later does not have that commit, so nothing can be planned or
// verified against it. Clones that do have it run every check.

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..', '..');

function hasPinnedGrokCommit() {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, '.grok-plugin', 'marketplace.json'), 'utf8')
  );
  const { sha } = catalog.plugins[0].source;
  try {
    execFileSync('git', ['cat-file', '-e', `${sha}^{commit}`], { cwd: REPO_ROOT, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

module.exports = { hasPinnedGrokCommit };
