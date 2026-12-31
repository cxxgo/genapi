import Mock from 'better-mock'
export function YamlOption() {
  return {
    enabled: '@boolean',
  }
}
export function YamlPayload() {
  return {
    kind: YamlOption(),
    name: '@ctitle(5,10)',
  }
}
