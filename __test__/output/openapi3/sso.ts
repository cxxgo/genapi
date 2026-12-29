const request: any = () => {}

/** 无注释 */
export function ssoLogoutGet(): Promise<any> {
  return request.get('/sso/logout')
}
