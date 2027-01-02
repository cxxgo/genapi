function YamlOption() {
  return {
    enabled: '@boolean',
  }
}
function YamlPayload() {
  return {
    kind: YamlOption(),
    name: '@ctitle(5,10)',
  }
}
module.exports = { YamlOption, YamlPayload }
