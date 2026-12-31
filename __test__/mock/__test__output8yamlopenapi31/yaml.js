import Mock from 'better-mock'
import { YamlPayload } from './_interfaces'

/** 3.1 YAML 文档与 type 数组、const、anyOf */
export const yamlNullablePost = () => Mock.mock(YamlPayload())
