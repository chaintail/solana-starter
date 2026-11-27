var parts = process.versions.node.split('.')
var major = Number(parts[0])
var minor = Number(parts[1])
if (major < 22 || (major === 22 && minor < 12)) {
  console.log('You need Node 22.12 or newer, you have v' + process.versions.node + '. Install Node 24 LTS from nodejs.org.')
  process.exit(1)
}
