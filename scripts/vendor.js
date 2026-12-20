// Copies the browser (non-module) builds of three.js r128 and its MMD add-ons into www/vendor.
// Fails loudly if anything is missing, so CI never produces an APK with a broken page.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const three = path.join(root, 'node_modules', 'three');
const examples = path.join(three, 'examples', 'js');
const dest = path.join(root, 'www', 'vendor');
fs.mkdirSync(dest, { recursive: true });

function find(dir, name) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
          if (e.isDirectory()) { const r = find(p, name); if (r) return r; }
              else if (e.name === name) return p;
                }
                  return null;
                  }

                  const files = [path.join(three, 'build', 'three.min.js')];
                  if (!fs.existsSync(examples)) { console.error('Missing ' + examples + ' - run "npm install" first (three must be 0.128.0)'); process.exit(1); }
                  for (const n of ['mmdparser.min.js', 'TGALoader.js', 'MMDLoader.js', 'OrbitControls.js', 'TransformControls.js', 'CCDIKSolver.js']) {
                    const p = find(examples, n);
                      if (!p) { console.error('NOT FOUND in three/examples/js: ' + n); process.exit(1); }
                        files.push(p);
                        }
                        for (const f of files) {
                          if (!fs.existsSync(f)) { console.error('NOT FOUND: ' + f); process.exit(1); }
                            fs.copyFileSync(f, path.join(dest, path.basename(f)));
                              console.log('Copied ' + path.basename(f));
                              }

                              // every <script src="vendor/..."> in index.html must now exist
                              const html = fs.readFileSync(path.join(root, 'www', 'index.html'), 'utf8');
                              for (const m of html.matchAll(/<script src="(vendor\/[^"]+)"/g)) {
                                if (!fs.existsSync(path.join(root, 'www', m[1]))) { console.error('index.html needs ' + m[1] + ' but it is missing'); process.exit(1); }
                                }
                                console.log('vendor OK');
                                