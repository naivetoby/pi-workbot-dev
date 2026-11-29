// @env node
import { expect, it } from 'bun:test'
import { createRequire } from 'node:module'
import {
  getDefaultConfiguration,
  InitializationOptionsSchema,
} from 'bash-language-server/out/config.js'

it('Bash 语言服务实际加载修复版 Zod，并保留 shfmt 的嵌套默认值', () => {
  const fromServer = createRequire(import.meta.resolve('bash-language-server/out/config.js'))
  expect(fromServer('zod/package.json').version).toBe('4.6.7')
  expect(getDefaultConfiguration().shfmt).toMatchObject({
    path: 'shfmt',
    additionalArguments: [],
    languageDialect: 'auto',
  })
})

it('部分初始化配置只返回显式字段，保留未指定的环境设置', () => {
  expect(InitializationOptionsSchema.parse({})).toEqual({})
  expect(
    InitializationOptionsSchema.parse({
      enableSourceErrorDiagnostics: false,
      shfmt: { additionalArguments: ' -i  2 ' },
    }),
  ).toEqual({ enableSourceErrorDiagnostics: false, shfmt: { additionalArguments: ['-i', '2'] } })
  expect(InitializationOptionsSchema.safeParse({ shfmt: { path: 42 } }).success).toBe(false)
})
